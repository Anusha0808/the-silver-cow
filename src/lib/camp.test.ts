import { describe, expect, it } from "vitest";
import { CAMP, schedule } from "./camp";

describe("camp facts", () => {
  it("costs $200", () => expect(CAMP.price).toBe(200));
  it("runs 7 days from Dec 26", () => {
    expect(CAMP.days).toBe(7);
    expect(schedule).toHaveLength(7);
    expect(CAMP.startLabel).toBe("Dec 26");
  });
  it("has 28 hours of teaching", () => expect(CAMP.teachingHours).toBe(28));
});
