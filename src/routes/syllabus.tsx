import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteShell } from "@/components/SiteShell";
import { TopicGraph } from "@/components/TopicGraph";
import { CAMP, SHARE_IMAGE_URL, SITE_URL, topicOutline } from "@/lib/camp";

const description = "Explore The Silver Cow's 14-day USACO Silver topics: time complexity, recursion, number theory, prefix sums, sorting, searching, greedy and bitwise, with team problem solving and a mock contest.";

export const Route = createFileRoute("/syllabus")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "USACO Silver Syllabus — The Silver Cow" },
      { name: "description", content: description },
      { property: "og:title", content: "USACO Silver Syllabus — The Silver Cow" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/syllabus` },
      { property: "og:image", content: SHARE_IMAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: SHARE_IMAGE_URL },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/syllabus` }],
  }),
  component: Syllabus,
});

function Syllabus() {
  const [open, setOpen] = useState(topicOutline[0]!.title);
  return (
    <SiteShell>
      <section className="mx-auto max-w-6xl px-6 py-10 motion-safe:animate-fade-in">
        <p className="font-mono text-xs uppercase tracking-wider text-primary">syllabus · {CAMP.days} days · live online</p>
        <h1 className="mt-3 text-5xl font-bold">What you'll learn</h1>
        <p className="mt-4 max-w-2xl">Live lectures, team problem solving, group debriefs and solo practice, plus a mock contest with review. The day-by-day order will be confirmed with the 14-day timetable.</p>
        <div className="mt-8"><TopicGraph /></div>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
          {topicOutline.map((topic) => (
            <button key={topic.title} onClick={() => setOpen(topic.title)} className={`rounded-lg border p-3 text-left font-mono text-xs transition ${open === topic.title ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:bg-secondary"}`}>
              {topic.title}
            </button>
          ))}
        </div>
        {topicOutline.filter((topic) => topic.title === open).map((topic) => (
          <div key={topic.title} className="mt-4 rounded-lg border border-border bg-card p-6">
            <h2 className="text-3xl font-semibold">{topic.title}</h2>
            <ul className="mt-4 space-y-2">
              {topic.items.map((item) => <li key={item} className="flex gap-3"><span className="text-primary">▸</span>{item}</li>)}
            </ul>
          </div>
        ))}
      </section>
    </SiteShell>
  );
}
