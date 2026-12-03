import { describe, expect, it } from "vitest";
import { currentPuzzle, isCorrectAnswer, nextPuzzleOpens, pastPuzzles, puzzles } from "./puzzles";

describe("puzzle of the week", () => {
  it("keeps puzzles numbered in order with increasing open dates", () => {
    puzzles.forEach((p, i) => {
      expect(p.number).toBe(i + 1);
      if (i > 0) expect(p.opens.getTime()).toBeGreaterThan(puzzles[i - 1]!.opens.getTime());
    });
  });

  it("shows nothing before the first puzzle opens", () => {
    expect(currentPuzzle(new Date("2026-12-01T00:00:00Z"))).toBeUndefined();
  });

  it("shows puzzle 1 in its first week, with no answers revealed", () => {
    const now = new Date("2026-12-05T12:00:00Z");
    expect(currentPuzzle(now)?.number).toBe(1);
    expect(pastPuzzles(now)).toEqual([]);
    expect(nextPuzzleOpens(now)).toEqual(new Date("2026-12-10T00:00:00Z"));
  });

  it("reveals last week's puzzle when the next one opens", () => {
    const now = new Date("2026-12-10T00:00:00Z");
    expect(currentPuzzle(now)?.number).toBe(2);
    expect(pastPuzzles(now).map((p) => p.number)).toEqual([1]);
  });

  it("checks answers, ignoring spaces and commas", () => {
    const p = puzzles[2]!;
    expect(isCorrectAnswer(p, " 7,069 ")).toBe(true);
    expect(isCorrectAnswer(p, "7069")).toBe(true);
    expect(isCorrectAnswer(p, "7068")).toBe(false);
    expect(isCorrectAnswer(p, "seven")).toBe(false);
  });

  it("never accepts an answer for open-ended puzzles", () => {
    expect(puzzles[0]!.answer).toBeUndefined();
    expect(isCorrectAnswer(puzzles[0]!, "0")).toBe(false);
  });

  it("has the right answers (brute force)", () => {
    let nice = 0;
    for (let n = 1; n < 4 ** 10; n++) {
      const d = n.toString(4);
      if (!d.includes("0") && d === [...d].reverse().join("") && n % 3 === 0) nice++;
    }
    expect(puzzles[1]!.answer).toBe(nice);

    let count = 0;
    for (let i = 1; i <= 1000; i++) for (let j = i; j <= 1000; j += i) count++;
    expect(puzzles[2]!.answer).toBe(count);

    let open = 0;
    for (let g = 1; g <= 1000; g++) {
      let flips = 0;
      for (let d = 1; d <= g; d += 2) if (g % d === 0) flips++;
      if (flips % 2 === 1) open++;
    }
    expect(puzzles[3]!.answer).toBe(open);

    let blocks = 0;
    for (let i = 1; i <= 20; i++)
      for (let j = i, s = 0; j <= 20; j++) {
        s += j;
        if (s % 5 === 0) blocks++;
      }
    expect(puzzles[4]!.answer).toBe(blocks);

    let d = 1;
    while ((d * (d + 1)) / 2 < 1_000_000) d++;
    expect(puzzles[5]!.answer).toBe(d);

    let lonely = 0;
    for (let n = 1; n <= 1000; n++) if ((n & (n >> 1)) === 0) lonely++;
    expect(puzzles[6]!.answer).toBe(lonely);
  });
});
