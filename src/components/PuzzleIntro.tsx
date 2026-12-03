import { Link } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { isTrialOpen, TRIAL_CLASS } from "@/lib/camp";
import { cellColor, colorCounts, isRemoved, SIZE } from "@/lib/chessboard";

const SEEN_KEY = "silvercow-puzzle-seen";
// Window event that reopens the intro (the "try the puzzle" link on the home page).
export const OPEN_PUZZLE_EVENT = "silvercow:open-puzzle";

type Stage = "hidden" | "page" | "torn" | "puzzle";

function hasSeen(): boolean {
  try {
    return window.localStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    window.localStorage.setItem(SEEN_KEY, "1");
  } catch {
    // Private mode or blocked storage: the intro may show again, which is fine.
  }
}

// The jagged tear line, as x-percentages from top to bottom. Each half clips to one side of it.
const TEAR = [52, 47, 55, 49, 53, 46, 54, 48, 52, 45, 53, 50, 47, 54, 49, 52];
const tearPoints = TEAR.map((x, i) => `${x}% ${(i / (TEAR.length - 1)) * 100}%`);
const LEFT_CLIP = `polygon(0 0, ${tearPoints.join(", ")}, 0 100%)`;
const RIGHT_CLIP = `polygon(${tearPoints.join(", ")}, 100% 100%, 100% 0)`;

/**
 * Home page intro: a page flies in, the visitor tears it (drag across it or tap),
 * and underneath is the mutilated chessboard puzzle. Shown once per browser, always
 * skippable, and closable with Escape. Rendered only after hydration, so the page
 * underneath (and search engines) never wait for it.
 */
export function PuzzleIntro() {
  const [stage, setStage] = useState<Stage>("hidden");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("puzzle") === "1" || !hasSeen()) setStage("page");
    const open = () => setStage("page");
    window.addEventListener(OPEN_PUZZLE_EVENT, open);
    return () => window.removeEventListener(OPEN_PUZZLE_EVENT, open);
  }, []);

  const close = useCallback(() => {
    markSeen();
    setStage("hidden");
  }, []);

  const tear = useCallback(() => {
    markSeen();
    setStage((current) => (current === "page" ? "torn" : current));
  }, []);

  useEffect(() => {
    if (stage === "hidden") return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [stage, close]);

  useEffect(() => {
    if (stage !== "torn") return;
    const timer = window.setTimeout(() => setStage("puzzle"), 750);
    return () => window.clearTimeout(timer);
  }, [stage]);

  if (stage === "hidden") return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="A puzzle before you start"
      className="fixed inset-0 z-50 overflow-y-auto bg-foreground/60 backdrop-blur-sm"
    >
      <button
        type="button"
        onClick={close}
        className="fixed right-3 top-3 z-[60] rounded-full bg-background px-4 py-2 font-mono text-xs font-semibold text-foreground shadow hover:bg-secondary"
      >
        skip to the camp ✕
      </button>
      <div className="flex min-h-full items-center justify-center px-4 py-16">
        <div className="relative w-full max-w-md">
          {stage === "page" && <div className="h-[30rem]" aria-hidden />}
          {stage !== "page" && <Puzzle onClose={close} entering={stage === "torn"} />}
          {stage !== "puzzle" && <TearablePage torn={stage === "torn"} onTear={tear} />}
        </div>
      </div>
    </div>
  );
}

