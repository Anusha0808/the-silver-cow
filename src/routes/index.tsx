import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { TopicGraph } from "@/components/TopicGraph";
import { Cow } from "@/components/Cow";
import { CAMP, dayFlow, faq, mentors, reviews } from "@/lib/camp";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "The Silver Cow — USACO Silver Winter Camp, Bronze to Silver" },
      { name: "description", content: "A 7-day USACO Silver winter camp online from Dec 26. Bronze to Silver with two olympiad medalists: 28h live teaching plus team problem solving. $200." },
      { property: "og:title", content: "The Silver Cow — USACO Silver Winter Camp" },
      { property: "og:description", content: "Bronze to Silver in 7 days: 28 hours of live teaching plus team problem solving with two olympiad medalists. Online, Dec 26 – Jan 1, $200." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://the-silver-cow.lovable.app/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://the-silver-cow.lovable.app/" }],
  }),
  component: Index,
});

function Index() {
  const card = "rounded-lg border border-border bg-card p-6";
  const facts: [string, string][] = [[CAMP.startLabel, "starts"], ["7", "days"], [CAMP.teachingHours + "h", "live teaching"], ["$" + CAMP.price, "full camp"]];
  return (
    <SiteShell>
      <section className="relative mx-auto max-w-6xl px-6 pb-16 pt-12">
        <Cow className="absolute right-6 top-6 hidden h-40 w-52 text-blush md:block" />
        <p className="font-mono text-xs uppercase tracking-wider text-primary">usaco silver winter camp · online</p>
        <h1 className="mt-4 max-w-4xl text-6xl font-bold leading-[1.02] md:text-7xl">
          The Silver Cow.
          <span className="mt-3 block font-display text-xl font-semibold leading-snug text-primary md:text-3xl">
            USACO Silver winter camp
            <span className="mt-1 block text-lg font-medium text-foreground/80 md:text-2xl">
              <span className="text-bronze">Bronze</span> to <span className="text-primary">Silver</span> in 7 days
            </span>
          </span>
        </h1>
        <p className="mt-6 max-w-2xl text-xl text-muted-foreground">
          A 7-day online USACO Silver winter camp for students making the jump from Bronze to Silver. Two olympiad medalists teach live, then you solve problems in teams.
        </p>
        <div className="mt-8 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-4">
          {facts.map(([n, l]) => (
            <div key={l} className="bg-card p-4">
              <div className="font-display text-3xl font-bold text-primary">{n}</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{l}</div>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link to="/register" className="rounded bg-accent px-7 py-3 font-medium text-accent-foreground hover:opacity-90">Register — ${CAMP.price}</Link>
          <Link to="/syllabus" className="font-mono text-sm text-primary hover:underline">see the syllabus →</Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-4xl font-bold">Meet us</h2>
          <Link to="/about" className="font-mono text-sm text-primary hover:underline">our story →</Link>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-5">
          <div className="flex aspect-video items-center justify-center rounded-lg border-2 border-dashed border-border bg-card md:col-span-3">
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl text-primary-foreground">▶</div>
              <p className="mt-4 font-mono text-sm text-muted-foreground">intro video — coming soon</p>
            </div>
          </div>
          <div className="space-y-4 md:col-span-2">
            {mentors.map((m) => (
              <div key={m.name} className="border-l-4 border-primary pl-4">
                <p className="font-mono text-xs uppercase tracking-wider text-accent">{m.role}</p>
                <h3 className="mt-1 text-2xl font-semibold">{m.name}</h3>
                {m.tagline ? (
                  <p className="mt-2 font-display text-lg italic leading-snug text-foreground">{m.tagline}</p>
                ) : (
                  <p className="mt-2 rounded border border-dashed border-border px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    one-liner goes here
                  </p>
                )}
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {m.tag.split(" · ").map((t) => <span key={t} className="rounded-full bg-secondary px-2.5 py-0.5 font-mono text-[11px]">{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-4xl font-bold">What you'll learn</h2>
          <Link to="/syllabus" className="font-mono text-sm text-primary hover:underline">full syllabus →</Link>
        </div>
        <p className="mt-2 text-muted-foreground">Every topic we teach, and how they lead to each other. Click around.</p>
        <div className="mt-6"><TopicGraph /></div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <h2 className="text-4xl font-bold">How a day works</h2>
        <p className="mt-2 text-muted-foreground">Four hours a day, Dec 26 – Jan 1.</p>
        <div className="mt-4 flex flex-wrap gap-2 font-mono text-xs">
          {["8 AM–12 PM PST", "10 AM–2 PM CST", "11 AM–3 PM EST", "9:30 PM–1:30 AM IST", "5–9 PM CET"].map((t) => (
            <span key={t} className="rounded border-2 border-border bg-card px-2 py-1">{t}</span>
          ))}
        </div>
        <ol className="mt-8 grid gap-8 md:grid-cols-5">
          {dayFlow.map((d, i) => (
            <li key={d.title} className="relative border-t-2 border-primary pt-5">
              <span className="font-mono text-xs text-accent">0{i + 1} · {d.time}</span>
              <h3 className="mt-2 text-2xl font-semibold">{d.title}</h3>
              <p className="mt-2 text-muted-foreground">{d.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <h2 className="text-4xl font-bold">What students say</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.name} className="rounded-lg border-2 border-border bg-card p-6 md:col-span-2">
              <blockquote className="font-display text-lg italic leading-relaxed">"{r.quote}"</blockquote>
              <figcaption className="mt-4 font-mono text-xs text-muted-foreground">— {r.name}, {r.when}</figcaption>
            </figure>
          ))}
          {Array.from({ length: Math.max(0, 2 - reviews.length) }).map((_, i) => (
            <div key={i} className="rounded-lg border-2 border-dashed border-border bg-card p-6">
              <p className="font-display text-lg italic text-muted-foreground">"A review from our first cohort will appear here."</p>
              <p className="mt-4 font-mono text-xs text-muted-foreground">— student, after the camp</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-14">
        <h2 className="text-4xl font-bold">Questions</h2>
        <div className="mt-6 divide-y divide-border border-y border-border">
          {faq.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-medium">
                {f.q}<span className="font-mono text-primary transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2 text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid items-center gap-8 rounded-lg bg-ink p-10 text-ink-foreground md:grid-cols-2 md:p-16">
          <div>
            <p className="font-mono text-sm text-blush">// small cohort, limited seats</p>
            <h2 className="mt-3 text-4xl font-bold md:text-5xl">Bronze to Silver over the break.</h2>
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
