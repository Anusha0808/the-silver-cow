import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Cow } from "@/components/Cow";
import { CAMP } from "@/lib/camp";

const nav = [
  { to: "/about", label: "who are we" },
  { to: "/syllabus", label: "syllabus" },
  { to: "/blog", label: "blog" },
  { to: "/register", label: "register" },
] as const;

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen paper-grid">
      <div className="sticky top-0 z-20 bg-ink py-2 text-center font-mono text-xs text-ink-foreground">
        USACO Silver winter camp · {CAMP.startLabel} · {CAMP.days} days · ${CAMP.price} ·{" "}
        <Link to="/register" className="text-blush underline underline-offset-4">register</Link>
      </div>
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-6 font-mono text-sm">
        <Link to="/" className="flex items-center gap-2 font-semibold"><Cow className="h-7 w-9 text-primary" />the_silver_cow</Link>
        <nav className="flex gap-4">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="underline-offset-4 hover:underline" activeProps={{ className: "text-primary underline" }}>{n.label}</Link>
          ))}
        </nav>
      </header>
      {children}
      <footer className="border-t border-border bg-background py-8 text-center font-mono text-xs text-muted-foreground">
        <Cow className="mx-auto mb-3 h-8 w-10 text-primary" />
        The Silver Cow — USACO Silver winter camp, Bronze to Silver · <Link to="/blog" className="underline">blog</Link> · USACO is a trademark of its owners; this camp is independent.
      </footer>
    </main>
  );
}
