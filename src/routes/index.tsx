import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { TopicGraph } from "@/components/TopicGraph";
import { Cow } from "@/components/Cow";
import { MentorCard } from "@/components/MentorCard";
import { Reviews } from "@/components/Reviews";
import { FreeLectureBanner } from "@/components/FreeLectureBanner";
import { TrialClassBanner } from "@/components/TrialClassBanner";
import { OPEN_PUZZLE_EVENT, PuzzleIntro } from "@/components/PuzzleIntro";
import { DiscountNote } from "@/components/DiscountNote";
import { CampQuiz } from "@/components/CampQuiz";
import { SampleDay } from "@/components/SampleDay";
import { SeatsLeft } from "@/components/SeatsLeft";
import { currentPuzzle } from "@/lib/puzzles";
import { CAMP, isEarlyBird, isTrialOpen, priceOn, TRIAL_CLASS, parentFaq, mentors, SHARE_IMAGE_URL, SITE_URL } from "@/lib/camp";

const description = "The Silver Cow is a 14-day live online competitive programming foundations camp, 23 Dec–6 Jan, for USACO, Codeforces, olympiads and coding interviews. 21 students, teams of 3, mock contest and recordings. $225 early bird until 12 Dec.";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "The Silver Cow — Competitive Programming Foundations Winter Camp" },
      { name: "description", content: description },
      { property: "og:title", content: "The Silver Cow — Competitive Programming Foundations in 14 Days" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:image", content: SHARE_IMAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: SHARE_IMAGE_URL },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
  }),
  component: Index,
});

