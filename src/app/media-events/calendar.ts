import { readFile } from "node:fs/promises";
import { z } from "zod";
import { conferenceStorage } from "../../lib/conference-storage";

const role = z.enum(["Attending", "Exhibiting", "Presenting", "Sponsoring", "Hosting"]);
// The wire format is the local date and minute at the venue. Zod's local
// option also accepts UTC, which would change the meaning of these times.
export const venueTime = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/)
  .pipe(z.iso.datetime({ local: true, precision: -1 }));
const link = z.union([
  z.literal(""),
  z.url({ protocol: /^https$/ }).refine((value) => {
    const url = new URL(value);
    return !url.username && !url.password;
  }),
]);
const session = z
  .strictObject({
    title: z.string(),
    room: z.string(),
    speaker: z.string(),
    start: z.union([z.literal(""), venueTime]),
    url: link,
  })
  .refine((s) => s.title.trim() || s.start);
const event = z
  .strictObject({
    name: z.string().min(1),
    start: z.iso.date(),
    end: z.iso.date(),
    location: z.string(),
    zone: z.string().refine((zone) => {
      try {
        new Intl.DateTimeFormat("en", { timeZone: zone });
        return true;
      } catch {
        return false;
      }
    }),
    roles: z.array(role).min(1),
    website: link.optional(),
    eventKey: z
      .string()
      .regex(/^[a-f0-9]{64}$/)
      .optional(),
    description: z.string().optional(),
    descriptionFr: z.string().optional(),
    custom: z.boolean().optional(),
    customFr: z.boolean().optional(),
    booth: z.string().optional(),
    hall: z.string().optional(),
    floorPlan: link.optional(),
    tier: z.string().optional(),
    sessions: z.array(session).optional(),
  })
  .refine((e) => e.start <= e.end);
export type CalendarEvent = z.infer<typeof event>;

const feed = z.strictObject({ version: z.literal(1), events: z.array(event) });
export function parseCalendar(input: unknown, now = new Date()) {
  const { events } = feed.parse(input);
  const upcoming: CalendarEvent[] = [],
    past: CalendarEvent[] = [];
  const seen = new Set<string>();
  for (const item of events) {
    const key = item.start + item.name.toLowerCase();
    if (seen.has(key)) throw new Error("Duplicate public conference");
    seen.add(key);
    const day = new Intl.DateTimeFormat("sv-SE", { timeZone: item.zone }).format(now);
    if (item.end < day) {
      const { name, start, end, zone, location, roles } = item;
      past.push({ name, start, end, zone, location, roles });
    } else {
      const sponsorOnly = item.roles.length === 1 && item.roles[0] === "Sponsoring";
      if (
        !item.eventKey ||
        (!item.description && (!sponsorOnly || item.custom)) ||
        (!item.descriptionFr && (!sponsorOnly || item.customFr))
      )
        throw new Error("Incomplete conference");
      upcoming.push(item);
    }
  }
  upcoming.sort((a, b) => a.start.localeCompare(b.start));
  past.sort((a, b) => b.end.localeCompare(a.end));
  return { upcoming, past };
}

export async function calendar() {
  const file = process.env.CONFERENCE_FEED_FILE;
  if (file) return parseCalendar(JSON.parse(await readFile(/* turbopackIgnore: true */ file, "utf8")));
  const bucket = process.env.CONFERENCE_FEED_BUCKET;
  // Preserve existing public history until this deployment is connected.
  if (!bucket)
    return parseCalendar({
      version: 1,
      events: [
        {
          name: "SOCMA Summit",
          start: "2026-11-11",
          end: "2026-11-13",
          location: "",
          zone: "America/New_York",
          roles: ["Exhibiting"],
        },
        {
          name: "CME National Manufacturing Conference",
          start: "2026-11-17",
          end: "2026-11-18",
          location: "",
          zone: "America/New_York",
          roles: ["Presenting", "Exhibiting"],
        },
      ],
    });
  if (bucket === process.env.CONFERENCE_REQUEST_BUCKET)
    throw new Error("Use separate calendar and meeting request buckets.");
  // Page regeneration is cached for 60 seconds. Each meeting submission
  // reads the current export directly, even if a visitor has an older page.
  const response = await conferenceStorage().request<unknown>({
    url: "https://storage.googleapis.com/storage/v1/b/" + encodeURIComponent(bucket) + "/o/conferences.json?alt=media",
    responseType: "json",
    timeout: 7000,
  });
  return parseCalendar(response.data);
}
