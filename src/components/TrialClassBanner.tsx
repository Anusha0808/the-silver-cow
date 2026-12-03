import { Link } from "@tanstack/react-router";
import { TRIAL_CLASS } from "@/lib/camp";
import { TrialCountdown } from "@/components/TrialCountdown";

export function TrialClassBanner() {
  return (
    <section id="free-trial" className="mx-auto max-w-6xl scroll-mt-16 px-6 pb-12 motion-safe:animate-fade-in">
      <div className="flex flex-col gap-6 rounded-xl border-2 border-primary bg-card p-8 offset-shadow md:flex-row md:items-center md:justify-between md:p-10">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-wider text-primary">free · live online · {TRIAL_CLASS.dateLabel}</p>
          <h2 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">Join a free live trial class on {TRIAL_CLASS.dateLabel}.</h2>
          <p className="mt-3 text-lg">
            Solve real contest problems with both mentors, live, before you decide on the camp. It's free, and we'll email you the joining link.
          </p>
          <p className="mt-3 font-mono text-sm font-semibold text-foreground">{TRIAL_CLASS.shortDate} · {TRIAL_CLASS.timeLabel}</p>
          <div className="mt-4"><TrialCountdown /></div>
        </div>
        <div className="flex shrink-0 flex-col items-start gap-2 md:items-end">
          <Link
            to="/register"
            search={{ trial: 1 }}
            className="rounded bg-primary px-7 py-4 text-lg font-semibold text-primary-foreground hover:opacity-90"
          >
            Register now — it's free
          </Link>
          <span className="font-mono text-xs text-muted-foreground">limited seats · {TRIAL_CLASS.shortDate}</span>
        </div>
      </div>
    </section>
  );
}