function Index() {
  const homeFaq = parentFaq.filter((item): item is { q: string; a: string } => item.a !== null).slice(0, 6);
  const puzzle = currentPuzzle();
  return (
    <SiteShell>
      <PuzzleIntro />

      {/* 1. Hook */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-16 pt-10 motion-safe:animate-fade-in md:pt-14 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div>
          <p className="eyebrow">winter camp · live online · {CAMP.dates}</p>
          <h1 className="mt-5 text-6xl leading-[0.98] md:text-7xl lg:text-8xl">The Silver Cow.</h1>
          <p className="mt-5 max-w-2xl text-3xl font-bold leading-tight tracking-tight text-primary md:text-4xl">
            From writing code to solving problems in {CAMP.days} days.
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed md:text-xl">
            Two olympiad medalists teach the foundations of competitive programming live, then you solve problems in teams. Useful for USACO, Codeforces, olympiads and coding interviews. You only need basic Python or C++.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-4">
            <Link to="/register" className="btn-primary px-7 py-3.5 text-base">Register for the camp →</Link>
            {isTrialOpen() && (
              <a href="#free-trial" className="btn-outline px-6 py-3 text-base">Free trial class, {TRIAL_CLASS.shortDate}</a>
            )}
          </div>
          {puzzle && (
            <p className="mt-6 font-mono text-sm">
              <Link to="/puzzles" className="text-primary underline-offset-4 hover:underline">puzzle of the week →</Link>
            </p>
          )}
        </div>
        {/* Taped index card: the chessboard puzzle as the hero picture. */}
        <div className="relative mx-auto w-full max-w-[260px] rotate-2 rounded-lg border border-border bg-card p-5 sm:max-w-[300px] lift transition-transform duration-300 hover:rotate-0">
          <span aria-hidden className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-3 rounded-sm bg-secondary/90" />
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">warm-up · 30 seconds</p>
          <div className="mt-3 grid grid-cols-8 overflow-hidden rounded border-2 border-ink" aria-hidden>
            {Array.from({ length: 64 }, (_, k) => {
              const r = Math.floor(k / 8), c = k % 8;
              const cut = k === 0 || k === 63;
              return (
                <span
                  key={k}
                  className={`aspect-square ${cut ? "bg-background bg-[repeating-linear-gradient(45deg,transparent_0_4px,var(--border)_4px_5px)]" : (r + c) % 2 ? "bg-ink" : "bg-card"}`}
                />
              );
            })}
          </div>
          <p className="mt-4 text-lg font-bold leading-snug text-foreground">Cut two opposite corners off a chessboard. Can 31 dominoes cover the rest?</p>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(OPEN_PUZZLE_EVENT))}
            className="mt-4 font-mono text-sm font-semibold text-primary underline-offset-4 hover:underline"
          >
            try it ♞ →
          </button>
          <Cow className="absolute -bottom-7 -right-7 h-16 w-20 rotate-12 rounded-full border-2 border-primary bg-card p-2 text-primary lift" />
        </div>
      </section>

      {/* 2. The facts, once */}
      <section className="bg-primary text-primary-foreground motion-safe:animate-fade-in">
        <div className="mx-auto grid max-w-6xl gap-px overflow-hidden px-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [CAMP.dates, `${CAMP.days} days · 4 hours a day · recorded`],
            [`${CAMP.groupSize} students`, `per group, in teams of ${CAMP.teamSize}`],
            ["Mock contest", "with a full review at the end"],
          ].map(([title, text]) => (
            <div key={title} className="border-primary-foreground/20 py-3 lg:border-r lg:pr-6 lg:[&:not(:first-child)]:pl-6">
              <p className="text-2xl font-bold tracking-tight">{title}</p>
              <p className="mt-1 text-sm opacity-85">{text}</p>
            </div>
          ))}
          <div className="py-3 lg:pl-6">
            <div className="flex items-baseline gap-3">
              <p className="text-5xl font-extrabold tracking-tight">${priceOn()}</p>
              {isEarlyBird() && <span className="text-xl line-through opacity-60">${CAMP.price}</span>}
            </div>
            {isEarlyBird() && <p className="mt-2 inline-block rounded-full bg-bronze-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-ink">early bird until {CAMP.earlyBirdDeadline}</p>}
            <DiscountNote className="mt-2 text-sm" />
            <SeatsLeft className="mt-2" />
          </div>
        </div>
      </section>

      {/* 3. Who we are */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-6 py-20 motion-safe:animate-fade-in">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">who we are</p>
              <h2 className="mt-4 text-4xl md:text-5xl">Two olympiad medalists, teaching live.</h2>
            </div>
            <Link to="/about" className="font-mono text-sm text-primary hover:underline">our story →</Link>
          </div>
          <ul className="mt-6 flex flex-wrap gap-2">
            {["2,000+ students taught", "INOI 2023 silver", "EGOI 2023 bronze", "both selected for the IOI Training Camp"].map((t) => (
              <li key={t} className="rounded-full border border-border bg-background px-3 py-1 font-mono text-xs text-foreground">{t}</li>
            ))}
          </ul>
          <div className="mt-10 grid items-start gap-8 md:grid-cols-2">
            {mentors.map((mentor) => <MentorCard key={mentor.name} mentor={mentor} />)}
          </div>
          <blockquote className="relative mx-auto mt-16 max-w-3xl text-center">
            <span aria-hidden className="block h-12 text-8xl font-extrabold leading-none text-primary">“</span>
            <p className="mt-2 text-2xl font-medium leading-snug text-foreground md:text-3xl">
              The informatics olympiad taught me how to develop my thinking skills and made me fall in love with problem solving! School work started to feel boring, and this was like solving puzzles every day.
            </p>
            <footer className="mt-5 font-mono text-sm text-primary">Anusha Gupta · why olympiads?</footer>
          </blockquote>
        </div>
      </section>

      {/* 4. What you'll learn */}
      <section className="mx-auto max-w-6xl px-6 py-20 motion-safe:animate-fade-in">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">what you'll learn</p>
            <h2 className="mt-4 text-4xl md:text-5xl">Every topic, and how they connect.</h2>
          </div>
          <Link to="/syllabus" className="font-mono text-sm text-primary hover:underline">full topic outline →</Link>
        </div>
        <p className="mt-3 text-lg">Click a topic to see what leads to it.</p>
        <div className="mt-8"><TopicGraph /></div>
      </section>

      {/* 5. A day at camp */}
      <div className="border-y border-border bg-card">
        <SampleDay />
        <section className="mx-auto max-w-6xl px-6 pb-20 motion-safe:animate-fade-in">
          <div className="grid gap-6 rounded-xl bg-secondary p-8 md:grid-cols-2 md:p-12">
            <div>
              <p className="eyebrow">why teams?</p>
              <h2 className="mt-4 text-3xl md:text-4xl">You learn more when you say your thinking out loud.</h2>
            </div>
            <p className="self-center text-lg leading-relaxed">Talking a problem through builds more skill than solving it alone. Teammates trade ideas, explain their reasoning and spot each other's gaps. At the end, a mock contest puts it all together under contest conditions, and we review the solutions together.</p>
          </div>
        </section>
      </div>

      {/* 6. Try before you decide */}
      <div className="pt-16">
        {isTrialOpen() ? <TrialClassBanner /> : <FreeLectureBanner />}
      </div>
      <CampQuiz />

      {/* 7. Proof */}
      <div className="border-y border-border bg-card">
        <Reviews />
      </div>

      {/* 8. Parent questions */}
      <section className="mx-auto max-w-3xl px-6 py-20 motion-safe:animate-fade-in">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">for parents</p>
            <h2 className="mt-4 text-4xl md:text-5xl">Questions parents ask</h2>
          </div>
          <Link to="/parents" className="font-mono text-sm text-primary hover:underline">all questions →</Link>
        </div>
        <div className="mt-8 overflow-hidden rounded-xl border border-border bg-card lift">
          {homeFaq.map((item) => (
            <details key={item.q} className="group border-b border-border px-6 py-5 last:border-b-0">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-foreground">
                {item.q}
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-secondary font-mono text-primary transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* 9. Register */}
      <section className="mx-auto max-w-6xl px-6 pb-16 motion-safe:animate-fade-in">
        <div className="relative grid items-center gap-8 overflow-hidden rounded-2xl bg-ink p-10 text-ink-foreground md:grid-cols-2 md:p-16">
          <Cow className="pointer-events-none absolute -bottom-10 -left-8 h-44 w-56 -rotate-12 text-primary opacity-30" />
          <div className="relative">
            <p className="font-mono text-sm text-ink-foreground/80">// {CAMP.groupSize} students · teams of {CAMP.teamSize}</p>
            <h2 className="mt-3 text-4xl text-white md:text-5xl">Learn to solve problems over the break.</h2>
          </div>
          <div className="relative text-center md:text-right">
            <p className="text-6xl font-extrabold tracking-tight text-white">${priceOn()} {isEarlyBird() && <span className="text-2xl font-medium line-through opacity-60">${CAMP.price}</span>}</p>
            <p className="mt-2 font-mono text-xs">{isEarlyBird() && `early bird till ${CAMP.earlyBirdDeadline} · `}{CAMP.dates} · {CAMP.days} days</p>
            <SeatsLeft className="mt-2" />
            <Link to="/register" className="mt-6 inline-flex rounded-[var(--radius)] bg-white px-8 py-4 font-semibold text-primary shadow-[4px_4px_0_var(--primary)] transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_var(--primary)]">Register now →</Link>
            {isTrialOpen() && (
              <p className="mt-4 font-mono text-xs">
                not sure yet? <a href="#free-trial" className="underline underline-offset-4">join the free trial class first</a>
              </p>
            )}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
