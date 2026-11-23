import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { TopicGraph } from "@/components/TopicGraph";
import { CAMP, mentors, posts, reviews } from "@/lib/camp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Silver Cow — 1-Week Online USACO Silver Camp" },
      { name: "description", content: "A 7-day online USACO Silver camp from Dec 26 with olympiad medalists: 28 hours of teaching plus team problem solving. $200." },
      { property: "og:title", content: "The Silver Cow — 1-Week Online USACO Silver Camp" },
      { property: "og:description", content: "A 7-day online USACO Silver camp from Dec 26 with olympiad medalists: 28 hours of teaching plus team problem solving. $200." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const badges = ["EGOI 2023 Bronze", "INOI 2023 Silver", "INOI 2023 Bronze", "2× IOITC", "CF Candidate Master", "ENS Paris-Saclay", "CMI", "IIT Gandhinagar"];

function Index() {
  const card = "rounded-lg border border-border bg-card p-6";
  return (
    <SiteShell>
      <section className="mx-auto max-w-6xl px-6 pb-10 pt-8">
        <div className="grid gap-4 md:grid-cols-6">
          <div className={`${card} md:col-span-4`}>
            <p className="font-mono text-xs uppercase tracking-wider text-primary">usaco winter camp · from {CAMP.startLabel}</p>
            <h1 className="mt-4 text-5xl font-bold leading-[1.05] md:text-6xl">
              The Silver Cow.<br /><em className="font-normal">One week to</em> <span className="text-primary">USACO Silver.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              7 days, {CAMP.teachingHours} hours of live teaching, then problem solving in teams — taught by two olympiad medalists.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {badges.map((b) => <span key={b} className="rounded-full border border-border bg-secondary px-3 py-1 font-mono text-xs">{b}</span>)}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 md:col-span-2">
            {[["7", "days"], [String(CAMP.teachingHours) + "h", "live teaching"], ["teams", "problem solving"], ["1", "mock contest"]].map(([n, l]) => (
              <div key={l} className={card + " p-4"}>
                <div className="font-display text-3xl font-bold text-primary">{n}</div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-3xl font-bold">The road to Silver</h2>
          <Link to="/syllabus" className="font-mono text-sm text-primary hover:underline">full syllabus →</Link>
        </div>
        <p className="mt-2 text-muted-foreground">Every topic we teach, and how they lead to each other. Click around.</p>
        <div className="mt-6"><TopicGraph /></div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-3xl font-bold">Who are we?</h2>
          <Link to="/about" className="font-mono text-sm text-primary hover:underline">our story →</Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {mentors.map((m) => (
            <div key={m.name} className={card}>
              <p className="font-mono text-xs uppercase tracking-wider text-accent">{m.role}</p>
              <h3 className="mt-2 text-3xl font-semibold">{m.name}</h3>
              <p className="mt-2 font-mono text-xs text-muted-foreground">{m.tag}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <h2 className="text-3xl font-bold">Meet us</h2>
        <div className="mt-6 flex aspect-video items-center justify-center rounded-lg border-2 border-dashed border-border bg-card">
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl text-primary-foreground">▶</div>
            <p className="mt-4 font-mono text-sm text-muted-foreground">intro video from Srivaths & Anusha — coming soon</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-3xl font-bold">From the blog</h2>
          <Link to="/blog" className="font-mono text-sm text-primary hover:underline">all notes →</Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {posts.map((p) => (
            <a key={p.href} href={p.href} target="_blank" rel="noreferrer" className={`${card} group block`}>
              <p className="font-mono text-xs uppercase tracking-wider text-accent">{p.tag}</p>
              <h3 className="mt-2 text-xl font-semibold group-hover:underline">{p.title} ↗</h3>
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <h2 className="text-3xl font-bold">What students say</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.name} className="rounded-lg border-2 border-border bg-card p-6 md:col-span-2">
              <blockquote className="font-display text-lg italic leading-relaxed">"{r.quote}"</blockquote>
              <figcaption className="mt-4 font-mono text-xs text-muted-foreground">
                — {r.name}, {r.when}
              </figcaption>
            </figure>
          ))}
          {Array.from({ length: Math.max(0, 3 - reviews.length) }).map((_, i) => (
            <div key={i} className="rounded-lg border-2 border-dashed border-border bg-card p-6">
              <p className="font-display text-lg italic text-muted-foreground">"A review from our first cohort will appear here."</p>
              <p className="mt-4 font-mono text-xs text-muted-foreground">— student, after the camp</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid items-center gap-8 rounded-lg bg-ink p-10 text-ink-foreground md:grid-cols-2 md:p-16">
          <div>
            <p className="font-mono text-sm text-accent">// small cohort, limited seats</p>
            <h2 className="mt-3 text-4xl font-bold md:text-5xl">Spend the break getting promoted.</h2>
          </div>
          <div className="text-center md:text-right">
            <p className="font-display text-6xl font-bold">${CAMP.price}</p>
            <p className="mt-1 font-mono text-xs opacity-70">full camp · {CAMP.dates} · 7 days</p>
            <Link to="/register" className="mt-6 inline-block rounded bg-accent px-8 py-4 font-medium text-accent-foreground hover:opacity-90">Register now</Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
