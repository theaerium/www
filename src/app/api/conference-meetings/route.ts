import { createHash, randomUUID } from "node:crypto";
import { link, mkdir, writeFile, rm } from "node:fs/promises";
import { join } from "node:path";
import { JWT } from "google-auth-library";
import { z } from "zod";
import { calendar } from "../../media-events/calendar";
import { validTime } from "../../media-events/meeting-time";

const text = (limit: number) =>
  z
    .string()
    .trim()
    .max(limit)
    .regex(/^[^\p{Cc}\p{Cf}<>]*$/u);
const schema = z.strictObject({
  eventKey: z.string().regex(/^[a-f0-9]{64}$/),
  start: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/)
    .pipe(z.iso.datetime({ local: true, precision: -1 })),
  zone: text(80).min(1),
  name: text(100).min(1),
  email: z.string().trim().toLowerCase().pipe(z.email().max(254)),
  company: text(100).min(1),
  note: z
    .string()
    .trim()
    .max(500)
    .refine((s) => !/[<>\p{Cf}]/u.test(s)),
  language: z.enum(["en", "fr"]),
  website: z.literal(""),
});
type Input = z.infer<typeof schema>;

let writer: JWT | undefined;
async function save(input: Input) {
  const { eventKey, name, email, company, start, zone, note, language } = input;
  const data = { name, email, company, start, zone, note, language };
  // An identical retry addresses the same private object. Never overwrite one.
  const id = createHash("sha256")
    .update(JSON.stringify([eventKey, data]))
    .digest("hex");
  const file = eventKey + "-" + id + ".json";
  const body = JSON.stringify({ ...data, received: new Date().toISOString() });
  const bucket = process.env.CONFERENCE_REQUEST_BUCKET;
  const dir = process.env.CONFERENCE_REQUEST_DIR;
  if (dir && !bucket && process.env.CONFERENCE_FEED_FILE) {
    await mkdir(dir, { recursive: true, mode: 0o700 });
    const temp = join(dir, randomUUID() + ".tmp");
    try {
      await writeFile(temp, body, { mode: 0o600, flag: "wx" });
      await link(temp, join(dir, file));
    } catch (err) {
      if ((err as NodeJS.ErrnoException).code !== "EEXIST") throw err;
    } finally {
      await rm(temp, { force: true });
    }
    return;
  }
  const account = process.env.CONFERENCE_WRITER_EMAIL,
    key = process.env.CONFERENCE_WRITER_PRIVATE_KEY;
  if (
    !bucket ||
    dir ||
    !account ||
    !key ||
    !process.env.CONFERENCE_FEED_URL ||
    process.env.CONFERENCE_FEED_URL.includes(bucket)
  )
    throw new Error("Private meeting inbox unavailable");
  writer ??= new JWT({
    email: account,
    key: key.replace(/\\n/g, "\n"),
    scopes: ["https://www.googleapis.com/auth/devstorage.read_write"],
  });
  try {
    await writer.request({
      url: "https://storage.googleapis.com/upload/storage/v1/b/" + encodeURIComponent(bucket) + "/o",
      method: "POST",
      params: { uploadType: "media", name: file, ifGenerationMatch: 0 },
      headers: { "Content-Type": "application/json" },
      data: body,
      timeout: 7000,
    });
  } catch (err) {
    if ((err as { response?: { status: number } }).response?.status !== 412) throw err;
  }
}

const response = (status: number) =>
  Response.json({ received: status === 202 }, { status, headers: { "Cache-Control": "no-store" } });
const counts = new Map<string, number>();
let minute = 0;
function busy(request: Request) {
  const now = Math.floor(Date.now() / 60000);
  if (minute !== now) {
    counts.clear();
    minute = now;
  }
  const ip =
    request.headers.get("x-real-ip") || request.headers.get("x-forwarded-for")?.split(",")[0] || "local";
  const count = counts.get(ip) ?? 0;
  if (count >= 12 || counts.size >= 10000) return true;
  counts.set(ip, count + 1);
  return false;
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (
    !origin ||
    !URL.canParse(origin) ||
    new URL(origin).host !== request.headers.get("host") ||
    request.headers.get("sec-fetch-site") === "cross-site"
  )
    return response(403);
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") return response(415);
  if (busy(request)) return response(429);
  if (!request.body || Number(request.headers.get("content-length")) > 8192) return response(413);
  const reader = request.body.getReader();
  let bytes = 0;
  const chunks: Uint8Array[] = [];
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.length;
      if (bytes > 8192) {
        await reader.cancel();
        return response(413);
      }
      chunks.push(value);
    }
  } catch {
    return response(400);
  }
  let raw: unknown;
  try {
    raw = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return response(400);
  }
  const parsed = schema.safeParse(raw);
  if (!parsed.success) return response(400);
  try {
    const input = parsed.data;
    const { upcoming } = await calendar(true);
    const event = upcoming.find((e) => e.eventKey === input.eventKey);
    if (!event || event.zone !== input.zone || !validTime(event, input.start)) return response(409);
    await save(input);
    return response(202);
  } catch {
    console.error("Could not save a conference meeting request");
    return response(503);
  }
}
