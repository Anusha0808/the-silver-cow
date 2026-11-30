import { createFileRoute } from "@tanstack/react-router";
import { MentorCard } from "@/components/MentorCard";
import { SiteShell } from "@/components/SiteShell";
import { mentors, SHARE_IMAGE_URL, SITE_URL } from "@/lib/camp";

const description = "Meet Srivaths P (INOI 2023 Silver, top 15 in India, 2× IOITC) and Anusha Gupta (EGOI 2023 Bronze, INOI 2023 Bronze), the medalists teaching The Silver Cow.";

export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Who are we? — The Silver Cow" },
      { name: "description", content: description },
      { property: "og:title", content: "Who are we? — The Silver Cow" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/about` },
      { property: "og:image", content: SHARE_IMAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: SHARE_IMAGE_URL },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/about` }],
  }),
  component: About,
});

function About() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-5xl px-6 py-10 motion-safe:animate-fade-in">
        <p className="font-mono text-xs uppercase tracking-wider text-primary">who are we?</p>
        <h1 className="mt-3 text-5xl font-bold">Two olympiad medalists, two weeks.</h1>
        <p className="mt-5 max-w-2xl text-lg">We've both sat the contests, made the camps, and taught the topics. The Silver Cow is the camp we wish we'd had.</p>
        <div className="mt-10 grid items-start gap-8 md:grid-cols-2">
          {mentors.map((mentor) => <MentorCard key={mentor.name} mentor={mentor} detailed />)}
        </div>
      </section>
    </SiteShell>
  );
}
