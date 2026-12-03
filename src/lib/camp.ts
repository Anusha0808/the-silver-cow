import anushaPhoto from "@/assets/anusha-gupta.jpg.asset.json";
import srivathsPhoto from "@/assets/srivaths-p.jpg.asset.json";

export const SITE_URL = "https://thesilvercow.com";
// Social share (og:image) card, 1200x630. Served from public/. Rename the file when
// the image changes so Facebook and others fetch the new one instead of a cached copy.
export const SHARE_IMAGE_URL = `${SITE_URL}/share-winter-camp.png`;

export const CAMP = {
  name: "The Silver Cow",
  price: 250,
  earlyBirdPrice: 225,
  earlyBirdDeadline: "12 Dec",
  // Early bird runs through the end of 12 Dec 2026 anywhere on Earth (UTC-12).
  earlyBirdEnds: new Date("2026-12-13T12:00:00Z"),
  days: 14,
  startLabel: "23 Dec",
  dates: "23 Dec – 6 Jan",
  groupSize: 21,
  teamSize: 3,
  prerequisite: "basic Python or C++",
  mockContest: true,
  emails: ["anuzrella@gmail.com", "srivathspradeep@gmail.com"],
  // Public contact address for the free recorded lecture banner.
  // TODO: swap for hello@thesilvercow.com once that inbox exists.
  contactEmail: "anuzrella@gmail.com",
};

export const DISCOUNT_MAILTO = `mailto:${CAMP.contactEmail}?subject=${encodeURIComponent(
  "Discount request — The Silver Cow",
)}&body=${encodeURIComponent(
  "Hi! We're interested in the camp and would like to ask about a bigger discount.\n\nStudent name:\nGrade:\nAnything you'd like us to know:\n",
)}`;

export const FREE_LECTURE_MAILTO = `mailto:${CAMP.contactEmail}?subject=${encodeURIComponent(
  "Free recorded lecture — The Silver Cow",
)}&body=${encodeURIComponent(
  "Hi! I'd like to receive the free recorded lecture from The Silver Cow.\n\nName:\nGrade:\nPython or C++:\n",
)}`;

// Free live trial class. The banner and trial sign-up show until the end of 13 Dec
// anywhere on Earth (UTC-12), then the home page falls back to the recorded lecture offer.
export const TRIAL_CLASS = {
  dateLabel: "13 December",
  shortDate: "13 Dec",
  ends: new Date("2026-12-14T12:00:00Z"),
  // Start time of the trial class, in UTC. Leave null until it's decided: the home page
  // countdown then counts days to 13 Dec. Once set (e.g. new Date("2026-12-13T16:00:00Z")
  // for 8 AM PST), it counts down to the minute.
  startsAt: new Date("2026-12-13T16:00:00Z") as Date | null,
  timeLabel: "5 PM CET · 11 AM EST · 8 AM PST · 9:30 PM IST",
};

// Seats left in the camp. Leave both null to hide the "seats left" line everywhere.
// Only fill these in with real numbers, and update `taken` as seats are paid for.
export const SEATS = {
  total: 21 as number | null,
  taken: 0 as number | null,
};

/** Seats still free, or null when the numbers haven't been filled in (then nothing is shown). */
export function seatsLeft(seats: { total: number | null; taken: number | null } = SEATS): number | null {
  if (seats.total === null || seats.taken === null) return null;
  return Math.max(0, seats.total - seats.taken);
}

// Daily class times, from the camp brief. 8 AM PST is 16:00 UTC in December.
export const CLASS_START_UTC_HOUR = 16;
export const CLASS_HOURS = 4;
export const classTimes = [
  ["PST", "8 AM – 12 PM"],
  ["CST", "10 AM – 2 PM"],
  ["EST", "11 AM – 3 PM"],
  ["CET", "5 PM – 9 PM"],
  ["IST", "9:30 PM – 1:30 AM"],
] as const;

