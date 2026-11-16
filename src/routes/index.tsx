import { createFileRoute } from "@tanstack/react-router";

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

function Index() {
  return (
    <main className="min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 font-mono text-sm">
        <span className="font-semibold">silver_sprint<span className="text-accent">.cpp</span></span>
        <a href={MAIL} className="underline-offset-4 hover:underline">register →</a>
      </header>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 pt-10 md:grid-cols-[1.3fr_1fr] md:items-center">
        <div>
          <p className="font-mono text-sm text-primary">// winter bootcamp · online · live</p>
          <h1 className="mt-4 text-5xl font-extrabold leading-[1.02] md:text-7xl">
            Two weeks.<br />One goal:<br /><span className="text-primary">USACO Silver.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            A focused holiday camp for Bronze-level students ready to climb. Daily live classes, hand-picked problems,
            mock contests and personal code review from olympiad medalists.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href={MAIL} className="rounded bg-primary px-6 py-3 font-medium text-primary-foreground transition hover:opacity-90">
              Reserve a seat — $250
            </a>
            <a href="#schedule" className="font-mono text-sm underline underline-offset-4">see the plan</a>
          </div>
        </div>
        <div className="rounded-lg bg-ink p-6 font-mono text-sm leading-7 text-ink-foreground shadow-2xl">
          <div className="mb-4 flex gap-2"><i className="h-3 w-3 rounded-full bg-accent" /><i className="h-3 w-3 rounded-full bg-muted-foreground" /><i className="h-3 w-3 rounded-full bg-primary" /></div>
          <p><span className="text-accent">int</span> main() {"{"}</p>
          <p className="pl-4">dates = <span className="text-accent">"Dec 21 – Jan 3"</span>;</p>
          <p className="pl-4">format = <span className="text-accent">"live, online"</span>;</p>
          <p className="pl-4">level = BRONZE → SILVER;</p>
          <p className="pl-4">price = <span className="text-accent">250</span>; <span className="opacity-60">// USD</span></p>
          <p className="pl-4">mock_contests = <span className="text-accent">2</span>;</p>
          <p className="pl-4">return <span className="text-accent">PROMOTED</span>;</p>
          <p>{"}"}</p>
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-6xl gap-px bg-border md:grid-cols-4">
          {[["10", "live sessions"], ["60+", "curated problems"], ["2", "mock contests"], ["1:1", "code feedback"]].map(([n, l]) => (
            <div key={l} className="bg-card px-6 py-8">
              <div className="font-display text-4xl font-extrabold text-primary">{n}</div>
              <div className="mt-1 font-mono text-xs uppercase tracking-wider text-muted-foreground">{l}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="schedule" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-4xl font-extrabold">The plan</h2>
        <p className="mt-2 text-muted-foreground">Every core Silver topic, in the order that builds intuition.</p>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {days.map(([w, t, items]) => (
            <div key={w} className="rounded-lg border border-border bg-card p-8">
              <p className="font-mono text-sm text-accent">{w}</p>
              <h3 className="mt-1 text-2xl font-semibold">{t}</h3>
              <ol className="mt-6 space-y-3">
                {items.map((it, i) => (
                  <li key={it} className="flex gap-4">
                    <span className="font-mono text-sm text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                    <span>{it}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink py-20 text-ink-foreground">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-4xl font-extrabold">Your mentors</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            {mentors.map((m) => (
              <a key={m.name} href={m.href} target="_blank" rel="noreferrer" className="group block border-t border-ink-foreground/20 pt-6">
                <p className="font-mono text-xs uppercase tracking-wider text-accent">{m.tag}</p>
                <h3 className="mt-2 text-3xl font-semibold group-hover:underline">{m.name} ↗</h3>
                <p className="mt-4 leading-relaxed opacity-80">{m.bio}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <p className="font-mono text-sm text-primary">// small cohort, limited seats</p>
        <h2 className="mt-3 text-5xl font-extrabold">Spend the break getting promoted.</h2>
        <p className="mt-4 text-lg text-muted-foreground">Dec 21 – Jan 3 · Live online · $250 for the full camp</p>
        <a href={MAIL} className="mt-8 inline-block rounded bg-accent px-8 py-4 font-medium text-accent-foreground transition hover:opacity-90">
          Email us to register
        </a>
      </section>

      <footer className="border-t border-border py-8 text-center font-mono text-xs text-muted-foreground">
        Silver Sprint · USACO is a trademark of its owners; this camp is independent.
      </footer>
    </main>
  );
}
