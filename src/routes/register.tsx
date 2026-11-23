import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteShell } from "@/components/SiteShell";
import { CAMP } from "@/lib/camp";

export const Route = createFileRoute("/register")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Register — The Silver Cow" },
      { name: "description", content: "Reserve a seat at The Silver Cow USACO Silver camp: 7 days from Dec 26, $200." },
      { property: "og:title", content: "Register — The Silver Cow" },
      { property: "og:description", content: "Reserve a seat at The Silver Cow USACO Silver camp: 7 days from Dec 26, $200." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Register,
});

function Register() {
  const [f, setF] = useState({ name: "", email: "", grade: "", division: "Bronze" });
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  const body = encodeURIComponent(`Name: ${f.name}\nEmail: ${f.email}\nGrade: ${f.grade}\nCurrent USACO division: ${f.division}`);
  const href = `mailto:${CAMP.emails.join(",")}?subject=The%20Silver%20Cow%20registration&body=${body}`;
  const input = "mt-1 w-full rounded border border-input bg-background px-3 py-2";
  return (
    <SiteShell>
      <section className="mx-auto grid max-w-5xl gap-6 px-6 py-10 md:grid-cols-2">
        <div className="rounded-lg bg-ink p-8 text-ink-foreground">
          <p className="font-mono text-xs uppercase tracking-wider text-blush">enrollment</p>
          <p className="mt-3 font-display text-6xl font-bold">${CAMP.price}</p>
          <ul className="mt-6 space-y-2 text-sm">
            <li>▸ {CAMP.days} days, from {CAMP.startLabel}</li>
            <li>▸ {CAMP.teachingHours} hours of live teaching</li>
            <li>▸ Problem solving in teams</li>
            <li>▸ Mock contest + review</li>
          </ul>
        </div>
        <form className="rounded-lg border border-border bg-card p-8" onSubmit={(e) => { e.preventDefault(); window.location.href = href; }}>
          <h1 className="text-3xl font-bold">Reserve a seat</h1>
          <label className="mt-5 block text-sm">Student name<input required className={input} value={f.name} onChange={set("name")} /></label>
          <label className="mt-3 block text-sm">Email<input required type="email" className={input} value={f.email} onChange={set("email")} /></label>
          <label className="mt-3 block text-sm">Grade<input className={input} value={f.grade} onChange={set("grade")} /></label>
          <label className="mt-3 block text-sm">Current USACO division
            <select className={input} value={f.division} onChange={set("division")}>
              {["Not yet competed", "Bronze", "Silver"].map((d) => <option key={d}>{d}</option>)}
            </select>
          </label>
          <button className="mt-6 w-full rounded bg-accent px-4 py-3 font-medium text-accent-foreground hover:opacity-90">Send registration</button>
          <p className="mt-3 font-mono text-xs text-muted-foreground">Opens your email app with the details filled in.</p>
        </form>
      </section>
    </SiteShell>
  );
}
