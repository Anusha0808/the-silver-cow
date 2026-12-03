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
import { CAMP, dayFlow, isEarlyBird, isTrialOpen, priceOn, TRIAL_CLASS, faq, mentors, SHARE_IMAGE_URL, SITE_URL } from "@/lib/camp";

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
  return (
    <SiteShell>
      <PuzzleIntro />
      <section className="relative mx-auto max-w-6xl px-6 pb-12 pt-12 motion-safe:animate-fade-in">
        <Cow className="absolute right-6 top-8 hidden h-36 w-48 text-primary md:block" />
        <p className="font-mono text-xs uppercase tracking-wider text-primary">competitive programming winter camp · live online</p>
        <h1 className="mt-4 max-w-4xl text-6xl font-bold leading-[1.02] md:text-7xl">
          The Silver Cow.
          <span className="mt-4 block text-3xl font-semibold leading-tight text-primary md:text-5xl">
            Competitive programming foundations
            <span className="mt-2 block text-2xl font-medium text-foreground md:text-4xl">
              From writing code to solving problems in 14 days
            </span>
          </span>
        </h1>
        <p className="mt-6 max-w-2xl text-xl">
          A 14-day online winter camp on the foundations of competitive programming, useful for USACO, Codeforces, olympiads and coding interviews. Two olympiad medalists teach live, then you solve problems in teams.
        </p>
        <p className="mt-3 max-w-2xl font-medium text-foreground">You should know basic Python or C++ before joining.</p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link to="/register" className="rounded bg-primary px-7 py-3 font-medium text-primary-foreground hover:opacity-90">Register — ${priceOn()}{isEarlyBird() && ` until ${CAMP.earlyBirdDeadline}`}</Link>
          <Link to="/syllabus" className="font-mono text-sm text-primary hover:underline">see the syllabus →</Link>
          <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_PUZZLE_EVENT))} className="font-mono text-sm text-primary hover:underline">
            try the chessboard puzzle ♞
          </button>
        </div>
        {isTrialOpen() && (
          <p className="mt-4 font-mono text-sm text-foreground">
            Not sure yet? <a href="#free-trial" className="font-semibold text-primary underline underline-offset-4">Free live trial class on {TRIAL_CLASS.dateLabel} →</a>
          </p>
        )}
      </section>

      {isTrialOpen() ? <TrialClassBanner /> : <FreeLectureBanner />}

      <section className="bg-primary text-primary-foreground motion-safe:animate-fade-in">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6 py-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider">live online · winter break</p>
            <p className="mt-2 text-3xl font-bold">23 December – 6 January</p>
            <p className="mt-1 text-sm">14 days · lectures recorded · mock contest with review</p>
          </div>
          <div className="flex items-end gap-3">
            {isEarlyBird() && <span className="pb-2 text-2xl line-through opacity-70">${CAMP.price}</span>}
            <div>
              <p className="text-5xl font-bold">${priceOn()}</p>
              {isEarlyBird() && <p className="mt-1 font-mono text-xs">early bird until {CAMP.earlyBirdDeadline}</p>}
              <DiscountNote className="mt-2" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-8 motion-safe:animate-fade-in">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            [`${CAMP.groupSize} students`, `per group, in teams of ${CAMP.teamSize}`],
            ["Basic Python or C++", "is the only prerequisite"],
            ["Two olympiad medalists", "teach every session live"],
          ].map(([title, text]) => (
            <div key={title} className="rounded-lg border border-border bg-card p-6">
              <h2 className="text-2xl font-semibold">{title}</h2>
              <p className="mt-2">{text}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 border-y border-border py-4 text-center font-mono text-xs uppercase tracking-wider text-foreground">
          2,000+ students taught · INOI 2023 silver · EGOI 2023 bronze
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14 motion-safe:animate-fade-in">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-4xl font-bold">Meet us</h2>
          <Link to="/about" className="font-mono text-sm text-primary hover:underline">our story →</Link>
        </div>
        <div className="mt-8 grid items-start gap-8 md:grid-cols-2">
          {mentors.map((mentor) => <MentorCard key={mentor.name} mentor={mentor} />)}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14 motion-safe:animate-fade-in">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-4xl font-bold">What you'll learn</h2>
          <Link to="/syllabus" className="font-mono text-sm text-primary hover:underline">full topic outline →</Link>
        </div>
        <p className="mt-2">Every topic we teach, and how they lead to each other. Click around.</p>
        <div className="mt-6"><TopicGraph /></div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14 motion-safe:animate-fade-in">
        <h2 className="text-4xl font-bold">How a day works</h2>
        <p className="mt-2">Four connected parts across the 14-day camp. Daily class times will be confirmed soon.</p>
        <ol className="mt-8 grid gap-8 md:grid-cols-4">
          {dayFlow.map((part, index) => (
            <li key={part.title} className="border-t-2 border-primary pt-5">
              <span className="font-mono text-xs text-primary">0{index + 1}</span>
              <h3 className="mt-2 text-2xl font-semibold">{part.title}</h3>
              <p className="mt-2">{part.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14 motion-safe:animate-fade-in">
        <div className="grid gap-8 rounded-lg bg-secondary p-8 md:grid-cols-2 md:p-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-primary">why teams?</p>
            <h2 className="mt-3 text-4xl font-bold">You learn more when you say your thinking out loud.</h2>
          </div>
          <div>
            <p className="text-lg">Talking a problem through builds more skill than solving it alone. Teammates trade ideas, explain their reasoning and spot each other's gaps.</p>
            <p className="mt-5 rounded-lg border border-primary bg-card p-4 text-foreground"><strong>Mock contest + review:</strong> put the ideas together under contest conditions, then learn from the solutions together.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14 motion-safe:animate-fade-in">
        <p className="font-mono text-xs uppercase tracking-wider text-primary">for parents</p>
        <h2 className="mt-3 text-4xl font-bold">A small, structured live camp.</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Who it's for", "Students who know basic Python or C++ and want to get into competitive programming."],
            ["Group size", "21 students per group, with problem solving in teams of 3."],
            ["Recordings", "Every lecture is recorded, so students can revisit anything they miss."],
            ["Refunds", "Request a refund by email before the camp starts."],
          ].map(([title, text]) => (
            <div key={title} className="rounded-lg border border-border bg-card p-5">
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <Reviews />

      <section className="mx-auto max-w-3xl px-6 py-14 motion-safe:animate-fade-in">
        <h2 className="text-4xl font-bold">Questions</h2>
        <div className="mt-6 divide-y divide-border border-y border-border">
          {faq.map((item) => (
            <details key={item.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-medium text-foreground">
                {item.q}<span className="font-mono text-primary transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 motion-safe:animate-fade-in">
        <div className="grid items-center gap-8 rounded-lg bg-primary p-10 text-primary-foreground md:grid-cols-2 md:p-16">
          <div>
            <p className="font-mono text-sm">// 21 students · teams of 3</p>
            <h2 className="mt-3 text-4xl font-bold text-primary-foreground md:text-5xl">Learn to solve problems over the break.</h2>
          </div>
          <div className="text-center md:text-right">
            <p className="text-6xl font-bold">${priceOn()} {isEarlyBird() && <span className="text-2xl line-through opacity-70">${CAMP.price}</span>}</p>
            <p className="mt-2 font-mono text-xs">{isEarlyBird() && `early bird till ${CAMP.earlyBirdDeadline} · `}{CAMP.dates} · {CAMP.days} days</p>
            <DiscountNote className="mt-3" />
            <Link to="/register" className="mt-6 inline-block rounded bg-background px-8 py-4 font-medium text-primary">Register now</Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
