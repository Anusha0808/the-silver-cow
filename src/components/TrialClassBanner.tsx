import { Link } from "@tanstack/react-router";
import { TRIAL_CLASS } from "@/lib/camp";
import { TrialCountdown } from "@/components/TrialCountdown";

export function TrialClassBanner() {
  return (
    <section id="free-trial" className="mx-auto max-w-6xl scroll-mt-16 px-6 pb-12 motion-safe:animate-fade-in">
      <div className="flex flex-col gap-6 relative overflow-hidden rounded-2xl bg-ink p-8 text-ink-foreground md:flex-row md:items-center md:justify-between md:p-10">
        <div className="max-w-2xl">
          <p className="eyebrow !text-bronze-soft">free · live online · {TRIAL_CLASS.dateLabel}</p>
          <h2 className="mt-4 text-3xl leading-tight text-white md:text-5xl">Join a free live trial class on {TRIAL_CLASS.dateLabel}.</h2>
          <p className="mt-3 text-lg">
            Solve real contest problems with both mentors, live, before you decide on the camp. It's free, and we'll email you the joining link.
          </p>
          <p className="mt-3 font-mono text-sm font-semibold text-white">{TRIAL_CLASS.shortDate} · {TRIAL_CLASS.timeLabel}</p>
          <div className="mt-4"><TrialCountdown /></div>
        </div>
        <div className="flex shrink-0 flex-col items-start gap-2 md:items-end">
          <Link
            to="/register"
            search={{ trial: 1 }}
            className="inline-flex rounded-[var(--radius)] bg-bronze-soft px-7 py-4 text-lg font-semibold text-ink shadow-[4px_4px_0_var(--primary)] transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_var(--primary)]"
          >
            Register now — it's free
          </Link>
          <span className="font-mono text-xs text-ink-foreground/70">limited seats · {TRIAL_CLASS.shortDate}</span>
        </div>
      </div>
    </section>
  );
}
