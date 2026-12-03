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
      <section className="relative mx-auto max-w-6xl px-6 pb-12 pt-12 motion-safe:animate-fade-in">
        <Cow className="absolute right-6 top-8 hidden h-36 w-48 text-primary md:block" />
        <p className="font-mono text-xs uppercase tracking-wider text-primary">competitive programming winter camp · live online</p>
        <h1 className="mt-4 max-w-4xl text-6xl font-bold leading-[1.02] md:text-7xl">
          The Silver Cow.
          <span className="mt-4 block text-3xl font-semibold leading-tight text-primary md:text-5xl">
            From writing code to solving problems in {CAMP.days} days.
          </span>
        </h1>
        <p className="mt-6 max-w-2xl text-xl">
          Two olympiad medalists teach the foundations of competitive programming live, then you solve problems in teams. Useful for USACO, Codeforces, olympiads and coding interviews. You only need basic Python or C++.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">
          <Link to="/register" className="rounded bg-primary px-7 py-3 font-medium text-primary-foreground hover:opacity-90">Register for the camp</Link>
          {isTrialOpen() && (
            <a href="#free-trial" className="rounded border-2 border-primary px-6 py-2.5 font-medium text-primary hover:bg-secondary">Free trial class, {TRIAL_CLASS.shortDate}</a>
          )}
        </div>
        <p className="mt-5 font-mono text-sm">
          <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_PUZZLE_EVENT))} className="text-primary hover:underline">
            try the chessboard puzzle ♞
          </button>
          {puzzle && <> · <Link to="/puzzles" className="text-primary hover:underline">puzzle of the week →</Link></>}
        </p>
      </section>

      {/* 2. The facts, once */}
      <section className="bg-primary text-primary-foreground motion-safe:animate-fade-in">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 py-8 sm:grid-cols-2 lg:grid-cols-4 lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider">live online · winter break</p>
            <p className="mt-2 text-2xl font-bold">{CAMP.dates}</p>
            <p className="mt-1 text-sm">{CAMP.days} days · 4 hours a day · recorded</p>
          </div>
          <div>
            <p className="text-2xl font-bold">{CAMP.groupSize} students</p>
            <p className="mt-1 text-sm">per group, in teams of {CAMP.teamSize}</p>
          </div>
          <div>
            <p className="text-2xl font-bold">Mock contest</p>
            <p className="mt-1 text-sm">with a full review at the end</p>
          </div>
          <div>
            <div className="flex items-end gap-3">
              <p className="text-5xl font-bold">${priceOn()}</p>
              {isEarlyBird() && <span className="pb-1 text-2xl line-through opacity-70">${CAMP.price}</span>}
            </div>
            {isEarlyBird() && <p className="mt-1 font-mono text-xs">early bird until {CAMP.earlyBirdDeadline}</p>}
            <DiscountNote className="mt-2" />
            <SeatsLeft className="mt-2" />
          </div>
        </div>
      </section>

      {/* 3. Who we are */}
      <section className="mx-auto max-w-6xl px-6 py-14 motion-safe:animate-fade-in">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-primary">who we are</p>
            <h2 className="mt-3 text-4xl font-bold">Two olympiad medalists, teaching live.</h2>
          </div>
          <Link to="/about" className="font-mono text-sm text-primary hover:underline">our story →</Link>
        </div>
        <p className="mt-3 font-mono text-xs uppercase tracking-wider text-foreground">
          2,000+ students taught · INOI 2023 silver · EGOI 2023 bronze · both selected for the IOI Training Camp
        </p>
        <div className="mt-8 grid items-center gap-8 md:grid-cols-[260px_minmax(0,1fr)] md:gap-12">
          <figure className="offset-shadow mx-auto w-full max-w-[260px] rounded-lg border border-primary bg-card p-3">
            <img
              src="/egoi-2023-medal.jpg"
              alt="Anusha Gupta holding the Indian flag and wearing her EGOI 2023 bronze medal"
              width="504"
              height="700"
              loading="lazy"
              className="w-full rounded object-cover"
            />
            <figcaption className="px-1 pt-3 font-mono text-xs uppercase tracking-wider text-primary">Anusha at the EGOI 2023 medal ceremony · bronze</figcaption>
          </figure>
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-primary">why olympiads?</p>
            <blockquote className="mt-4 text-2xl font-medium italic leading-snug text-foreground md:text-3xl">
              "The informatics olympiad taught me how to develop my thinking skills and made me fall in love with problem solving! School work started to feel boring, and this was like solving puzzles every day."
            </blockquote>
            <p className="mt-4 text-lg">— Anusha Gupta</p>
          </div>
        </div>
        <div className="mt-12 grid items-start gap-8 md:grid-cols-2">
          {mentors.map((mentor) => <MentorCard key={mentor.name} mentor={mentor} />)}
        </div>
      </section>

      {/* 4. What you'll learn */}
      <section className="mx-auto max-w-6xl px-6 py-14 motion-safe:animate-fade-in">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-primary">what you'll learn</p>
            <h2 className="mt-3 text-4xl font-bold">Every topic, and how they connect.</h2>
          </div>
          <Link to="/syllabus" className="font-mono text-sm text-primary hover:underline">full topic outline →</Link>
        </div>
        <p className="mt-2">Click a topic to see what leads to it.</p>
        <div className="mt-6"><TopicGraph /></div>
      </section>

      {/* 5. A day at camp */}
      <SampleDay />
      <section className="mx-auto max-w-6xl px-6 pb-14 motion-safe:animate-fade-in">
        <div className="grid gap-6 rounded-lg bg-secondary p-8 md:grid-cols-2 md:p-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-primary">why teams?</p>
            <h2 className="mt-3 text-3xl font-bold">You learn more when you say your thinking out loud.</h2>
          </div>
          <p className="text-lg">Talking a problem through builds more skill than solving it alone. Teammates trade ideas, explain their reasoning and spot each other's gaps. At the end, a mock contest puts it all together under contest conditions, and we review the solutions together.</p>
        </div>
      </section>

      {/* 6. Try before you decide */}
      {isTrialOpen() ? <TrialClassBanner /> : <FreeLectureBanner />}
      <CampQuiz />

      {/* 7. Proof */}
      <Reviews />

      {/* 8. Parent questions */}
      <section className="mx-auto max-w-3xl px-6 py-14 motion-safe:animate-fade-in">
        <p className="font-mono text-xs uppercase tracking-wider text-primary">for parents</p>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="mt-3 text-4xl font-bold">Questions parents ask</h2>
          <Link to="/parents" className="font-mono text-sm text-primary hover:underline">all questions →</Link>
        </div>
        <div className="mt-6 divide-y divide-border border-y border-border">
          {homeFaq.map((item) => (
            <details key={item.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium text-foreground">
                {item.q}<span className="font-mono text-primary transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* 9. Register */}
      <section className="mx-auto max-w-6xl px-6 py-16 motion-safe:animate-fade-in">
        <div className="grid items-center gap-8 rounded-lg bg-primary p-10 text-primary-foreground md:grid-cols-2 md:p-16">
          <div>
            <p className="font-mono text-sm">// {CAMP.groupSize} students · teams of {CAMP.teamSize}</p>
            <h2 className="mt-3 text-4xl font-bold text-primary-foreground md:text-5xl">Learn to solve problems over the break.</h2>
          </div>
          <div className="text-center md:text-right">
            <p className="text-6xl font-bold">${priceOn()} {isEarlyBird() && <span className="text-2xl line-through opacity-70">${CAMP.price}</span>}</p>
            <p className="mt-2 font-mono text-xs">{isEarlyBird() && `early bird till ${CAMP.earlyBirdDeadline} · `}{CAMP.dates} · {CAMP.days} days</p>
            <SeatsLeft className="mt-2" />
            <Link to="/register" className="mt-6 inline-block rounded bg-background px-8 py-4 font-medium text-primary">Register now</Link>
            {isTrialOpen() && (
              <p className="mt-3 font-mono text-xs">
                not sure yet? <a href="#free-trial" className="underline underline-offset-4">join the free trial class first</a>
              </p>
            )}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
