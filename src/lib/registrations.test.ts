import { describe, expect, it } from "vitest";
import { referralFor, registrationSchema, TRIAL_TAG } from "./registrations.functions";

const valid = {
  name: "Test Student",
  email: "student@example.com",
  grade: "10",
  division: "Done a few contests" as const,
  parentName: "Test Parent",
  parentEmail: "parent@example.com",
  whatsapp: "+1 555 0100",
  country: "United States",
  timezone: "PST",
  discoverySource: "USACO forum or Discord",
  referral: "academy",
};

describe("registration details", () => {
  it("accepts parent contact, country, time zone and referral details", () => {
    expect(registrationSchema.parse(valid)).toEqual({ ...valid, kind: "camp" });
  });
  it("keeps the referral code from an academy link", () => {
    expect(registrationSchema.parse({ ...valid, referral: "academy-winter" }).referral).toBe("academy-winter");
  });
  it("rejects an invalid student email", () => {
    expect(() => registrationSchema.parse({ ...valid, email: "not-an-email" })).toThrow();
  });
  it("requires parent name, parent email and country", () => {
    for (const key of ["parentName", "parentEmail", "country"] as const) {
      expect(registrationSchema.safeParse({ ...valid, [key]: "" }).success).toBe(false);
    }
  });
  it("rejects a bad WhatsApp number or a source not on the list", () => {
    expect(registrationSchema.safeParse({ ...valid, whatsapp: "call me" }).success).toBe(false);
    expect(registrationSchema.safeParse({ ...valid, discoverySource: "TV" }).success).toBe(false);
  });
  it("allows WhatsApp and source to be left blank", () => {
    expect(registrationSchema.safeParse({ ...valid, whatsapp: "", discoverySource: "" }).success).toBe(true);
  });
  it("tags free trial class sign-ups in the saved referral", () => {
    const trial = registrationSchema.parse({ ...valid, kind: "trial" });
    expect(referralFor(trial)).toBe(`${TRIAL_TAG} · academy`);
    expect(referralFor({ ...trial, referral: "" })).toBe(TRIAL_TAG);
    expect(referralFor(registrationSchema.parse({ ...valid, referral: "" }))).toBeNull();
  });
});
