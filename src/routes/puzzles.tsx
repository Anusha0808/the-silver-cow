import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { NoughtsBoard } from "@/components/NoughtsBoard";
import { SiteShell } from "@/components/SiteShell";
import { CAMP, SHARE_IMAGE_URL, SITE_URL } from "@/lib/camp";
import {
  currentPuzzle,
  isCorrectAnswer,
  nextPuzzleOpens,
  pastPuzzles,
  type Puzzle,
} from "@/lib/puzzles";

const description =
  "A new competitive programming puzzle every week from The Silver Cow, in the style of USACO Bronze and Silver. Last week's answer and full solution are revealed when the next puzzle goes up.";

export const Route = createFileRoute("/puzzles")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Puzzle of the week — The Silver Cow" },
      { name: "description", content: description },
      { property: "og:title", content: "Puzzle of the week — The Silver Cow" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/puzzles` },
      { property: "og:image", content: SHARE_IMAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: SHARE_IMAGE_URL },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/puzzles` }],
  }),
  component: Puzzles,
});

const dateFmt = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

function Statement({ puzzle }: { puzzle: Puzzle }) {
  return (
    <>
      {puzzle.statement.map((paragraph) => (
        <p key={paragraph} className="mt-3 text-lg">
          {paragraph}
        </p>
      ))}
      {puzzle.code && (
        <pre className="mt-4 overflow-x-auto rounded bg-secondary p-4 font-mono text-sm text-foreground">
          {puzzle.code}
        </pre>
      )}
      {puzzle.interactive === "noughts-and-crosses" && <NoughtsBoard />}
      <p className="mt-4 text-lg font-semibold text-foreground">{puzzle.question}</p>
    </>
  );
}

function Credit({ puzzle }: { puzzle: Puzzle }) {
  if (!puzzle.credit) return null;
  return (
    <p className="mt-1 font-mono text-xs">
      <a
        href={puzzle.credit.href}
        target="_blank"
        rel="noreferrer"
        className="text-primary underline underline-offset-4"
      >
        {puzzle.credit.text}
      </a>
    </p>
  );
}

