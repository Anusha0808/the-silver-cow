import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { CAMP, FREE_LECTURE_MAILTO, isTrialOpen, TRIAL_CLASS } from "@/lib/camp";

type Option = { label: string; ok: boolean };
type Question = { q: string; code?: { py: string; cpp: string }; options: Option[] };

const questions: Question[] = [
  {
    q: "Can you write a short program in Python or C++ on your own, with loops, if-statements and lists or arrays?",
    options: [
      { label: "Yes, comfortably", ok: true },
      { label: "Mostly, with a bit of searching", ok: true },
      { label: "Not yet", ok: false },
    ],
  },
  {
    q: "What does this print?",
    code: {
      py: "total = 0\nfor i in range(1, 5):\n    total += i * i\nprint(total)",
      cpp: "int total = 0;\nfor (int i = 1; i < 5; i++)\n    total += i * i;\ncout << total;",
    },
    options: [
      { label: "16", ok: false },
      { label: "30", ok: true },
      { label: "55", ok: false },
      { label: "I'm not sure", ok: false },
    ],
  },
  {
    q: `Can you join live classes for 4 hours a day, ${CAMP.dates}?`,
    options: [
      { label: "Yes, most days", ok: true },
      { label: "Some days, I'd catch up on recordings", ok: true },
      { label: "No, not over the break", ok: false },
    ],
  },
];

/** Bronze-ready only if every answer is a "ready" one. */
function quizVerdict(answers: boolean[]): "ready" | "start-free" {
  return answers.length === questions.length && answers.every(Boolean) ? "ready" : "start-free";
}

export function CampQuiz() {
  const [answers, setAnswers] = useState<boolean[]>([]);
  const step = answers.length;
  const done = step === questions.length;
  const question = questions[step];

  return (
    <section
      id="quiz"
      className="mx-auto max-w-3xl scroll-mt-16 px-6 py-14 motion-safe:animate-fade-in"
    >
      <p className="font-mono text-xs uppercase tracking-wider text-primary">
        3 questions · 1 minute
      </p>
      <h2 className="mt-3 text-4xl font-bold">Is this camp for me?</h2>
      <div className="mt-6 rounded-xl border-2 border-primary bg-card p-6 offset-shadow md:p-8">
        {!done && question ? (
          <div key={step}>
            <p className="font-mono text-xs text-primary">
              question {step + 1} of {questions.length}
            </p>
            <h3 className="mt-2 text-xl font-semibold">{question.q}</h3>
            {question.code && (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {(
                  [
                    ["Python", question.code.py],
                    ["C++", question.code.cpp],
                  ] as const
                ).map(([lang, code]) => (
                  <div key={lang}>
                    <p className="font-mono text-[10px] uppercase tracking-wider">{lang}</p>
                    <pre className="mt-1 overflow-x-auto rounded bg-secondary p-3 font-mono text-sm text-foreground">
                      {code}
                    </pre>
                  </div>
                ))}
              </div>
            )}
            <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              {question.options.map((option) => (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => setAnswers((current) => [...current, option.ok])}
                  className="rounded border border-primary px-4 py-2 text-left font-medium text-foreground transition hover:bg-primary hover:text-primary-foreground"
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        ) : quizVerdict(answers) === "ready" ? (
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-primary">your result</p>
            <h3 className="mt-2 text-3xl font-bold">You're Bronze-ready. Join us!</h3>
            <p className="mt-3">
              You can already write code, so the camp will teach you the next part: how to turn a
              problem into an idea, then into a solution that's fast enough.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <Link
                to="/register"
                className="rounded bg-primary px-6 py-3 font-medium text-primary-foreground hover:opacity-90"
              >
                Reserve a seat
              </Link>
              {isTrialOpen() && (
                <Link
                  to="/register"
                  search={{ trial: 1 }}
                  className="font-mono text-sm text-primary hover:underline"
                >
                  or try the free class on {TRIAL_CLASS.shortDate} first →
                </Link>
              )}
            </div>
          </div>
        ) : (
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-primary">your result</p>
            <h3 className="mt-2 text-3xl font-bold">
              Start with the free {isTrialOpen() ? "class" : "lecture"}.
            </h3>
            <p className="mt-3">
              {answers[1] === false ? "No worries: the answer is 30 (1 + 4 + 9 + 16). " : ""}
              The camp moves fast and assumes you're comfortable with basic {CAMP.prerequisite} and
              can make the live classes. A free {isTrialOpen() ? "live class" : "recorded lecture"}{" "}
              is the best way to see if it's right for you before you commit.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              {isTrialOpen() ? (
                <Link
                  to="/register"
                  search={{ trial: 1 }}
                  className="rounded bg-primary px-6 py-3 font-medium text-primary-foreground hover:opacity-90"
                >
                  Join the free class on {TRIAL_CLASS.shortDate}
                </Link>
              ) : (
                <a
                  href={FREE_LECTURE_MAILTO}
                  className="rounded bg-primary px-6 py-3 font-medium text-primary-foreground hover:opacity-90"
                >
                  Get the free recorded lecture
                </a>
              )}
            </div>
          </div>
        )}
        {step > 0 && (
          <button
            type="button"
            onClick={() => setAnswers([])}
            className="mt-6 font-mono text-xs text-muted-foreground hover:underline"
          >
            ↺ start over
          </button>
        )}
      </div>
    </section>
  );
}
