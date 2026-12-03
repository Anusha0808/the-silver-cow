import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Cow } from "@/components/Cow";
import { CAMP, FREE_LECTURE_MAILTO, isEarlyBird, isTrialOpen, priceOn, TRIAL_CLASS } from "@/lib/camp";

const nav = [
  { to: "/about", label: "who are we" },
  { to: "/syllabus", label: "syllabus" },
  { to: "/puzzles", label: "puzzle of the week" },
  { to: "/parents", label: "parents" },
  { to: "/blog", label: "blog" },
] as const;

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen pb-20 paper-grid md:pb-0">
      <div className="sticky top-0 z-20 bg-primary px-4 py-2 text-center font-mono text-xs text-primary-foreground">
        Competitive programming winter camp · {CAMP.dates} · {CAMP.days} days · {isEarlyBird() ? `$${CAMP.earlyBirdPrice} early bird till ${CAMP.earlyBirdDeadline}` : `$${CAMP.price}`} ·{" "}
        <Link to="/register" className="font-semibold underline underline-offset-4">register</Link> ·{" "}
        {isTrialOpen() ? (
          <Link to="/register" search={{ trial: 1 }} className="font-semibold underline underline-offset-4">free live class {TRIAL_CLASS.shortDate}</Link>
        ) : (
          <a href={FREE_LECTURE_MAILTO} className="font-semibold underline underline-offset-4">free recorded lecture</a>
        )}
      </div>
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-6 font-mono text-sm">
        <Link to="/" className="flex items-center gap-2 font-semibold text-foreground"><Cow className="h-7 w-9 text-primary" />the_silver_cow</Link>
        <nav className="flex flex-wrap items-center gap-x-3 gap-y-2 sm:gap-x-4">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="underline-offset-4 hover:underline" activeProps={{ className: "text-primary underline" }}>{n.label}</Link>
          ))}
          <Link to="/register" className="rounded bg-primary px-3 py-1.5 font-medium text-primary-foreground hover:opacity-90">register</Link>
        </nav>
      </header>
      {children}
      <footer className="mt-10 border-t border-border bg-background px-6 py-8 text-center font-mono text-xs text-muted-foreground">
        <Cow className="mx-auto mb-3 h-8 w-10 text-primary" />
        <nav className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-foreground">
          {nav.map((n) => <Link key={n.to} to={n.to} className="underline-offset-4 hover:underline">{n.label}</Link>)}
          <Link to="/register" className="underline-offset-4 hover:underline">register</Link>
        </nav>
        <p className="mt-4">The Silver Cow · competitive programming foundations winter camp · {CAMP.dates}</p>
        <p className="mt-1">USACO and Codeforces are trademarks of their owners; this camp is independent.</p>
      </footer>
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-primary bg-background p-3 md:hidden">
        <Link to="/register" className="block rounded bg-primary px-4 py-3 text-center font-medium text-primary-foreground">
          Register — ${priceOn()}{isEarlyBird() && ` until ${CAMP.earlyBirdDeadline}`}
        </Link>
      </div>
    </main>
  );
}
