import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { mentors } from "@/lib/camp";

export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Who are we? — The Silver Cow" },
      { name: "description", content: "Meet Srivaths P (INOI 2023 Silver, 2× IOITC) and Anusha Gupta (EGOI 2023 Bronze), the medalists teaching The Silver Cow." },
      { property: "og:title", content: "Who are we? — The Silver Cow" },
      { property: "og:description", content: "Meet Srivaths P (INOI 2023 Silver, 2× IOITC) and Anusha Gupta (EGOI 2023 Bronze), the medalists teaching The Silver Cow." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-4xl px-6 py-10">
        <p className="font-mono text-xs uppercase tracking-wider text-primary">who are we?</p>
        <h1 className="mt-3 text-5xl font-bold">Two olympiad medalists, one week.</h1>
        <p className="mt-5 text-lg text-muted-foreground">We've both sat the contests, made the camps, and taught the topics. The Silver Cow is the camp we wish we'd had.</p>
        <div className="mt-10 space-y-6">
          {mentors.map((m) => (
            <a key={m.name} href={m.href} target="_blank" rel="noreferrer" className="group block rounded-lg border border-border bg-card p-8">
              <p className="font-mono text-xs uppercase tracking-wider text-accent">{m.role}</p>
              <h2 className="mt-2 text-4xl font-semibold group-hover:underline">{m.name} ↗</h2>
              {m.tagline ? <p className="mt-2 font-display text-lg italic leading-snug text-foreground">{m.tagline}</p> : null}
              <p className="mt-2 font-mono text-xs text-muted-foreground">{m.tag}</p>
              <p className="mt-4 leading-relaxed">{m.bio}</p>
            </a>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
