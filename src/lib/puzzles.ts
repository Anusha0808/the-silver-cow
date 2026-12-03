// Puzzle of the week.
//
// HOW TO ADD A PUZZLE: copy the last entry in `puzzles`, bump `number`, set `opens`
// to the day it should go live (UTC), and fill in the text. That's all:
//   - a puzzle appears on /puzzles once its `opens` time has passed;
//   - the newest open puzzle is "this week's puzzle" (its solution stays hidden);
//   - as soon as the next puzzle opens, the previous one moves to "past puzzles"
//     with its answer and solution shown.
// Keep the list in `opens` order. A puzzle with a whole-number `answer` gets an answer box;
// an open-ended one (no `answer`) asks visitors to email their approach instead.

export type Puzzle = {
  number: number;
  /** When the puzzle goes live, in UTC. Its solution is revealed when the next one opens. */
  opens: Date;
  title: string;
  /** Syllabus topic it practises, shown as a tag. */
  topic: string;
  /** Paragraphs of the statement. */
  statement: string[];
  /** Optional code block shown under the statement. */
  code?: string;
  /** The exact question, shown in bold above the answer box. */
  question: string;
  /** Whole-number answer, checked in the browser. Leave out for open-ended puzzles. */
  answer?: number;
  hint: string;
  /** Paragraphs of the worked solution, shown once the next puzzle opens. */
  solution: string[];
  /** Where the puzzle comes from, shown under the title with a link. Leave out for house puzzles. */
  credit?: { text: string; href: string };
  /** Extra link shown with the solution, e.g. official solutions. */
  solutionLink?: { text: string; href: string };
  /** A playable board shown with the statement. */
  interactive?: "noughts-and-crosses";
};

const ANUSHA_ORIGINALS = "https://anusha.garden/blog/Original-Problems";

