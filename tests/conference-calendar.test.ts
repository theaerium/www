import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { POST } from "../src/app/api/conference-meetings/route";
import { parseCalendar } from "../src/app/media-events/calendar";
import { meetingDays, validTime } from "../src/app/media-events/meeting-time";

const event = {
  name: "Annual meeting",
  location: "Toronto",
  start: "2027-01-18",
  end: "2027-01-20",
  zone: "America/Toronto",
  roles: ["Presenting"],
  description: "Join the panel.",
  descriptionFr: "Venez assister à la table ronde.",
  eventKey: "a".repeat(64),
  sessions: [{ title: "Panel", speaker: "", start: "2027-01-19T14:30", room: "West", url: "" }],
};
const early = new Date("2027-01-21T04:59:59Z");
test("meeting dates and elapsed times use the venue clock", () => {
  const now = new Date("2027-01-20T04:30Z");
  assert.deepEqual(meetingDays(event, now), ["2027-01-19", "2027-01-20"]);
  assert.equal(validTime(event, "2027-01-19T23:30", now), false);
  assert.equal(validTime(event, "2027-01-19T23:31", now), true);
  assert.equal(validTime(event, "2027-01-21T10:00", now), false);
  assert.deepEqual(meetingDays(event, new Date("2027-01-21T05:00Z")), []);
});
test("skipped and repeated minutes cannot be requested", () => {
  const dates = { ...event, start: "2027-03-14", end: "2027-11-07" };
  assert.equal(validTime(dates, "2027-03-14T02:15", early), false);
  assert.equal(validTime(dates, "2027-03-14T03:15", early), true);
  assert.equal(validTime(dates, "2027-11-07T01:30", early), false);
  assert.equal(validTime(dates, "2027-11-07T02:30", early), true);
});
test("server sorts the schedule and removes expired session and booking details even if the export is stale", () => {
  const later = { ...event, name: "Next", start: "2027-02-13", end: "2027-02-14", sessions: [] };
  const feed = { version: 1, events: [later, event] };
  const { upcoming } = parseCalendar(feed, early);
  assert.deepEqual(
    upcoming.map((e) => e.name),
    ["Annual meeting", "Next"],
  );
  const { past } = parseCalendar(feed, new Date("2027-01-21T05:00:00Z"));
  assert.equal(past.length, 1);
  assert.ok(!("eventKey" in past[0]) && !("sessions" in past[0]));
});
test("sessions accept venue times or a pending time, and reject UTC or offset timestamps", () => {
  const read = (start: string) =>
    parseCalendar(
      {
        version: 1,
        events: [{ ...event, sessions: [{ ...event.sessions[0], start }] }],
      },
      early,
    );
  for (const start of ["", "2027-01-19T14:30"]) {
    assert.equal(read(start).upcoming[0].sessions?.[0].start, start);
  }
  for (const start of ["2027-01-19T14:30Z", "2027-01-19T14:30-05:00", "2027-01-19T25:00"]) {
    assert.throws(() => read(start));
  }
});
test("sponsorship needs only a tag while custom descriptions must have text", () => {
  const sponsor = { ...event, roles: ["Sponsoring"], description: "", descriptionFr: "", sessions: [] };
  const read = (extra: object) => parseCalendar({ version: 1, events: [{ ...sponsor, ...extra }] }, early);
  assert.equal(read({}).upcoming[0].description, "");
  assert.equal(
    read({ custom: true, description: "Meet our team." }).upcoming[0].description,
    "Meet our team.",
  );
  assert.throws(() => read({ customFr: true }));
  assert.throws(() => read({ roles: ["Sponsoring", "Exhibiting"] }));
});
test("rejects incomplete data, private fields, unsafe links, and duplicate events before rendering", () => {
  for (const events of [
    [event, event],
    [{ ...event, team: [] }],
    [{ ...event, website: "javascript:void(0)" }],
    [{ ...event, description: "" }],
    [{ ...event, zone: "not-a-zone" }],
    [{ ...event, start: "2027-02-30" }],
  ]) {
    assert.throws(() => parseCalendar({ version: 1, events }, early));
  }
  assert.deepEqual(parseCalendar({ version: 1, events: [] }), { upcoming: [], past: [] });
});

test("requests require a company, reject stale dates, and store an identical retry once", async (t) => {
  const dir = await mkdtemp(join(tmpdir(), "meeting-requests-"));
  const prior = { ...process.env };
  t.after(async () => {
    process.env = prior;
    await rm(dir, { recursive: true, force: true });
  });
  delete process.env.CONFERENCE_REQUEST_BUCKET;
  const inbox = join(dir, "inbox");
  const file = join(dir, "events.json");
  process.env.CONFERENCE_FEED_FILE = file;
  process.env.CONFERENCE_REQUEST_DIR = inbox;
  const start = new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10);
  const upcoming = { ...event, start, end: start, sessions: [] };
  const calendar = JSON.stringify({ version: 1, events: [upcoming] });
  await writeFile(file, calendar);
  const request = {
    name: "Alex Chen",
    email: "alex@example.org",
    eventKey: event.eventKey,
    start: start + "T10:00",
    zone: event.zone,
    note: "Visit our shop",
    language: "en",
    website: "",
  };
  const submit = (body: unknown) =>
    POST(
      new Request("http://localhost/api/conference-meetings", {
        method: "POST",
        headers: { host: "localhost", origin: "http://localhost", "content-type": "application/json" },
        body: JSON.stringify(body),
      }),
    );
  for (const company of [undefined, "", "   "]) {
    assert.equal((await submit({ ...request, company })).status, 400);
  }
  const valid = { ...request, company: "  Northfield Parts  " };
  assert.equal((await submit({ ...valid, start: "2001-01-01T10:00" })).status, 409);
  const results = await Promise.all([submit(valid), submit(valid)]);
  for (const result of results) {
    assert.equal(result.status, 202);
    assert.deepEqual(await result.json(), { received: true });
  }
  const entries = await readdir(inbox);
  assert.equal(entries.length, 1);
  const saved = JSON.parse(await readFile(join(inbox, entries[0]), "utf8"));
  assert.equal(saved.company, "Northfield Parts");
  assert.equal(await readFile(file, "utf8"), calendar);
  await writeFile(file, JSON.stringify({ version: 1, events: [] }));
  assert.equal((await submit(valid)).status, 409);
});
