import { describe, expect, it } from "vitest";
import { daysUntilTrial } from "./camp";

describe("trial countdown", () => {
  it("counts calendar days to 13 Dec in local time", () => {
    expect(daysUntilTrial(new Date(2026, 11, 3, 23, 59))).toBe(10);
    expect(daysUntilTrial(new Date(2026, 11, 12, 0, 1))).toBe(1);
    expect(daysUntilTrial(new Date(2026, 11, 13, 9))).toBe(0);
    expect(daysUntilTrial(new Date(2026, 11, 14))).toBe(-1);
  });
});