const TRIAL_DAY = { year: 2026, month: 11, day: 13 }; // 13 Dec 2026 (month is 0-based)

/** Whole days from the visitor's local today to 13 Dec in their own calendar. */
export function daysUntilTrial(now: Date): number {
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const trial = Date.UTC(TRIAL_DAY.year, TRIAL_DAY.month, TRIAL_DAY.day);
  return Math.round((trial - today) / 86_400_000);
}

export function isTrialOpen(date: Date = new Date()): boolean {
  return date < TRIAL_CLASS.ends;
}

export function isEarlyBird(date: Date = new Date()): boolean {
  return date < CAMP.earlyBirdEnds;
}

/** Price in USD on the given date: early bird until 12 Dec, then the regular price. */
export function priceOn(date: Date = new Date()): number {
  return isEarlyBird(date) ? CAMP.earlyBirdPrice : CAMP.price;
}

export type Topic = { id: string; code: string; label: string; x: number; y: number; note: string };

export const topics: Topic[] = [
  { id: "tc", code: "O(N)", label: "Time Complexity", x: 70, y: 70, note: "Read the constraints first: know whether O(N log N) or O(N²) will pass before you write any code." },
  { id: "rec", code: "REC", label: "Recursion", x: 70, y: 190, note: "Solve a problem with smaller copies of itself. The basis for complete search and backtracking." },
  { id: "nt", code: "NT", label: "Number Theory", x: 70, y: 300, note: "Primes, divisibility, GCD and modular arithmetic: the maths hiding inside many contest problems." },
  { id: "ps", code: "PS", label: "Prefix Sums", x: 220, y: 60, note: "Turn range queries into O(1) subtractions. Difference arrays do the reverse for range updates." },
  { id: "sort", code: "SORT", label: "Sorting", x: 220, y: 180, note: "Custom comparators and sorting by events — a lot of contest problems start with 'sort it first'." },
  { id: "bit", code: "BIT", label: "Bitwise", x: 380, y: 305, note: "Bit tricks, XOR properties and bitmask enumeration over subsets." },
  { id: "bs", code: "BS", label: "Binary Search", x: 380, y: 70, note: "Binary search on the answer: if feasibility is monotone, guess and check in log time." },
  { id: "tp", code: "TP", label: "Two Pointers", x: 380, y: 190, note: "Sliding windows that stay valid after every inner loop. Prove the invariant once." },
  { id: "greedy", code: "SET", label: "Sets & Greedy", x: 540, y: 150, note: "Ordered sets, maps and exchange arguments for picking the locally best choice." },
  { id: "silver", code: "GO", label: "Contest Ready", x: 690, y: 200, note: "The goal: put it all together on real contest problems, for USACO, Codeforces, olympiads and coding interviews." },
];

export const edges: [string, string][] = [
  ["tc", "ps"], ["tc", "sort"], ["rec", "sort"], ["nt", "bit"], ["ps", "bs"], ["sort", "bs"], ["sort", "tp"],
  ["bs", "greedy"], ["tp", "greedy"], ["greedy", "silver"], ["bs", "silver"], ["bit", "silver"],
];

export const topicOutline = [
  { title: "Time complexity & recursion", items: ["Big-O and reading the constraints", "Recursion and complete search"] },
  { title: "Number theory", items: ["Primes, divisibility and GCD", "Modular arithmetic"] },
  { title: "Prefix sums", items: ["Prefix sums, difference arrays", "2D prefix sums"] },
  { title: "Sorting", items: ["Custom comparators", "Sweep and event sorting"] },
  { title: "Searching", items: ["Binary search on the answer", "Monotone feasibility checks"] },
  { title: "Two pointers, sets & greedy", items: ["Sliding window invariants", "Ordered sets, maps, exchange arguments"] },
  { title: "Bitwise", items: ["Bit tricks and XOR", "Bitmask enumeration"] },
];

