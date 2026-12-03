import { createFileRoute } from "@tanstack/react-router";
import { MentorCard } from "@/components/MentorCard";
import { SiteShell } from "@/components/SiteShell";
import { mentors, SHARE_IMAGE_URL, SITE_URL } from "@/lib/camp";

const description = "Meet Srivaths P (INOI 2023 Silver, top 15 in India) and Anusha Gupta (EGOI 2023 Bronze, INOI 2023 Bronze), both selected for the IOI Training Camp, the medalists teaching The Silver Cow.";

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
        <div className="mt-16 grid items-center gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <figure className="offset-shadow rounded-lg border border-primary bg-card p-3">
            <img
              src="/egoi-2023-medal.jpg"
              alt="Anusha Gupta holding the Indian flag and wearing her EGOI 2023 bronze medal"
              width="504"
              height="700"
              loading="lazy"
              className="w-full rounded object-cover"
            />
            <figcaption className="px-1 pt-3 font-mono text-xs uppercase tracking-wider text-primary">Anusha at the EGOI 2023 medal ceremony · bronze</figcaption>
          </figure>
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-primary">why olympiads?</p>
            <blockquote className="mt-4 text-2xl font-medium italic leading-snug text-foreground md:text-3xl">
              "The informatics olympiad taught me how to develop my thinking skills and made me fall in love with problem solving! School work started to feel boring, and this was like solving puzzles every day."
            </blockquote>
            <p className="mt-4 text-lg">— Anusha Gupta</p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
