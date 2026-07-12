import { describe, expect, it } from "vitest";
import { truncateChars } from "../src/strings.js";

describe("truncateChars", () => {
  it("keeps strings at the boundary unchanged", () => {
    expect(truncateChars("abcd", 4)).toBe("abcd");
  });

  it("reserves space for the ellipsis past the boundary", () => {
    expect(truncateChars("abcde", 4)).toBe("abc…");
    expect(truncateChars("abcde", 4)).toHaveLength(4);
  });
});