export const puzzles: Puzzle[] = [
  {
    number: 1,
    opens: new Date("2026-12-03T00:00:00Z"),
    title: "Noughts and Crosses",
    topic: "invariants & strategy",
    credit: {
      text: "Anusha's original, first set in CMI's STEMS CS 2026 paper",
      href: ANUSHA_ORIGINALS,
    },
    interactive: "noughts-and-crosses",
    statement: [
      "Here's a square board full of ⭕ and ❌. The middle square is the pivot. Around it are rings of squares, like the layers of an onion: ring 1 is right next to the pivot, ring 2 goes around that, and so on.",
      "Each ring has four corners (the outlined squares). Your goal is to make the board AWESOMEE: in every ring, all four corners show the same symbol. Ring 1 could be all ❌ while ring 2 is all ⭕, and that's fine.",
      "You have two moves. Spin a ring: every square in that ring slides one step clockwise. Slide a diagonal: pick one of the four shaded diagonals (from a corner of the board towards the pivot) and slide its squares one step inwards. The square closest to the pivot jumps back out to the board's corner.",
      'Try it on the board below. Stuck? Press "show the fastest fix" to watch the shortest solution for that board, one move at a time.',
    ],
    question:
      "What's the smartest way to make any board AWESOMEE in as few moves as possible? Does your plan still work on a bigger board?",
    hint: "Start with the smallest rings. Which moves change one ring's corners without messing up the others?",
    solution: [
      "On a 5 × 5 board, a computer search over all 16,777,216 boards shows that every one can be made AWESOMEE, and none needs more than 8 moves. The board above finds the shortest fix for any 5 × 5 board, so you can test your strategy against it.",
    ],
    solutionLink: {
      text: "STEMS papers and solutions (CMI)",
      href: "https://tessellate.cmi.ac.in/stems/resources/",
    },
  },
  {
    number: 2,
    opens: new Date("2026-12-10T00:00:00Z"),
    title: "Nice numbers",
    topic: "number theory & counting",
    credit: {
      text: "Anusha's original, first set in CMI's STEMS CS 2025 paper",
      href: ANUSHA_ORIGINALS,
    },
    statement: [
      "Write a number in base 4, so it only uses the digits 0, 1, 2 and 3. We call it nice if it has no 0s and reads the same forwards and backwards, like 121 or 3113.",
      "For example 7 is 13 in base 4: not nice, because it isn't the same backwards. 17 is 101: not nice, because it has a 0. 25 is 121: nice!",
    ],
    question:
      "How many nice numbers with at most 10 digits (in base 4) can be divided exactly by 3?",
    answer: 242,
    hint: "In base 10, a number divides by 3 when its digits add up to a multiple of 3. Does the same trick work in base 4?",
    solution: [
      "Since 4 ≡ 1 (mod 3), every power of 4 is ≡ 1, so a number is divisible by 3 exactly when the sum of its base-4 digits is. Numbers below 4¹⁰ have at most 10 digits, and every digit is 1, 2 or 3.",
      "Odd length 2m + 1: choose the first m digits freely (3ᵐ ways); they appear twice, and the middle digit is the only one left to choose. Exactly one of 1, 2, 3 makes the digit sum divisible by 3, so there are 3ᵐ nice multiples of 3.",
      "Even length 2m: the digit sum is twice the sum S of the first half, so we need S divisible by 3. The first m − 1 digits are free and the last one is forced: 3ᵐ⁻¹ ways.",
      "Lengths 1 to 10 give 1, 1, 3, 3, 9, 9, 27, 27, 81, 81, which add up to 242.",
    ],
  },
  {
    number: 3,
    opens: new Date("2026-12-17T00:00:00Z"),
    title: "The lazy counter",
    topic: "time complexity",
    statement: [
      "Bessie wrote a program to count something, then forgot what. Here it is. Before you run it, can you work out what it prints?",
      "(It's written in Python, but it does the same thing in C++.)",
    ],
    code: `count = 0
for i in range(1, 1001):
    j = i
    while j <= 1000:
        count += 1
        j += i
print(count)`,
    question: "What number does the program print?",
    answer: 7069,
    hint: "For a fixed i, how many times does the inner loop run? Try i = 1, 2 and 3 first.",
    solution: [
      "For a fixed i, j visits i, 2i, 3i, … up to 1000, so the inner loop runs ⌊1000 / i⌋ times. The answer is ⌊1000/1⌋ + ⌊1000/2⌋ + … + ⌊1000/1000⌋ = 7069.",
      "The bigger lesson: this sum is about N · ln N (1000 · ln 1000 ≈ 6908). So a loop that looks like it might be O(N²) is really O(N log N). This 'harmonic' pattern shows up all the time in sieves and divisor problems.",
    ],
  },
  {
    number: 4,
    opens: new Date("2026-12-24T00:00:00Z"),
    title: "Odd cows at the gates",
    topic: "number theory",
    statement: [
      "Farmer John has 1000 gates in a row, numbered 1 to 1000, and all of them start closed. He also has 1000 cows, numbered 1 to 1000.",
      "Only the cows with odd numbers get up today. Cow 1 walks past and flips every gate. Then cow 3 flips every gate whose number is a multiple of 3. Then cow 5 flips the multiples of 5, and so on, up to cow 999. (Flipping opens a closed gate and closes an open one.)",
    ],
    question: "How many gates are open at the end?",
    answer: 53,
    hint: "Gate 15 gets flipped by cows 1, 3, 5 and 15. Which gates get flipped an odd number of times?",
    solution: [
      "Write g = 2ᵃ · m with m odd. The odd divisors of g are exactly the divisors of m, and a number has an odd count of divisors only when it is a perfect square. So gate g ends open exactly when its odd part m is a perfect square.",
      "Now count the numbers 2ᵃ · m² ≤ 1000 with m odd: a = 0 gives 16 (m = 1, 3, …, 31), a = 1 gives 11, a = 2 gives 8, a = 3 gives 6, a = 4 gives 4, a = 5 gives 3, a = 6 gives 2, and a = 7, 8, 9 give 1 each. Total: 53.",
    ],
  },
  {
    number: 5,
    opens: new Date("2026-12-31T00:00:00Z"),
    title: "Hay bales in fives",
    topic: "prefix sums",
    statement: [
      "Twenty hay bales stand in a row. The first weighs 1 kg, the second 2 kg, and so on up to the twentieth, which weighs 20 kg.",
      "Bessie wants to take a block of consecutive bales (at least one) whose total weight is a multiple of 5, so she can share it fairly among her 5 friends.",
    ],
    question: "How many different blocks can she choose?",
    answer: 70,
    hint: "Write down the running totals 1, 3, 6, 10, 15, … A block's weight is one running total minus an earlier one. When is that a multiple of 5?",
    solution: [
      "Let P(k) = 1 + 2 + … + k, with P(0) = 0. The block from bale i+1 to bale j weighs P(j) − P(i), and that is a multiple of 5 exactly when P(i) and P(j) leave the same remainder mod 5.",
      "Work out P(0), …, P(20) mod 5: the remainder 0 appears 9 times, 1 appears 8 times and 3 appears 4 times. Any two equal remainders give one block, so the answer is C(9,2) + C(8,2) + C(4,2) = 36 + 28 + 6 = 70.",
      "This is the standard trick for 'count subarrays with sum divisible by K': one pass with prefix sums and a count of each remainder, O(N) instead of O(N²).",
    ],
  },
  {
    number: 6,
    opens: new Date("2027-01-07T00:00:00Z"),
    title: "A million bales",
    topic: "binary search",
    statement: [
      "Bessie gets hungrier every day. On day 1 she eats 1 hay bale, on day 2 she eats 2, on day 3 she eats 3, and so on.",
      "The barn holds exactly 1,000,000 bales.",
    ],
    question: "On which day does the total she has eaten first reach at least 1,000,000 bales?",
    answer: 1414,
    hint: "After 10 days she has eaten 1 + 2 + … + 10 = 55 bales. Is there a quick way to add 1 + 2 + … + d? Then guess a day and check.",
    solution: [
      "After d days she has eaten 1 + 2 + … + d = d(d+1)/2. We want the smallest d with d(d+1)/2 ≥ 1,000,000.",
      "d(d+1)/2 is increasing, so binary search on d works: try the middle of a range, keep the half where the answer must be. Or estimate: d² / 2 ≈ 1,000,000 gives d ≈ 1414. Check: 1413 · 1414 / 2 = 998,991 is too small, and 1414 · 1415 / 2 = 1,000,405 is enough. So the answer is day 1414.",
      "'Find the smallest x where a monotone check passes' is exactly the shape of binary search on the answer.",
    ],
  },
  {
    number: 7,
    opens: new Date("2027-01-14T00:00:00Z"),
    title: "Cows that don't stand together",
    topic: "bitwise & recursion",
    statement: [
      "Write a number in binary. Think of each 1 as a cow and each 0 as an empty stall. The cows are grumpy: no two of them may stand next to each other.",
      "For example 10 = 1010₂ is fine, but 6 = 110₂ is not, because two 1s are adjacent.",
    ],
    question: "How many numbers from 1 to 1000 have no two adjacent 1s in binary?",
    answer: 143,
    hint: "Count the good patterns of 1, 2, 3, … digits. Do you spot a famous sequence?",
    solution: [
      "Let f(n) be the number of length-n binary strings with no two adjacent 1s. A string ends in 0 (anything valid of length n−1 before it) or in 01 (anything valid of length n−2 before it), so f(n) = f(n−1) + f(n−2), with f(1) = 2 and f(2) = 3. That's Fibonacci: f(10) = 144.",
      "Those 144 strings are exactly the numbers 0 to 1023 with the property. Drop 0, and note that 1001 to 1023 all start with 11 in binary (1000 = 1111101000₂), so none of them count. The answer is 143.",
      "In code, the check is one line: n & (n >> 1) == 0.",
    ],
  },
];

