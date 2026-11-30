import { createFileRoute } from "@tanstack/react-router";
import { useState, type ChangeEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { SiteShell } from "@/components/SiteShell";
import { CAMP, isEarlyBird, priceOn, SHARE_IMAGE_URL, SITE_URL } from "@/lib/camp";
import { DISCOVERY_SOURCES, submitRegistration } from "@/lib/registrations.functions";

const description = "Register for The Silver Cow's live online USACO Silver camp, 23 Dec–6 Jan. 14 days, 21 students per group, $225 early bird until 12 Dec, then $250.";

type Division = "Not yet competed" | "Bronze" | "Silver";
type FormState = {
  name: string;
  email: string;
  grade: string;
  division: Division;
  parentName: string;
  parentEmail: string;
  whatsapp: string;
  country: string;
  timezone: string;
  discoverySource: string;
  referral: string;
};
type TextField = Exclude<keyof FormState, "division">;

export const Route = createFileRoute("/register")({
  staticData: { sitemap: true },
  validateSearch: (search: Record<string, unknown>) =>
    typeof search["ref"] === "string" ? { ref: search["ref"].slice(0, 100) } : {},
  head: () => ({
    meta: [
      { title: "Register — The Silver Cow USACO Silver Winter Camp" },
      { name: "description", content: description },
      { property: "og:title", content: "Register — The Silver Cow USACO Silver Winter Camp" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/register` },
      { property: "og:image", content: SHARE_IMAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: SHARE_IMAGE_URL },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/register` }],
  }),
  component: Register,
});

function Register() {
  const { ref = "" } = Route.useSearch();
  const [f, setF] = useState<FormState>({
    name: "", email: "", grade: "", division: "Bronze", parentName: "", parentEmail: "",
    whatsapp: "", country: "", timezone: "", discoverySource: "", referral: ref,
  });
  const set = (key: TextField) => (event: ChangeEvent<HTMLInputElement>) => setF((current) => ({ ...current, [key]: event.target.value }));
  const submit = useServerFn(submitRegistration);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const input = "mt-1 w-full rounded border border-input bg-background px-3 py-2 text-foreground";
  const label = "block text-sm font-medium text-foreground";

  return (
    <SiteShell>
      <section className="mx-auto grid max-w-6xl items-start gap-8 px-6 py-10 md:grid-cols-[0.8fr_1.2fr] motion-safe:animate-fade-in">
        <aside className="rounded-lg bg-primary p-8 text-primary-foreground md:sticky md:top-20">
          <p className="font-mono text-xs uppercase tracking-wider">enrollment · live online</p>
          <p className="mt-4 text-6xl font-bold">${priceOn()} {isEarlyBird() && <span className="text-2xl line-through opacity-70">${CAMP.price}</span>}</p>
          {isEarlyBird() && <p className="mt-2 font-mono text-xs">early bird until {CAMP.earlyBirdDeadline} · ${CAMP.price} afterwards</p>}
          <ul className="mt-7 space-y-3 text-sm">
            <li>▸ {CAMP.dates} · {CAMP.days} days</li>
            <li>▸ {CAMP.groupSize} students per group, teams of {CAMP.teamSize}</li>
            <li>▸ Basic Python or C++ required</li>
            <li>▸ Live lectures, recorded for rewatching</li>
            <li>▸ Team problem solving and group debriefs</li>
            <li>▸ Mock contest + review</li>
            <li>▸ No one-to-one code review</li>
          </ul>
          <p className="mt-7 border-t border-primary-foreground/30 pt-5 text-sm">Payment: [payment method or link]</p>
          <p className="mt-2 text-sm">WhatsApp: [WhatsApp number]</p>
        </aside>

        <form className="rounded-lg border border-primary bg-card p-6 offset-shadow sm:p-8" onSubmit={async (event) => {
          event.preventDefault();
          setStatus("sending");
          try {
            await submit({ data: f });
            setStatus("done");
          } catch {
            setStatus("error");
          }
        }}>
          <p className="font-mono text-xs uppercase tracking-wider text-primary">23 dec – 6 jan · 14 days</p>
          <h1 className="mt-2 text-4xl font-bold">Reserve a seat</h1>
          <p className="mt-3 text-sm">Send a seat request for the student. Parent details help us share camp logistics with your family.</p>
          <input type="hidden" name="referral" value={f.referral} readOnly />

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <label className={label}>Student name<input required autoComplete="name" className={input} value={f.name} onChange={set("name")} /></label>
            <label className={label}>Student email<input required type="email" autoComplete="email" className={input} value={f.email} onChange={set("email")} /></label>
            <label className={label}>Grade or school year<input className={input} value={f.grade} onChange={set("grade")} /></label>
            <label className={label}>Current USACO division
              <select className={input} value={f.division} onChange={(event) => setF((current) => ({ ...current, division: event.target.value as Division }))}>
                {(["Not yet competed", "Bronze", "Silver"] as Division[]).map((division) => <option key={division}>{division}</option>)}
              </select>
            </label>
            <label className={label}>Parent or guardian name<input required autoComplete="name" className={input} value={f.parentName} onChange={set("parentName")} /></label>
            <label className={label}>Parent email<input required type="email" className={input} value={f.parentEmail} onChange={set("parentEmail")} /></label>
            <label className={label}>WhatsApp number<input type="tel" placeholder="with country code, e.g. +1 555 010 0100" autoComplete="tel" className={input} value={f.whatsapp} onChange={set("whatsapp")} /></label>
            <label className={label}>Country<input required autoComplete="country-name" className={input} value={f.country} onChange={set("country")} /></label>
            <label className={label}>Time zone<input placeholder="e.g. PST or IST" className={input} value={f.timezone} onChange={set("timezone")} /></label>
            <label className={label}>How did you hear about us?
              <select className={input} value={f.discoverySource} onChange={(event) => setF((current) => ({ ...current, discoverySource: event.target.value }))}>
                <option value="">Choose one (optional)</option>
                {DISCOVERY_SOURCES.map((source) => <option key={source}>{source}</option>)}
              </select>
            </label>
          </div>

          {status === "done" ? (
            <div className="mt-7 rounded-lg border border-primary bg-secondary p-5 text-sm" role="status">
              <h2 className="text-2xl font-semibold">Thanks, {f.name}! Your seat request is in.</h2>
              <p className="mt-2">We'll email you at {f.email} soon.</p>
              <p className="mt-3 font-medium text-foreground">Payment: [payment instructions will be added here].</p>
            </div>
          ) : (
            <button disabled={status === "sending"} className="mt-7 w-full rounded bg-primary px-4 py-3 font-medium text-primary-foreground hover:opacity-90 disabled:opacity-60">
              {status === "sending" ? "Sending…" : "Send registration"}
            </button>
          )}
          {status === "error" && <p className="mt-3 text-sm text-destructive">Something went wrong. Please try again or email {CAMP.emails[0]}.</p>}
        </form>
      </section>
    </SiteShell>
  );
}
