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

const nodes = [
  { id: "ps", label: "Prefix Sums", x: 80, y: 60 },
  { id: "sort", label: "Sorting", x: 80, y: 180 },
  { id: "bs", label: "Binary Search", x: 260, y: 120 },
  { id: "tp", label: "Two Pointers", x: 260, y: 240 },
  { id: "dfs", label: "DFS / BFS", x: 450, y: 60 },
  { id: "ff", label: "Flood Fill", x: 450, y: 180 },
  { id: "fg", label: "Functional Graphs", x: 620, y: 120 },
  { id: "mock", label: "Silver ✓", x: 620, y: 250 },
];
const edges: [string, string][] = [["ps","bs"],["sort","bs"],["sort","tp"],["bs","tp"],["bs","dfs"],["dfs","ff"],["dfs","fg"],["ff","mock"],["fg","mock"],["tp","mock"]];
const notes: Record<string, string> = {
  ps: "Turn range queries into O(1). The first trick every Silver solver reaches for.",
  sort: "Custom comparators unlock greedy — sort by the right key and the problem collapses.",
  bs: "Monotone feasibility ⇒ binary search the answer. Find the invariant first.",
  tp: "The window stays valid after each step. Prove it once, reuse forever.",
  dfs: "Components, reachability, bipartiteness — one traversal, many questions.",
  ff: "Grids are graphs in disguise. Count regions, perimeters, fences.",
  fg: "Every node has one out-edge: cycles and tails. A Silver favourite.",
  mock: "Two full mock contests with post-mortems tie everything together.",
};

function Index() {
  const [sel, setSel] = useState("bs");
  const pos = Object.fromEntries(nodes.map((n) => [n.id, n]));
  return (
    <main className="min-h-screen">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6 font-mono text-sm">
        <span>~/silver-sprint/<span className="text-accent">field-notes</span></span>
        <a href={MAIL} className="underline-offset-4 hover:underline">register →</a>
      </header>

      <article className="mx-auto max-w-5xl px-6">
        <p className="font-mono text-xs text-muted-foreground">tags: #usaco #silver #winter-cohort · Dec 21 – Jan 3</p>
        <h1 className="mt-4 text-5xl font-bold leading-tight md:text-6xl">Contest Field Notes</h1>
        <p className="mt-3 font-display text-2xl italic text-muted-foreground">a two-week notebook from Bronze to USACO Silver</p>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">
          Every Silver topic is a node; every lesson is an edge. Over two weeks of live online classes we walk the graph together —
          intuition first, then clean code, then contest pressure. <a href={MAIL} className="text-primary underline underline-offset-4">$250 for the full camp.</a>
        </p>

        <section id="schedule" className="mt-14">
          <h2 className="text-3xl font-bold">The topic graph</h2>
          <p className="mt-1 text-sm text-muted-foreground">Click a node to open its note.</p>
          <div className="mt-6 grid gap-6 md:grid-cols-[1fr_260px]">
            <div className="overflow-x-auto rounded-lg border border-border bg-card p-4">
              <svg viewBox="0 0 720 300" className="min-w-[560px] w-full">
                {edges.map(([a, b]) => (
                  <line key={a + b} x1={pos[a]!.x} y1={pos[a]!.y} x2={pos[b]!.x} y2={pos[b]!.y}
                    className={sel === a || sel === b ? "stroke-primary" : "stroke-border"} strokeWidth={sel === a || sel === b ? 2 : 1.5} strokeDasharray="4 4" />
                ))}
                {nodes.map((n) => (
                  <g key={n.id} onClick={() => setSel(n.id)} className="cursor-pointer">
                    <circle cx={n.x} cy={n.y} r={sel === n.id ? 11 : 8} className={sel === n.id ? "fill-accent" : "fill-primary"} />
                    <text x={n.x} y={n.y + 28} textAnchor="middle" className="fill-foreground font-mono text-[12px]">{n.label}</text>
                  </g>
                ))}
              </svg>
            </div>
            <aside className="rounded-lg border-l-4 border-accent bg-card p-5">
              <p className="font-mono text-xs text-accent">[!note] {pos[sel]!.label}</p>
              <p className="mt-3 font-display text-lg leading-relaxed">{notes[sel]}</p>
            </aside>
          </div>
        </section>

        <section className="mt-16 grid gap-10 md:grid-cols-2">
          {days.map(([w, t, items]) => (
            <div key={w}>
              <p className="font-mono text-xs text-accent">## {w}</p>
              <h3 className="mt-1 text-2xl font-semibold">{t}</h3>
              <ul className="mt-4 space-y-2">
                {items.map((it) => (
                  <li key={it} className="flex gap-3"><span className="text-primary">→</span><span>[[{it}]]</span></li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="mt-16">
          <h2 className="text-3xl font-bold">The authors of these notes</h2>
          <div className="mt-6 space-y-6">
            {mentors.map((m) => (
              <a key={m.name} href={m.href} target="_blank" rel="noreferrer" className="group grid gap-4 border-t border-border pt-6 md:grid-cols-[200px_1fr]">
                <div>
                  <h3 className="text-2xl font-semibold group-hover:underline">{m.name} ↗</h3>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">{m.tag}</p>
                </div>
                <p className="leading-relaxed">{m.bio}</p>
              </a>
            ))}
          </div>
        </section>

        <section className="my-20 rounded-lg border border-border bg-card p-10 text-center">
          <p className="font-mono text-xs text-primary">[!tip] small cohort, limited seats</p>
          <h2 className="mt-3 text-4xl font-bold">Spend the break getting promoted.</h2>
          <p className="mt-2 text-muted-foreground">Dec 21 – Jan 3 · live online · $250</p>
          <a href={MAIL} className="mt-6 inline-block rounded bg-accent px-8 py-3 font-medium text-accent-foreground hover:opacity-90">Email us to register</a>
        </section>
      </article>

      <footer className="border-t border-border py-8 text-center font-mono text-xs text-muted-foreground">
        Silver Sprint · USACO is a trademark of its owners; this camp is independent.
      </footer>
    </main>
  );
}
