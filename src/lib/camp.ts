export const CAMP = {
  name: "The Silver Cow",
  price: 200,
  days: 7,
  teachingHours: 28,
  startLabel: "Dec 26",
  dates: "Dec 26 – Jan 1",
  emails: ["anuzrella@gmail.com", "srivathspradeep@gmail.com"],
};

export const MAIL = `mailto:${CAMP.emails.join(",")}?subject=The%20Silver%20Cow%20registration`;

export type Topic = { id: string; label: string; day: number; x: number; y: number; note: string };

export const topics: Topic[] = [
  { id: "ps", label: "Prefix Sums", day: 1, x: 70, y: 60, note: "Turn range queries into O(1) subtractions. Difference arrays do the reverse for range updates." },
  { id: "sort", label: "Sorting", day: 1, x: 70, y: 200, note: "Custom comparators and sorting by events — half of Silver starts with 'sort it first'." },
  { id: "bs", label: "Binary Search", day: 2, x: 230, y: 60, note: "Binary search on the answer: if feasibility is monotone, guess and check in log time." },
  { id: "tp", label: "Two Pointers", day: 2, x: 230, y: 200, note: "Sliding windows that stay valid after every inner loop. Prove the invariant once." },
  { id: "greedy", label: "Sets & Greedy", day: 3, x: 390, y: 130, note: "Ordered sets, maps and exchange arguments for picking the locally best choice." },
  { id: "graph", label: "DFS / BFS", day: 4, x: 390, y: 270, note: "Connected components, reachability and shortest paths in unweighted graphs." },
  { id: "flood", label: "Flood Fill", day: 5, x: 550, y: 200, note: "Grids are graphs. Count regions, perimeters and enclosed areas." },
  { id: "tree", label: "Trees & Func. Graphs", day: 5, x: 550, y: 330, note: "Subtree DP-lite, cycles in functional graphs, and walking pointers." },
  { id: "silver", label: "USACO Silver", day: 7, x: 690, y: 200, note: "Day 6–7: team problem solving on real Silver sets, then a full mock contest and review." },
];

export const edges: [string, string][] = [
  ["ps", "bs"], ["sort", "tp"], ["sort", "greedy"], ["bs", "greedy"], ["tp", "greedy"],
  ["greedy", "silver"], ["graph", "flood"], ["graph", "tree"], ["flood", "silver"], ["tree", "silver"], ["bs", "silver"],
];

export const schedule = [
  { day: 1, title: "Prefix sums & sorting", items: ["Prefix sums, difference arrays", "Custom comparators, sweep ideas"] },
  { day: 2, title: "Binary search & two pointers", items: ["Binary search on the answer", "Sliding window invariants"] },
  { day: 3, title: "Sets, maps & greedy", items: ["Ordered sets and maps", "Exchange arguments"] },
  { day: 4, title: "Graphs I", items: ["DFS, BFS, components", "Adjacency lists, implicit graphs"] },
  { day: 5, title: "Graphs II", items: ["Flood fill on grids", "Trees and functional graphs"] },
  { day: 6, title: "Complete search & contest craft", items: ["Bitmask enumeration", "Debugging and time management"] },
  { day: 7, title: "Team problem solving + mock", items: ["Solve Silver sets in teams", "Full mock contest and review"] },
];

export const mentors = [
  {
    name: "Srivaths P", href: "https://www.sriv.in", role: "contest craft & execution",
    tag: "INOI Silver · 2× IOITC · CF Candidate Master",
    tagline: "I focus on the intuition and the pattern recognition for each problem.",
    bio: "INOI 2023 silver medalist (top 15 in India), twice selected for the IOI Training Camp. Former DSA instructor at TLE Eliminators — designed the curriculum and taught 2,000+ students. B.Tech AI, IIT Gandhinagar.",
  },
  {
    name: "Anusha Gupta", href: "https://anusha0808.github.io", role: "intuition & invariants",
    tag: "EGOI 2023 Bronze · INOI 2023 Bronze · Research in Logic",
    tagline: "I focus on how to approach a problem and the thinking process behind it.",
    bio: "EGOI 2023 and INOI 2023 bronze medalist. MPRI master's student, research in logic, B.Sc. in Mathematics & CS from Chennai Mathematical Institute. Teaches informatics olympiad prep with a focus on clean, rigorous problem-solving.",
  },
];

export const posts = [
  { title: "What to think after reading the problem statement", href: "https://anusha0808.github.io/blog/what-to-think-after-reading-the-problem-statement", tag: "problem solving" },
  { title: "Informatics Olympiad", href: "https://anusha0808.github.io/blog/Informatics-Olympiad", tag: "olympiad" },
  { title: "European Girls' Olympiad in Informatics (EGOI)", href: "https://anusha0808.github.io/blog/European-Girls-Olympiad-In-Informatics-(EGOI)", tag: "egoi" },
];

export const reviews = [
  {
    quote:
      "I started working with Anusha in September as a complete beginner in USACO. I'd been coding for a while and could write code properly, but wasn't able to figure out how to approach problems by myself. Her classes changed that — instead of handing me solutions, she would walk through the thinking with me, showing me why the constraints of each problem mattered and how they could help me find the right approach. She would give me practice sets targeted at exactly where I was lacking. She also was honest in telling me when I relied on her for every step and pushed me to think independently. Now I am able to solve medium-rated problems completely on my own. I would recommend her to anyone who wants to get into competitive programming.",
    name: "Nik Gouthama",
    when: "September 2026 – present",
  },
];

export const dayFlow = [
  { time: "0:00–1:15", title: "Live lecture", text: "One core Silver idea, built up from a problem — intuition, constraints and invariants, not just the code." },
  { time: "1:15–1:30", title: "Break", text: "Fifteen minutes to stretch and reset." },
  { time: "1:30–3:00", title: "Team problem solving", text: "Small teams tackle two real olympiad problems while we rotate through rooms with hints." },
  { time: "3:00–3:45", title: "Group debrief", text: "Teams present approaches, edge cases and complexity trade-offs." },
  { time: "3:45–4:00", title: "Wrap-up", text: "We set the next day's solo practice challenge." },
];

export const faq = [
  { q: "Who is this for?", a: "Students making the move from USACO Bronze to Silver — you've passed Bronze, or are close, and want to reach Silver." },
  { q: "What time are classes?", a: "Daily, 4 hours: 8 AM–12 PM PST · 10 AM–2 PM CST · 11 AM–3 PM EST · 9:30 PM–1:30 AM IST · 5–9 PM CET." },
  { q: "Are sessions recorded?", a: "Yes, lectures are recorded so you can rewatch anything you miss." },
  { q: "Is there 1:1 code review?", a: "No. The camp focuses on live teaching and team problem solving rather than individual code review." },
  { q: "Can I get a refund?", a: "Email us before the camp starts and we'll sort it out." },
];
