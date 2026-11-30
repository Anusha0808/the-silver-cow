import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { posts, SHARE_IMAGE_URL, SITE_URL } from "@/lib/camp";

const description = "Olympiad notes and problem-solving write-ups from Anusha Gupta and The Silver Cow mentors.";

export const Route = createFileRoute("/blog")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Blog & Problem Notes — The Silver Cow" },
      { name: "description", content: description },
      { property: "og:title", content: "Blog & Problem Notes — The Silver Cow" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/blog` },
      { property: "og:image", content: SHARE_IMAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: SHARE_IMAGE_URL },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/blog` }],
  }),
  component: Blog,
});

function Blog() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-4xl px-6 py-10 motion-safe:animate-fade-in">
        <p className="font-mono text-xs uppercase tracking-wider text-primary">blog · problem notes</p>
        <h1 className="mt-3 text-5xl font-bold">Notes from the mentors</h1>
        <p className="mt-4">Write-ups on how we think about problems. More coming.</p>
        <div className="mt-8 space-y-4">
          {posts.map((p) => (
            <a key={p.href} href={p.href} target="_blank" rel="noreferrer" className="group block rounded-lg border border-border bg-card p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-primary">{p.tag}</p>
              <h2 className="mt-2 text-2xl font-semibold group-hover:underline">{p.title} ↗</h2>
            </a>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
