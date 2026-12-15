import { createHash } from "node:crypto";
import type { AccelerateAnswers } from "@/lib/accelerate-intake";
import { googleSheetsAuth } from "./google-sheets-auth";

const METADATA_KEY = "accelerate_submission";
const SUBMISSIONS_TAB = "Submissions";

function statusOf(error: unknown) {
  return (error as { response?: { status: number } } | null)?.response?.status;
}

export async function saveAccelerateSubmission(
  submissionId: string,
  answers: AccelerateAnswers,
): Promise<"saved" | "conflict"> {
  const spreadsheetId = process.env.ACCELERATE_SUBMISSIONS_SHEET_ID;
  if (!spreadsheetId) throw new Error("Missing Accelerate spreadsheet ID");

  const url = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}`;
  const spreadsheet = await googleSheetsAuth.request<{
    sheets?: { properties: { title: string; sheetId: number } }[];
  }>({ url, params: { fields: "sheets(properties(sheetId,title))" }, timeout: 4000 });
  const sheet = spreadsheet.data.sheets?.find(
    ({ properties }) => properties.title === SUBMISSIONS_TAB,
  );
  if (!sheet) throw new Error("Missing Accelerate submissions tab");

  const sheetId = sheet.properties.sheetId;
  const fingerprint = createHash("sha256").update(JSON.stringify(answers)).digest("hex");
  const marker = `${submissionId}:${fingerprint}`;
  const values = [
    new Date().toISOString(),
    answers.company,
    answers.site,
    answers.workflow,
    answers.when,
    submissionId,
  ].map((stringValue) => ({ userEnteredValue: { stringValue } }));

  // Sheets applies the unique metadata marker and row atomically. A retry can
  // therefore confirm an earlier write even if the first response was lost.
  const digest = createHash("sha256").update(submissionId).digest();
  for (const offset of [0, 4, 8]) {
    const metadataId = (digest.readUInt32BE(offset) % 2147483647) + 1;
    try {
      await googleSheetsAuth.request({
        url: `${url}:batchUpdate`,
        method: "POST",
        timeout: 5000,
        data: {
          requests: [
            {
              createDeveloperMetadata: {
                developerMetadata: {
                  metadataId,
                  metadataKey: METADATA_KEY,
                  metadataValue: marker,
                  location: { sheetId },
                  visibility: "PROJECT",
                },
              },
            },
            {
              appendCells: {
                sheetId,
                rows: [{ values }],
                fields: "userEnteredValue",
              },
            },
          ],
        },
      });
      return "saved";
    } catch (error) {
      const status = statusOf(error);
      if (status !== 400 && status !== 409) throw error;
      const existing = await googleSheetsAuth.request<{
        metadataKey: string;
        metadataValue?: string;
      }>({
        url: `${url}/developerMetadata/${metadataId}`,
        timeout: 4000,
      }).catch((readError: unknown) => {
        if (statusOf(readError) === 404) throw error;
        throw readError;
      });
      if (existing.data.metadataKey !== METADATA_KEY) continue;
      if (existing.data.metadataValue === marker) return "saved";
      if (existing.data.metadataValue?.startsWith(`${submissionId}:`)) return "conflict";
    }
  }

  throw new Error("Could not allocate Accelerate submission metadata");
}
