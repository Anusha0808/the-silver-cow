import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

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

const arr = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];
const target = 23;
const trace = (() => {
  const out: { lo: number; hi: number; mid: number; msg: string }[] = [];
  let lo = 0, hi = arr.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const v = arr[mid]!;
    out.push({ lo, hi, mid, msg: v === target ? `a[${mid}]=${v} == ${target} → FOUND` : v < target ? `a[${mid}]=${v} < ${target} → lo=${mid + 1}` : `a[${mid}]=${v} > ${target} → hi=${mid - 1}` });
    if (v === target) break;
    if (v < target) lo = mid + 1; else hi = mid - 1;
  }
  return out;
})();

const problems = [
  ["Cow Gymnastics", "complete search", "AC"],
  ["Mootube", "DSU / offline", "AC"],
  ["Haybale Feast", "two pointers", "AC"],
  ["Moocast", "DFS", "AC"],
  ["Convention", "binary search", "AC"],
  ["Rental Service", "greedy", "AC"],
];

function Index() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setStep((s) => (s + 1) % (trace.length + 2)), 1200);
    return () => clearInterval(t);
  }, []);
  const cur = trace[Math.min(step, trace.length - 1)]!;
  const box = "rounded-lg border border-ink-foreground/15 bg-ink-foreground/[0.03] p-5";
  return (
    <main className="min-h-screen bg-ink font-mono text-ink-foreground">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 text-sm">
        <span><span className="text-primary-glow">$</span> ./silver_sprint --winter</span>
        <a href={MAIL} className="rounded border border-primary-glow/50 px-3 py-1 text-primary-glow hover:bg-primary-glow/10">register</a>
      </header>

      <section className="mx-auto grid max-w-6xl gap-4 px-6 pt-8 md:grid-cols-12">
        <div className={`${box} md:col-span-7 flex flex-col justify-between`}>
          <div>
            <p className="text-xs text-primary-glow">● LIVE · ONLINE · DEC 21 – JAN 3</p>
            <h1 className="mt-4 font-sans text-5xl font-semibold leading-[1.05] tracking-tight md:text-6xl" style={{ fontFamily: "var(--font-sans)" }}>
              Bronze → <span className="text-primary-glow glow-text">Silver</span><br />in 14 days.
            </h1>
            <p className="mt-5 max-w-lg font-sans text-base opacity-75">
              Daily live classes, 60+ curated problems, two full mock contests and 1:1 code review from olympiad medalists.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href={MAIL} className="rounded bg-primary-glow px-6 py-3 font-semibold text-ink glow-box hover:opacity-90">reserve_seat($250)</a>
            <a href="#schedule" className="text-sm opacity-70 hover:opacity-100">cat plan.txt ↓</a>
          </div>
        </div>

        <div className={`${box} md:col-span-5`}>
          <div className="mb-3 flex items-center justify-between text-xs opacity-60"><span>trace: binary_search(a, {target})</span><span>step {Math.min(step, trace.length - 1) + 1}/{trace.length}</span></div>
          <div className="grid grid-cols-10 gap-1">
            {arr.map((v, i) => {
              const inRange = i >= cur.lo && i <= cur.hi;
              const isMid = i === cur.mid;
              return (
                <div key={i} className={`rounded py-2 text-center text-xs transition-all duration-300 ${isMid ? "bg-accent text-accent-foreground glow-box-accent" : inRange ? "bg-primary-glow/20 text-primary-glow" : "opacity-25"}`}>{v}</div>
              );
            })}
          </div>
          <div className="mt-2 grid grid-cols-10 gap-1 text-center text-[10px] opacity-60">
            {arr.map((_, i) => <div key={i}>{i === cur.lo ? "lo" : i === cur.hi ? "hi" : ""}</div>)}
          </div>
          <div className="mt-4 space-y-1 text-xs">
            {trace.slice(0, Math.min(step, trace.length - 1) + 1).map((t, i) => (
              <p key={i}><span className="text-primary-glow">&gt;</span> {t.msg}</p>
            ))}
            <p className="animate-pulse text-primary-glow">▍</p>
          </div>
        </div>

        {[["10", "live sessions"], ["60+", "problems"], ["2", "mock contests"], ["1:1", "code review"]].map(([n, l]) => (
          <div key={l} className={`${box} md:col-span-3`}>
            <div className="text-3xl font-semibold text-primary-glow">{n}</div>
            <div className="mt-1 text-[11px] uppercase tracking-wider opacity-60">{l}</div>
          </div>
        ))}
      </section>

      <section id="schedule" className="mx-auto grid max-w-6xl gap-4 px-6 py-16 md:grid-cols-12">
        {days.map(([w, t, items]) => (
          <div key={w} className={`${box} md:col-span-4`}>
            <p className="text-xs text-accent">{w.toLowerCase().replace(" ", "_")}/</p>
            <h3 className="mt-1 font-sans text-xl font-semibold" style={{ fontFamily: "var(--font-sans)" }}>{t}</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {items.map((it, i) => (
                <li key={it} className="flex gap-3"><span className="opacity-40">{String(i + 1).padStart(2, "0")}</span><span className="opacity-90">{it}</span></li>
              ))}
            </ul>
          </div>
        ))}
        <div className={`${box} md:col-span-4`}>
          <p className="text-xs text-accent">problemset/</p>
          <h3 className="mt-1 font-sans text-xl font-semibold" style={{ fontFamily: "var(--font-sans)" }}>Sample problems</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {problems.map(([n, tag, v]) => (
              <li key={n} className="flex items-center justify-between gap-2">
                <span className="truncate opacity-90">{n}</span>
                <span className="flex shrink-0 items-center gap-2"><span className="rounded bg-ink-foreground/10 px-2 py-0.5 text-[10px]">{tag}</span><span className="text-primary-glow">{v}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <h2 className="mb-6 text-sm opacity-60">$ whoami --mentors</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {mentors.map((m) => (
            <a key={m.name} href={m.href} target="_blank" rel="noreferrer" className={`${box} group block transition hover:border-primary-glow/60`}>
              <h3 className="font-sans text-2xl font-semibold group-hover:text-primary-glow" style={{ fontFamily: "var(--font-sans)" }}>{m.name} ↗</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {m.tag.split(" · ").map((b) => <span key={b} className="rounded-full border border-primary-glow/40 px-2.5 py-0.5 text-[11px] text-primary-glow">{b}</span>)}
              </div>
              <p className="mt-4 font-sans text-sm leading-relaxed opacity-75">{m.bio}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className={`${box} p-10 text-center md:p-14`}>
          <p className="text-xs text-accent">// small cohort, limited seats</p>
          <h2 className="mt-3 font-sans text-4xl font-semibold" style={{ fontFamily: "var(--font-sans)" }}>Spend the break getting <span className="text-primary-glow glow-text">promoted</span>.</h2>
          <a href={MAIL} className="mt-8 inline-block rounded bg-primary-glow px-8 py-3 font-semibold text-ink glow-box hover:opacity-90">email_us --register</a>
        </div>
      </section>

      <footer className="border-t border-ink-foreground/10 py-8 text-center text-xs opacity-50">
        Silver Sprint · USACO is a trademark of its owners; this camp is independent.
      </footer>
    </main>
  );
}
