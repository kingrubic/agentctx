/** Truncate a string to at most maxChars, reserving space for an ellipsis. */
export function truncateChars(text: string, maxChars: number): string {
  if (text.length <= maxChars) return text;
  if (maxChars <= 0) return "";
  return maxChars === 1 ? "…" : `${text.slice(0, maxChars - 1)}…`;
}
