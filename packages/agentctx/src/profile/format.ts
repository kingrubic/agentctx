import type { ContextRecord } from "../storage/types.js";

/** Render profile continuation lines as part of the same Markdown list item. */
export function formatProfileLine(record: Pick<ContextRecord, "title" | "body">): string {
  return `- ${record.title}: ${record.body.replace(/\n/g, "\n  ")}`;
}
