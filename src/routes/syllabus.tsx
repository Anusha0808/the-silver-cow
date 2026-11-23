import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteShell } from "@/components/SiteShell";
import { TopicGraph } from "@/components/TopicGraph";
import { CAMP, schedule } from "@/lib/camp";

export const Route = createFileRoute("/syllabus")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Syllabus — The Silver Cow" },
      { name: "description", content: "Day-by-day USACO Silver syllabus: 7 days, 28 hours of teaching, prefix sums to graphs, then team problem solving." },
      { property: "og:title", content: "Syllabus — The Silver Cow" },
      { property: "og:description", content: "Day-by-day USACO Silver syllabus: 7 days, 28 hours of teaching, prefix sums to graphs, then team problem solving." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Syllabus,
});

function Syllabus() {
  const [open, setOpen] = useState(1);
  return (
    <SiteShell>
      <section className="mx-auto max-w-6xl px-6 py-10">
        <p className="font-mono text-xs uppercase tracking-wider text-primary">syllabus · {CAMP.days} days · {CAMP.teachingHours}h teaching</p>
        <h1 className="mt-3 text-5xl font-bold">What you'll learn</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">About 4 hours of live teaching a day, followed by problem solving in teams.</p>
        <div className="mt-8"><TopicGraph /></div>
        <div className="mt-10 grid gap-3 md:grid-cols-7">
          {schedule.map((d) => (
            <button key={d.day} onClick={() => setOpen(d.day)} className={`rounded-lg border p-3 text-left font-mono text-xs transition ${open === d.day ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:bg-muted"}`}>
              day {d.day}
            </button>
          ))}
        </div>
        {schedule.filter((d) => d.day === open).map((d) => (
          <div key={d.day} className="mt-4 rounded-lg border border-border bg-card p-6">
            <h2 className="text-3xl font-semibold">Day {d.day}: {d.title}</h2>
            <ul className="mt-4 space-y-2">
              {d.items.map((it) => <li key={it} className="flex gap-3"><span className="text-accent">▸</span>{it}</li>)}
            </ul>
          </div>
        ))}
      </section>
    </SiteShell>
  );
}