function TearablePage({ torn, onTear }: { torn: boolean; onTear: () => void }) {
  const start = useRef<{ x: number; y: number } | null>(null);
  const [pull, setPull] = useState(0);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    start.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!start.current) return;
    const distance = Math.hypot(event.clientX - start.current.x, event.clientY - start.current.y);
    setPull(Math.min(distance / 70, 1));
    if (distance > 70) {
      start.current = null;
      onTear();
    }
  };
  const onPointerUp = () => {
    // A plain tap tears too: no one should get stuck on the intro.
    if (start.current) onTear();
    start.current = null;
  };

  const half = (side: "left" | "right") => {
    const dir = side === "left" ? -1 : 1;
    const transform = torn
      ? `translate(${dir * 75}%, 40%) rotate(${dir * 24}deg)`
      : `translateX(${dir * pull * 6}px) rotate(${dir * pull * 2}deg)`;
    return (
      <div
        aria-hidden={side === "right"}
        className="absolute inset-0 transition-[transform,opacity] ease-in"
        style={{
          clipPath: side === "left" ? LEFT_CLIP : RIGHT_CLIP,
          transform,
          opacity: torn ? 0 : 1,
          transitionDuration: torn ? "700ms" : "80ms",
          transformOrigin: side === "left" ? "0% 100%" : "100% 100%",
        }}
      >
        <PageFace />
      </div>
    );
  };

  return (
    <div
      className={`absolute inset-x-0 top-0 z-10 h-[30rem] cursor-grab touch-none select-none active:cursor-grabbing ${torn ? "pointer-events-none" : ""}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={() => (start.current = null)}
    >
      <div className="h-full motion-safe:animate-[page-fly-in_0.9s_cubic-bezier(0.2,0.9,0.3,1.15)_both]">
        <div className="relative h-full">
          {half("left")}
          {half("right")}
        </div>
      </div>
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onTear();
        }}
        onPointerDown={(event) => event.stopPropagation()}
        onPointerUp={(event) => event.stopPropagation()}
        className={`sr-only focus:not-sr-only focus:absolute focus:bottom-4 focus:left-1/2 focus:-translate-x-1/2 focus:rounded focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground ${torn ? "hidden" : ""}`}
      >
        Tear the page open
      </button>
    </div>
  );
}

function PageFace() {
  return (
    <div className="flex h-full flex-col justify-between rounded-sm border border-border bg-card p-8 text-foreground shadow-2xl paper-grid">
      <div>
        <p className="font-mono text-xs uppercase tracking-wider text-primary">the silver cow · page 1</p>
        <p className="mt-6 text-4xl font-bold leading-tight tracking-tight">Before you scroll:<br />a 30-second puzzle.</p>
        <p className="mt-4 text-lg text-muted-foreground">The kind we solve every day at camp. It's hiding under this page.</p>
      </div>
      <div className="text-center">
        <div className="mx-auto mb-3 h-24 border-l-2 border-dashed border-primary/60" aria-hidden />
        <p className="font-mono text-sm font-semibold text-primary motion-safe:animate-pulse">✂ drag across or tap to tear it open</p>
      </div>
    </div>
  );
}

const HINTS = [
  "Hint 1: look at the colours of the two corners that were cut off.",
  "Hint 2: wherever you put a domino, it always covers one dark square and one light square.",
  "Hint 3: count them. How many dark squares are left? How many light?",
];
const MAX_TRIES = 3;

function Puzzle({ onClose, entering }: { onClose: () => void; entering: boolean }) {
  const [wrong, setWrong] = useState(0);
  const [flash, setFlash] = useState(0);
  const [answer, setAnswer] = useState<"none" | "right" | "shown">("none");

  const sayYes = () => {
    setWrong((w) => w + 1);
    setFlash((f) => f + 1);
  };

  return (
    <div
      className={`rounded-lg border-2 border-primary bg-card p-5 text-foreground shadow-2xl sm:p-7 ${entering ? "motion-safe:animate-[puzzle-rise_0.7s_ease-out_both]" : ""}`}
    >
      <p className="font-mono text-xs uppercase tracking-wider text-primary">puzzle · the broken chessboard</p>
      <h2 className="mt-2 text-2xl font-bold leading-tight">
        Cut two opposite corners off a chessboard. Can 2×1 dominoes cover every square that's left?
      </h2>

      {answer === "none" ? (
        <>
          <StaticBoard />
          <p className="mt-3 text-center text-sm text-muted-foreground">62 squares left · each domino covers 2</p>

          {wrong > 0 && (
            <div key={flash} className="mt-4 flex items-start gap-3 rounded-lg border-2 border-destructive bg-destructive/10 p-3 motion-safe:animate-[shake_0.45s_ease-in-out]" role="alert">
              <span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-destructive motion-safe:animate-[sos_0.5s_ease-in-out_4]" aria-hidden />
              <div>
                <p className="font-mono text-sm font-bold uppercase tracking-wider text-destructive">SOS · wrong! Think harder :)</p>
                <p className="mt-1 text-sm">{HINTS[Math.min(wrong, HINTS.length) - 1]}</p>
              </div>
            </div>
          )}

          <div className="mt-4 grid grid-cols-2 gap-3">
            <button type="button" onClick={sayYes} className="rounded bg-primary py-3 text-lg font-bold text-primary-foreground hover:opacity-90">
              Yes
            </button>
            <button type="button" onClick={() => setAnswer("right")} className="rounded border-2 border-primary py-3 text-lg font-bold text-primary hover:bg-secondary">
              No
            </button>
          </div>
          {wrong >= MAX_TRIES && (
            <button type="button" onClick={() => setAnswer("shown")} className="mt-3 w-full rounded bg-foreground py-2 font-mono text-sm text-background hover:opacity-90">
              3 tries used · show me the proof
            </button>
          )}
        </>
      ) : (
        <>
          <p className={`mt-3 text-lg font-bold ${answer === "right" ? "text-primary" : "text-foreground"}`}>
            {answer === "right" ? "Correct! It can't be done. Here's why:" : "The answer is no. Here's why:"}
          </p>
          <VisualProof />
        </>
      )}

      <div className="mt-5 flex flex-col gap-2 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
        {isTrialOpen() ? (
          <Link to="/register" search={{ trial: 1 }} onClick={onClose} className="rounded bg-primary px-5 py-3 text-center font-semibold text-primary-foreground hover:opacity-90">
            Free live class, {TRIAL_CLASS.shortDate} · Register now
          </Link>
        ) : (
          <Link to="/register" onClick={onClose} className="rounded bg-primary px-5 py-3 text-center font-semibold text-primary-foreground hover:opacity-90">
            Register for the camp
          </Link>
        )}
        <button type="button" onClick={onClose} className="py-2 font-mono text-sm text-primary hover:underline">
          see the camp →
        </button>
      </div>
    </div>
  );
}

const CELLS = Array.from({ length: SIZE * SIZE }, (_, cell) => cell);

function StaticBoard() {
  return (
    <div className="mx-auto mt-4 grid w-full max-w-[16rem] grid-cols-8" aria-label="Chessboard with two opposite corners removed" role="img">
      {CELLS.map((cell) => (
        <div
          key={cell}
          className={`aspect-square ${isRemoved(cell) ? "border border-dashed border-destructive/60" : `border border-foreground/40 ${cellColor(cell) === "dark" ? "bg-primary/70" : "bg-card"}`}`}
        />
      ))}
    </div>
  );
}

// Proof steps, shown one after another.
const PROOF_STEPS = [
  "Both cut corners are the same colour (light).",
  "A domino always covers one dark and one light square, wherever it goes.",
  "So 31 dominoes would cover 31 dark and 31 light squares.",
  "But only 30 light squares are left, and 32 dark. Impossible!",
];
const STEP_MS = 2200;

function useCountUp(target: number, active: boolean) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return setValue(0);
    let n = 0;
    const timer = window.setInterval(() => {
      n += 1;
      setValue(n);
      if (n >= target) window.clearInterval(timer);
    }, 45);
    return () => window.clearInterval(timer);
  }, [target, active]);
  return value;
}

/** Animated proof: highlight the cut corners, slide dominoes on, then count the colours. */
function VisualProof() {
  const [step, setStep] = useState(0);
  const [run, setRun] = useState(0);
  const counts = colorCounts();

  useEffect(() => {
    setStep(0);
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return setStep(PROOF_STEPS.length - 1);
    const timers = PROOF_STEPS.slice(1).map((_, i) => window.setTimeout(() => setStep(i + 1), STEP_MS * (i + 1)));
    return () => timers.forEach(window.clearTimeout);
  }, [run]);

  const dark = useCountUp(counts.dark, step >= 3);
  const light = useCountUp(counts.light, step >= 3);
  // Demo dominoes: each sits across one dark and one light square.
  const demo = [
    { cell: 9, horizontal: true },
    { cell: 27, horizontal: false },
    { cell: 44, horizontal: true },
  ];

  return (
    <div className="mt-3">
      <div className="relative mx-auto w-full max-w-[16rem]">
        <div className="grid grid-cols-8" role="img" aria-label="Animated proof on the chessboard">
          {CELLS.map((cell) => {
            const removed = isRemoved(cell);
            const isDark = cellColor(cell) === "dark";
            let cls = `border border-foreground/40 ${isDark ? "bg-primary/70" : "bg-card"}`;
            if (removed) cls = step === 0 ? "bg-card ring-4 ring-inset ring-destructive motion-safe:animate-[sos_0.6s_ease-in-out_3]" : "border border-dashed border-destructive/60";
            if (!removed && step === 3) cls = isDark ? "border border-foreground/40 bg-primary scale-90 rounded-sm" : "border border-foreground/40 bg-card";
            const delay = step === 3 ? `${(cell % 32) * 30}ms` : "0ms";
            return <div key={cell} className={`aspect-square transition-all duration-500 ${cls}`} style={{ transitionDelay: delay }} />;
          })}
        </div>
        {step >= 1 && step <= 2 && demo.map(({ cell, horizontal }, i) => {
          const row = Math.floor(cell / SIZE);
          const col = cell % SIZE;
          const unit = 100 / SIZE;
          return (
            <div
              key={cell}
              className="absolute rounded-md border-[3px] border-bronze shadow-lg motion-safe:animate-[domino-drop_0.6s_ease-out_both]"
              style={{
                left: `calc(${col * unit}% + 3px)`,
                top: `calc(${row * unit}% + 3px)`,
                width: `calc(${(horizontal ? 2 : 1) * unit}% - 4px)`,
                height: `calc(${(horizontal ? 1 : 2) * unit}% - 4px)`,
                animationDelay: `${i * 350}ms`,
                // Paint the domino with the two colours it sits on: always one dark, one light.
                background: `linear-gradient(${horizontal ? "90deg" : "180deg"}, ${cellColor(cell) === "dark" ? "var(--primary) 50%, var(--card) 50%" : "var(--card) 50%, var(--primary) 50%"})`,
              }}
            />
          );
        })}
      </div>

      {step >= 3 && (
        <div className="mt-3 grid grid-cols-2 gap-3 text-center motion-safe:animate-fade-in">
          <div className="rounded bg-primary p-2 text-primary-foreground">
            <p className="text-3xl font-bold">{dark}</p>
            <p className="font-mono text-xs">dark squares</p>
          </div>
          <div className="rounded border-2 border-primary bg-card p-2 text-foreground">
            <p className="text-3xl font-bold">{light}</p>
            <p className="font-mono text-xs">light squares</p>
          </div>
        </div>
      )}

      <ol className="mt-3 space-y-1 text-sm">
        {PROOF_STEPS.map((text, i) => (
          <li
            key={text}
            className={`transition-all duration-500 ${i <= step ? "opacity-100" : "h-0 overflow-hidden opacity-0"} ${i === step ? "font-semibold text-foreground" : "text-muted-foreground"}`}
          >
            {i + 1}. {text}
          </li>
        ))}
      </ol>
      {step === PROOF_STEPS.length - 1 && (
        <p className="mt-2 rounded bg-secondary p-3 text-sm font-medium text-foreground motion-safe:animate-fade-in">
          No trial and error needed: one clever observation settles it. That's competitive programming.{" "}
          <button type="button" onClick={() => setRun((r) => r + 1)} className="font-mono text-xs text-primary underline underline-offset-4">replay</button>
        </p>
      )}
    </div>
  );
}
