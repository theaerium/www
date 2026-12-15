import {
  ACCELERATE_FIELD_LIMITS,
  ACCELERATE_TIMEFRAMES,
} from "@/lib/accelerate-intake";
import { saveAccelerateSubmission } from "@/utils/accelerate-submissions";

const MAX_BODY_BYTES = 24_000;
const SUBMISSION_ID = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type")?.split(";")[0].trim();
  if (contentType !== "application/json") {
    return Response.json({ error: "Expected JSON" }, { status: 415 });
  }
  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES) {
    return Response.json({ error: "Submission is too large" }, { status: 413 });
  }

  const body = await request.arrayBuffer().catch(() => null);
  if (!body || body.byteLength > MAX_BODY_BYTES) {
    return Response.json({ error: "Invalid submission body" }, { status: body ? 413 : 400 });
  }

  let input: unknown;
  try {
    input = JSON.parse(new TextDecoder().decode(body));
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
  if (!input || typeof input !== "object") {
    return Response.json({ error: "Invalid submission" }, { status: 400 });
  }

  const { submissionId, company, site, workflow, when } = input as Record<string, unknown>;
  if (
    typeof submissionId !== "string" || !SUBMISSION_ID.test(submissionId) ||
    typeof company !== "string" || !company.trim() ||
    typeof site !== "string" ||
    typeof workflow !== "string" ||
    typeof when !== "string" ||
    company.trim().length > ACCELERATE_FIELD_LIMITS.company ||
    site.trim().length > ACCELERATE_FIELD_LIMITS.site ||
    workflow.trim().length > ACCELERATE_FIELD_LIMITS.workflow ||
    (when !== "" && !ACCELERATE_TIMEFRAMES.some((timeframe) => timeframe === when))
  ) {
    return Response.json({ error: "Invalid submission" }, { status: 400 });
  }

  try {
    const result = await saveAccelerateSubmission(submissionId, {
      company: company.trim(),
      site: site.trim(),
      workflow: workflow.trim(),
      when,
    });
    if (result === "conflict") {
      return Response.json({ error: "Submission ID already used" }, { status: 409 });
    }
    return Response.json({ saved: true });
  } catch {
    console.error("Accelerate submission could not be saved");
    return Response.json({ error: "Could not save submission" }, { status: 503 });
  }
}
