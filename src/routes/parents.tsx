import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { SeatsLeft } from "@/components/SeatsLeft";
import { CAMP, isTrialOpen, parentFaq, SHARE_IMAGE_URL, SITE_URL, TRIAL_CLASS } from "@/lib/camp";

const description =
  "Answers for parents about The Silver Cow winter camp: cost, who teaches, recordings, missed classes, group size, class times and refunds.";

export const Route = createFileRoute("/parents")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "For parents — The Silver Cow" },
      { name: "description", content: description },
      { property: "og:title", content: "For parents — The Silver Cow" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/parents` },
      { property: "og:image", content: SHARE_IMAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: SHARE_IMAGE_URL },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/parents` }],
  }),
  component: Parents,
});

function Parents() {
  const answered = parentFaq.filter((item): item is { q: string; a: string } => item.a !== null);
  return (
    <SiteShell>
      <section className="mx-auto max-w-3xl px-6 py-10 motion-safe:animate-fade-in">
        <p className="font-mono text-xs uppercase tracking-wider text-primary">for parents</p>
        <h1 className="mt-3 text-5xl font-bold">Questions parents ask us</h1>
        <p className="mt-4 text-lg">
          A {CAMP.days}-day live online camp, {CAMP.dates}, taught by two olympiad medalists in a
          group of {CAMP.groupSize}. If your question isn't here, email{" "}
          <a
            href={`mailto:${CAMP.contactEmail}`}
            className="font-medium text-primary underline underline-offset-4"
          >
            {CAMP.contactEmail}
          </a>
          .
        </p>
        <div className="mt-8 divide-y divide-border border-y border-border">
          {answered.map((item, index) => (
            <details key={item.q} className="group py-4" open={index === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium text-foreground">
                {item.q}
                <span className="font-mono text-primary transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-2">{item.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            to="/register"
            className="rounded bg-primary px-7 py-3 font-medium text-primary-foreground hover:opacity-90"
          >
            Register
          </Link>
          {isTrialOpen() && (
            <Link
              to="/register"
              search={{ trial: 1 }}
              className="font-mono text-sm text-primary hover:underline"
            >
              free trial class on {TRIAL_CLASS.shortDate} →
            </Link>
          )}
          <SeatsLeft className="text-primary" />
        </div>
      </section>
    </SiteShell>
  );
}