/** Puzzles that have opened by `now`, newest first. */
export function openPuzzles(now: Date = new Date()): Puzzle[] {
  return puzzles
    .filter((p) => p.opens <= now)
    .sort((a, b) => b.opens.getTime() - a.opens.getTime());
}

/** This week's puzzle: the newest one that has opened. Its solution is still hidden. */
export function currentPuzzle(now: Date = new Date()): Puzzle | undefined {
  return openPuzzles(now)[0];
}

/** Earlier puzzles, newest first. Their answers and solutions are shown. */
export function pastPuzzles(now: Date = new Date()): Puzzle[] {
  return openPuzzles(now).slice(1);
}

/** When the next puzzle opens (and this week's answer is revealed), if one is scheduled. */
export function nextPuzzleOpens(now: Date = new Date()): Date | undefined {
  return puzzles
    .filter((p) => p.opens > now)
    .sort((a, b) => a.opens.getTime() - b.opens.getTime())[0]?.opens;
}

/** Accepts answers like "7069", " 7,069 " or "7 069". */
export function isCorrectAnswer(puzzle: Puzzle, input: string): boolean {
  if (puzzle.answer === undefined) return false;
  const cleaned = input.replace(/[\s,_]/g, "");
  return /^-?\d+$/.test(cleaned) && Number(cleaned) === puzzle.answer;
}