function SendApproach({ puzzle }: { puzzle: Puzzle }) {
  const href = `mailto:${CAMP.contactEmail}?subject=${encodeURIComponent(
    `Puzzle of the week #${puzzle.number}: ${puzzle.title}`,
  )}&body=${encodeURIComponent("Hi! Here's my approach:\n\n\nName:\nGrade:\n")}`;
  return (
    <p className="mt-5">
      <a
        href={href}
        className="inline-block rounded bg-primary px-5 py-2 font-medium text-primary-foreground hover:opacity-90"
      >
        Email us your strategy
      </a>
      <span className="ml-3 font-mono text-xs">We read every one.</span>
    </p>
  );
}

function AnswerCheck({ puzzle }: { puzzle: Puzzle }) {
  if (puzzle.answer === undefined) return <SendApproach puzzle={puzzle} />;
  return <NumericAnswer puzzle={puzzle} />;
}

function NumericAnswer({ puzzle }: { puzzle: Puzzle }) {
  const [value, setValue] = useState("");
  const [result, setResult] = useState<"right" | "wrong" | null>(null);
  return (
    <form
      className="mt-5 flex flex-wrap items-center gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        if (value.trim()) setResult(isCorrectAnswer(puzzle, value) ? "right" : "wrong");
      }}
    >
      <label className="sr-only" htmlFor={`answer-${puzzle.number}`}>
        Your answer
      </label>
      <input
        id={`answer-${puzzle.number}`}
        inputMode="numeric"
        placeholder="your answer"
        value={value}
        onChange={(event) => {
          setValue(event.target.value);
          setResult(null);
        }}
        className="w-40 rounded border border-border bg-background px-3 py-2 font-mono"
      />
      <button
        type="submit"
        className="rounded bg-primary px-5 py-2 font-medium text-primary-foreground hover:opacity-90"
      >
        Check
      </button>
      {result === "right" && (
        <span className="font-mono text-sm font-semibold text-primary">
          Correct! Can you explain why? The full solution goes up next week.
        </span>
      )}
      {result === "wrong" && (
        <span className="font-mono text-sm">Not quite. Try the hint, or have another go.</span>
      )}
    </form>
  );
}

function Puzzles() {
  const current = currentPuzzle();
  const past = pastPuzzles();
  const next = nextPuzzleOpens();
  return (
    <SiteShell>
      <section className="mx-auto max-w-3xl px-6 py-10 motion-safe:animate-fade-in">
        <p className="font-mono text-xs uppercase tracking-wider text-primary">
          puzzle of the week
        </p>
        <h1 className="mt-3 text-5xl font-bold">One puzzle a week.</h1>
        <p className="mt-4 text-lg">
          A contest-style problem you can work on with pen and paper (or code). The answer and full
          solution go up when the next puzzle does, so come back next week. Some are Anusha's own
          problems, first written for olympiad papers; you can find more on{" "}
          <a
            href="https://anusha.garden/blog/Original-Problems"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-primary underline underline-offset-4"
          >
            her blog
          </a>
          .
        </p>

        {current ? (
          <article className="mt-8 rounded-xl border-2 border-primary bg-card p-6 offset-shadow md:p-8">
            <p className="font-mono text-xs uppercase tracking-wider text-primary">
              #{current.number} · {current.topic} · posted {dateFmt.format(current.opens)}
            </p>
            <h2 className="mt-2 text-3xl font-bold">{current.title}</h2>
            <Credit puzzle={current} />
            <Statement puzzle={current} />
            <AnswerCheck puzzle={current} />
            <details className="mt-5">
              <summary className="cursor-pointer font-mono text-sm text-primary">
                need a hint?
              </summary>
              <p className="mt-2">{current.hint}</p>
            </details>
            <p className="mt-6 border-t border-border pt-4 font-mono text-xs">
              {next
                ? `Answer and solution revealed ${dateFmt.format(next)}, with a new puzzle.`
                : "Answer and solution revealed with the next puzzle."}
            </p>
          </article>
        ) : (
          <p className="mt-8 rounded-lg border border-border bg-card p-6">
            The first puzzle goes up soon. Check back shortly!
          </p>
        )}

        <div className="mt-10 rounded-lg bg-primary p-6 text-primary-foreground md:p-8">
          <p className="text-xl font-semibold">Like this kind of thinking?</p>
          <p className="mt-2">
            That's what we teach for 14 days in the winter camp: how to go from a problem to an idea
            to a fast solution.
          </p>
          <div className="mt-4 flex flex-wrap gap-4">
            <Link
              to="/register"
              className="rounded bg-background px-5 py-2 font-medium text-primary"
            >
              Register
            </Link>
            <Link to="/syllabus" className="py-2 font-mono text-sm underline underline-offset-4">
              see the syllabus →
            </Link>
          </div>
        </div>

        {past.length > 0 && (
          <>
            <h2 className="mt-14 text-3xl font-bold">Past puzzles and solutions</h2>
            <div className="mt-4 divide-y divide-border border-y border-border">
              {past.map((puzzle) => (
                <details key={puzzle.number} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium text-foreground">
                    <span>
                      #{puzzle.number} · {puzzle.title}{" "}
                      <span className="font-mono text-xs text-primary">{puzzle.topic}</span>
                    </span>
                    <span className="font-mono text-primary transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <Credit puzzle={puzzle} />
                  <Statement puzzle={puzzle} />
                  {puzzle.answer !== undefined && (
                    <p className="mt-4 font-mono text-sm font-semibold text-primary">
                      Answer: {puzzle.answer.toLocaleString("en-US")}
                    </p>
                  )}
                  {puzzle.solution.map((paragraph) => (
                    <p key={paragraph} className="mt-2">
                      {paragraph}
                    </p>
                  ))}
                  {puzzle.solutionLink && (
                    <a
                      href={puzzle.solutionLink.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-block font-mono text-sm text-primary underline underline-offset-4"
                    >
                      {puzzle.solutionLink.text} →
                    </a>
                  )}
                </details>
              ))}
            </div>
          </>
        )}
      </section>
    </SiteShell>
  );
}
