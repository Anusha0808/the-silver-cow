import { describe, expect, it } from "vitest";
import { registrationSchema } from "./registrations.functions";

const valid = {
  name: "Test Student",
  email: "student@example.com",
  grade: "10",
  division: "Bronze" as const,
  parentName: "Test Parent",
  parentEmail: "parent@example.com",
  whatsapp: "+1 555 0100",
  country: "United States",
  timezone: "PST",
  discoverySource: "USACO Discord",
  referral: "academy",
};

describe("registration details", () => {
  it("accepts parent contact, country, time zone and referral details", () => {
    expect(registrationSchema.parse(valid)).toEqual(valid);
  });
  it("keeps the referral code from an academy link", () => {
    expect(registrationSchema.parse({ ...valid, referral: "academy-winter" }).referral).toBe("academy-winter");
  });
  it("rejects an invalid student email", () => {
    expect(() => registrationSchema.parse({ ...valid, email: "not-an-email" })).toThrow();
  });
});