export type Mentor = {
  name: string;
  href: string;
  role: string;
  tag: string;
  tagline: string;
  bio: string;
  photo: string;
};

export const mentors: Mentor[] = [
  {
    name: "Srivaths P", href: "https://www.sriv.in", role: "intuition & pattern recognition",
    tag: "INOI 2023 Silver (top 15 in India) · 2× IOITC · Codeforces Candidate Master",
    tagline: "I focus on the intuition and the pattern recognition for each problem.",
    bio: "INOI 2023 silver medalist (top 15 in India), twice selected for the IOI Training Camp. Former DSA instructor at TLE Eliminators — designed the curriculum and taught 2,000+ students. B.Tech AI, IIT Gandhinagar.",
    photo: srivathsPhoto.url,
  },
  {
    name: "Anusha Gupta", href: "https://anusha.garden", role: "approach & thinking process",
    tag: "EGOI 2023 Bronze · INOI 2023 Bronze · Research in logic",
    tagline: "I focus on how to approach a problem and the thinking process behind it.",
    bio: "EGOI 2023 and INOI 2023 bronze medalist. MPRI master's student, research in logic, B.Sc. in Mathematics & CS from Chennai Mathematical Institute. Teaches informatics olympiad prep with a focus on clean, rigorous problem-solving.",
    photo: anushaPhoto.url,
  },
];

export const posts = [
  { title: "What to think after reading the problem statement", href: "https://anusha.garden/blog/what-to-think-after-reading-the-problem-statement", tag: "problem solving" },
  { title: "Informatics Olympiad", href: "https://anusha.garden/blog/Informatics-Olympiad", tag: "olympiad" },
  { title: "European Girls' Olympiad in Informatics (EGOI)", href: "https://anusha.garden/blog/European-Girls-Olympiad-In-Informatics-(EGOI)", tag: "egoi" },
];

/** highlight is a short line pulled from the quote and shown large. */
export type Review = { highlight: string; quote: string; name: string; when?: string; about: string };

export const reviews: Review[] = [
  {
    highlight: "Now I can solve medium-rated problems on my own.",
    quote:
      "I started working with Anusha in September as a complete beginner in USACO. I'd been coding for a while and could write code properly, but wasn't able to figure out how to approach problems by myself. Her classes changed that — instead of handing me solutions, she would walk through the thinking with me, showing me why the constraints of each problem mattered and how they could help me find the right approach. She would give me practice sets targeted at exactly where I was lacking. She also was honest in telling me when I relied on her for every step and pushed me to think independently. Now I am able to solve medium-rated problems completely on my own. I would recommend her to anyone who wants to get into competitive programming.",
    name: "Nik Gouthama",
    when: "September 2026 – present",
    about: "Anusha",
  },
  {
    highlight: "Brilliantly explained.",
    quote:
      "I recently came across Srivaths's TLE session on C++ and wanted to say how brilliantly it was explained. Good vibes!",
    name: "TLE Eliminators student",
    about: "Srivaths",
  },
  {
    highlight: "The energy he brought was genuinely amazing.",
    quote:
      "I'm a second-year CSE student at IIIT Ranchi and recently finished Level 1 of TLE Eliminators. The energy Srivaths brought and the way he connected with everyone in those lectures, especially at just 17 or 18, was genuinely amazing. I really enjoyed learning from him and I'm glad I got the chance.",
    name: "TLE Eliminators Level 1 student",
    about: "Srivaths",
  },
];

