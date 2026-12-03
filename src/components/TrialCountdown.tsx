import { useEffect, useState } from "react";
import { daysUntilTrial, TRIAL_CLASS } from "@/lib/camp";

function Unit({ value, label }: { value: number; label: string }) {
  return (
    <div className="min-w-16 rounded-lg border-2 border-primary bg-background px-3 py-2 text-center">
      <p className="font-mono text-3xl font-bold tabular-nums text-primary">
        {String(value).padStart(2, "0")}
      </p>
      <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
    </div>
  );
}

/**
 * Countdown to the free trial class. Renders only in the browser (it depends on the
 * visitor's clock and time zone), so server and client HTML always match.
 * Without a start time it counts days; once TRIAL_CLASS.startsAt is set it ticks to the second.
 */
export function TrialCountdown() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  if (!now) return <div className="h-[4.5rem]" aria-hidden />;

  const startsAt = TRIAL_CLASS.startsAt;
  if (startsAt) {
    const left = startsAt.getTime() - now.getTime();
    if (left <= 0)
      return (
        <p className="font-mono text-sm font-semibold text-current">
          The trial class is on now. Check your email for the link.
        </p>
      );
    const s = Math.floor(left / 1000);
    return (
      <div className="flex gap-2" role="timer" aria-label="Time until the free trial class">
        <Unit value={Math.floor(s / 86400)} label="days" />
        <Unit value={Math.floor((s % 86400) / 3600)} label="hours" />
        <Unit value={Math.floor((s % 3600) / 60)} label="min" />
        <Unit value={s % 60} label="sec" />
      </div>
    );
  }

  const days = daysUntilTrial(now);
  if (days < 0) return null;
  if (days === 0)
    return (
      <p className="font-mono text-sm font-semibold text-current">
        It's today! Check your email for the time and link.
      </p>
    );
  return (
    <div
      className="flex items-center gap-3"
      role="timer"
      aria-label="Days until the free trial class"
    >
      <Unit value={days} label={days === 1 ? "day" : "days"} />
      <p className="font-mono text-xs uppercase tracking-wider">
        {days === 1 ? "to go · it's tomorrow" : "to go"}
      </p>
    </div>
  );
}
