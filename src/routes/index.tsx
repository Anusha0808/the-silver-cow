import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

const TITLE = "Silver Sprint — 2-Week Online USACO Silver Bootcamp";
const DESC =
  "A two-week live online winter bootcamp to get you to USACO Silver, taught by olympiad medalists. Dec 21 – Jan 3, $250.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const MAIL =
  "mailto:anuzrella@gmail.com,srivathspradeep@gmail.com?subject=Silver%20Sprint%20bootcamp%20registration";

const days = [
  ["Week 1", "Foundations", [
    "Prefix sums & difference arrays",
    "Sorting with custom comparators",
    "Binary search on the answer",
    "Two pointers & sliding window",
    "Sets, maps & greedy",
    "Mock contest #1 + review",
  ]],
  ["Week 2", "Graphs & contest craft", [
    "Graph basics: DFS, BFS, components",
    "Flood fill & grid graphs",
    "Trees & functional graphs",
    "Bit tricks & complete search",
    "Contest strategy & debugging",
    "Full mock USACO Silver + post-mortem",
  ]],
] as const;

const mentors = [
  {
    name: "Srivaths P",
    href: "https://www.sriv.in",
    tag: "INOI Silver · 2× IOITC · CF Candidate Master",
    bio: "INOI 2023 silver medalist (top 15 in India), twice selected for the IOI Training Camp. Former DSA instructor at TLE Eliminators — designed the curriculum and taught 2,000+ students. B.Tech AI, IIT Gandhinagar.",
  },
  {
    name: "Anusha Gupta",
    href: "https://anusha0808.github.io",
    tag: "EGOI 2023 Bronze · Theoretical CS · ENS Paris-Saclay",
    bio: "EGOI 2023 bronze medalist. MPRI master's student at ENS Paris-Saclay, B.Sc. in Mathematics & CS from Chennai Mathematical Institute. Teaches informatics olympiad prep with a focus on clean, rigorous problem-solving.",
  },
];

const badges = ["EGOI 2023 Bronze", "INOI 2023 Silver", "2× IOITC", "CF Candidate Master", "ENS Paris-Saclay", "CMI", "IIT Gandhinagar"];

const callouts = [
  ["intuition", "Why does binary search on the answer work? Because feasibility is monotone — find the invariant first, code second."],
  ["contest-trap", "Prefix sums overflow at 2·10⁹. Use long long before the judge teaches you."],
  ["invariant", "In two pointers, the window is always valid after the inner loop. Prove it once, reuse it forever."],
];

function Index() {
  const [week, setWeek] = useState(0);
  const card = "rounded-lg border border-border bg-card p-6";
  return (
    <main className="min-h-screen paper-grid">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 font-mono text-sm">
        <span className="font-semibold">silver_sprint<span className="text-accent">.lab</span></span>
        <a href={MAIL} className="underline-offset-4 hover:underline">register →</a>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-10 pt-8">
        <div className="grid gap-4 md:grid-cols-6">
          <div className={`${card} md:col-span-4 md:row-span-2 flex flex-col justify-between`}>
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-primary">the olympiad research lab · winter cohort</p>
              <h1 className="mt-4 text-5xl font-bold leading-[1.05] md:text-6xl">
                Two weeks.<br /><em className="font-normal">One goal:</em> <span className="text-primary">USACO Silver.</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg text-muted-foreground">
                Where theory meets contest speed. Daily live classes, curated problems, mock contests and personal code review from two olympiad medalists.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {badges.map((b) => (
                <span key={b} className="rounded-full border border-border bg-secondary px-3 py-1 font-mono text-xs">{b}</span>
              ))}
            </div>
          </div>
          <div className={`${card} md:col-span-2 bg-ink text-ink-foreground border-transparent`}>
            <p className="font-mono text-xs uppercase tracking-wider text-accent">enrollment</p>
            <p className="mt-3 font-display text-5xl font-bold">$250</p>
            <p className="mt-1 font-mono text-xs opacity-70">full camp · Dec 21 – Jan 3</p>
            <a href={MAIL} className="mt-5 block rounded bg-accent px-4 py-3 text-center font-medium text-accent-foreground hover:opacity-90">Reserve a seat</a>
          </div>
          <div className="grid grid-cols-2 gap-4 md:col-span-2">
            {[["10", "live sessions"], ["60+", "problems"], ["2", "mock contests"], ["1:1", "code review"]].map(([n, l]) => (
              <div key={l} className={card + " p-4"}>
                <div className="font-display text-3xl font-bold text-primary">{n}</div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="schedule" className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid gap-4 md:grid-cols-6">
          <div className={`${card} md:col-span-4`}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-3xl font-bold">The plan</h2>
              <div className="flex rounded border border-border font-mono text-xs">
                {days.map(([w], i) => (
                  <button key={w} onClick={() => setWeek(i)} className={`px-4 py-2 ${week === i ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}>{w}</button>
                ))}
              </div>
            </div>
            <p className="mt-4 font-display text-xl italic text-muted-foreground">{days[week]![1]}</p>
            <ol className="mt-4 divide-y divide-border">
              {days[week]![2].map((it, i) => (
                <li key={it} className="flex gap-4 py-3">
                  <span className="font-mono text-sm text-accent">{String(week * 6 + i + 1).padStart(2, "0")}</span>
                  <span>{it}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-col gap-4 md:col-span-2">
            {callouts.map(([k, t]) => (
              <div key={k} className="rounded-lg border-l-4 border-primary bg-card p-4 shadow-sm">
                <p className="font-mono text-xs text-primary">[!{k}]</p>
                <p className="mt-2 text-sm leading-relaxed">{t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <h2 className="text-3xl font-bold">Theory meets speed</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {mentors.map((m, i) => (
            <a key={m.name} href={m.href} target="_blank" rel="noreferrer" className={`${card} group block`}>
              <p className="font-mono text-xs uppercase tracking-wider text-accent">{i === 0 ? "contest craft & execution" : "intuition & invariants"}</p>
              <h3 className="mt-2 text-3xl font-semibold group-hover:underline">{m.name} ↗</h3>
              <p className="mt-2 font-mono text-xs text-muted-foreground">{m.tag}</p>
              <p className="mt-4 leading-relaxed">{m.bio}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-lg bg-ink p-10 text-center text-ink-foreground md:p-16">
          <p className="font-mono text-sm text-accent">// small cohort, limited seats</p>
          <h2 className="mt-3 text-4xl font-bold md:text-5xl">Spend the break getting promoted.</h2>
          <a href={MAIL} className="mt-8 inline-block rounded bg-accent px-8 py-4 font-medium text-accent-foreground hover:opacity-90">Email us to register</a>
        </div>
      </section>

      <footer className="border-t border-border bg-background py-8 text-center font-mono text-xs text-muted-foreground">
        Silver Sprint · USACO is a trademark of its owners; this camp is independent.
      </footer>
    </main>
  );
}