// One example day from the brief's daily schedule, shown as "A sample day" on the home page.
// minutes = when the part starts, counted from the start of class.
export const sampleDay = {
  day: 9,
  topic: "Binary search on the answer",
  parts: [
    { minutes: 0, length: "1 h 15", title: "Live lecture", text: "We start from a problem: what's the smallest daily ration that finishes the hay in time? Guess, check, halve the range, and see why it works." },
    { minutes: 75, length: "15 min", title: "Break", text: "Stretch, snack, look away from the screen." },
    { minutes: 90, length: "1 h 30", title: "Team problem solving", text: "Your team of 3 gets two real olympiad problems. Both mentors rotate through the rooms with hints and questions, not answers." },
    { minutes: 180, length: "45 min", title: "Group debrief", text: "Teams present their approaches, the edge cases they hit and the complexity of their solutions." },
    { minutes: 225, length: "15 min", title: "Wrap-up", text: "We set tomorrow's solo practice challenge, so you can try it on your own first." },
  ],
};

export const faq = [
  { q: "Who is this for?", a: "Students who can write basic Python or C++ and want to learn how to solve competitive programming problems, whether for USACO, Codeforces, olympiads and coding interviews." },
  { q: "What time are classes?", a: "4 hours a day: 8 AM – 12 PM PST, which is 11 AM – 3 PM EST, 5 – 9 PM CET and 9:30 PM – 1:30 AM IST." },
  { q: "How large is the group?", a: "Each group has 21 students, working in teams of 3 during problem-solving sessions." },
  { q: "How much does it cost?", a: "$225 if you register by 12 December, then $250. The price covers the full 14-day camp." },
  { q: "Are sessions recorded?", a: "Yes, lectures are recorded so you can rewatch anything you miss." },
  { q: "Is there 1:1 code review?", a: "No. The camp focuses on live teaching and team problem solving rather than individual code review." },
  { q: "Can I get a refund?", a: "Email us before the camp starts to request a refund." },
];

// Parent FAQ on /parents. Only facts from the camp brief and this file.
// An entry with `a: null` is hidden until the answer is filled in.
export type ParentQuestion = { q: string; a: string | null };

export const parentFaq: ParentQuestion[] = [
  { q: "How much does it cost?", a: `$${CAMP.earlyBirdPrice} per student if you register by ${CAMP.earlyBirdDeadline}, then $${CAMP.price}. That covers the full ${CAMP.days}-day camp: live lectures, team problem solving, recordings and the mock contest with review. If the price is a problem for your family, email us and we'll figure something out.` },
  { q: "Who teaches?", a: "Both mentors teach every session live: Srivaths P (INOI 2023 silver, twice selected for the IOI Training Camp, taught 2,000+ students at TLE Eliminators) and Anusha Gupta (EGOI 2023 and INOI 2023 bronze, MPRI master's student in Paris)." },
  { q: "Is it the right level for my child?", a: `It's for students who can already write basic programs in ${CAMP.prerequisite} and want to get good at contest problems. It isn't designed for complete beginners to programming. Not sure? The quiz on the home page takes a minute, and the free class is a good way to find out.` },
  { q: "What age or grade is it for?", a: "Students in grades 8 to 12 who already know basic Python or C++." },
  { q: "How do classes run online?", a: "Live on Zoom, taught by both mentors. For team problem solving, each team of 3 works in its own breakout room while the mentors rotate through the rooms with hints." },
  { q: "Are classes recorded?", a: "Yes. Every lecture is recorded, so students can rewatch anything they missed or want to go over again." },
  { q: "What if my child misses a class?", a: "They can watch the recording of the lecture before the next class. Each day ends by setting a solo practice challenge, so they can catch up on that too." },
  { q: "How big are the groups?", a: `${CAMP.groupSize} students per group, solving problems in teams of ${CAMP.teamSize}. Small teams mean everyone has to talk through their thinking.` },
  { q: "What time are classes?", a: "4 hours a day: 8 AM – 12 PM PST, which is 11 AM – 3 PM EST, 5 – 9 PM CET and 9:30 PM – 1:30 AM IST." },
  { q: "How do we pay?", a: null },
  { q: "Can we get a refund?", a: "Yes. Email us before the camp starts to request a refund." },
  { q: "Is there 1:1 code review?", a: "No. The camp focuses on live teaching and team problem solving rather than individual code review." },
];
