import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

const nav = [
  { to: "/about", label: "who are we" },
  { to: "/syllabus", label: "syllabus" },
  { to: "/blog", label: "blog" },
  { to: "/register", label: "register" },
] as const;

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen paper-grid">
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-6 font-mono text-sm">
        <Link to="/" className="font-semibold">the_silver_cow<span className="text-accent">🐄</span></Link>
        <nav className="flex gap-4">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="underline-offset-4 hover:underline" activeProps={{ className: "text-primary underline" }}>{n.label}</Link>
          ))}
        </nav>
      </header>
      {children}
      <footer className="border-t border-border bg-background py-8 text-center font-mono text-xs text-muted-foreground">
        The Silver Cow · USACO is a trademark of its owners; this camp is independent.
      </footer>
    </main>
  );
}
