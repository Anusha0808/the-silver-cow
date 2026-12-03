import { describe, expect, it } from "vitest";
import { CAMP, isEarlyBird, priceOn, seatsLeft } from "./camp";

describe("camp facts", () => {
  it("charges $225 early bird until 12 December", () => {
    expect(CAMP.earlyBirdPrice).toBe(225);
    expect(CAMP.earlyBirdDeadline).toBe("12 Dec");
  });
  it("charges the regular $250 price", () => expect(CAMP.price).toBe(250));
  it("runs 14 days from 23 Dec to 6 Jan", () => {
    expect(CAMP.days).toBe(14);
    expect(CAMP.startLabel).toBe("23 Dec");
    expect(CAMP.dates).toBe("23 Dec – 6 Jan");
  });
  it("places 21 students in teams of 3", () => {
    expect(CAMP.groupSize).toBe(21);
    expect(CAMP.teamSize).toBe(3);
  });
  it("requires basic Python or C++", () => expect(CAMP.prerequisite).toBe("basic Python or C++"));
  it("includes a mock contest", () => expect(CAMP.mockContest).toBe(true));
  it("does not retain the old teaching-hours claim", () => expect("teachingHours" in CAMP).toBe(false));
  it("switches from $225 to $250 after 12 Dec", () => {
    expect(priceOn(new Date("2026-11-30T12:00:00Z"))).toBe(225);
    expect(priceOn(new Date("2026-12-12T23:00:00Z"))).toBe(225);
    expect(isEarlyBird(new Date("2026-12-14T00:00:00Z"))).toBe(false);
    expect(priceOn(new Date("2026-12-14T00:00:00Z"))).toBe(250);
  });
});

describe("seats left", () => {
  it("is hidden until both numbers are filled in", () => {
    expect(seatsLeft({ total: null, taken: null })).toBeNull();
    expect(seatsLeft({ total: 21, taken: null })).toBeNull();
  });
  it("counts down and never goes below zero", () => {
    expect(seatsLeft({ total: 21, taken: 15 })).toBe(6);
    expect(seatsLeft({ total: 21, taken: 25 })).toBe(0);
  });
  it("shows all 21 seats free for now", () => expect(seatsLeft()).toBe(21));
});
