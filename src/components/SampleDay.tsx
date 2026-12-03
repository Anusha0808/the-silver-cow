import { useEffect, useState } from "react";
import { CLASS_HOURS, CLASS_START_UTC_HOUR, classTimes, sampleDay } from "@/lib/camp";

function pstClock(minutesFromStart: number): string {
  const total = 8 * 60 + minutesFromStart; // class starts 8:00 AM PST
  const h = Math.floor(total / 60);
  const m = total % 60;
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

/** The visitor's own class time, e.g. "5:00 PM – 9:00 PM", worked out in the browser. */
function useLocalClassTime(): string | null {
  const [text, setText] = useState<string | null>(null);
  useEffect(() => {
    try {
      const start = new Date(Date.UTC(2026, 11, 23, CLASS_START_UTC_HOUR));
      const end = new Date(start.getTime() + CLASS_HOURS * 3_600_000);
      const fmt = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" });
      const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      setText(
        `${fmt.format(start)} – ${fmt.format(end)}${zone ? ` (${zone.replace(/_/g, " ")})` : ""}`,
      );
    } catch {
      setText(null);
    }
  }, []);
  return text;
}

export function SampleDay() {
  const local = useLocalClassTime();
  return (
    <section
      id="sample-day"
      className="mx-auto max-w-6xl scroll-mt-16 px-6 py-14 motion-safe:animate-fade-in"
    >
      <p className="font-mono text-xs uppercase tracking-wider text-primary">a sample day</p>
      <h2 className="mt-3 text-4xl font-bold">
        Day {sampleDay.day}: {sampleDay.topic}
      </h2>
      <p className="mt-2 max-w-2xl">
        A camp day is four hours, live. Here's what one of them looks like.
      </p>
      <ol className="mt-8 border-l-2 border-primary">
        {sampleDay.parts.map((part) => (
          <li key={part.title} className="relative pb-7 pl-6 last:pb-0">
            <span
              className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full bg-primary"
              aria-hidden
            />
            <p className="font-mono text-xs text-primary">
              {pstClock(part.minutes)} PST · {part.length}
            </p>
            <h3 className="mt-1 text-2xl font-semibold">{part.title}</h3>
            <p className="mt-1 max-w-2xl">{part.text}</p>
          </li>
        ))}
      </ol>
      <div className="mt-8 rounded-lg border border-border bg-card p-5">
        <p className="font-mono text-xs uppercase tracking-wider text-primary">class times</p>
        {local && <p className="mt-2 text-lg font-semibold">In your time zone: {local}</p>}
        <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 font-mono text-sm">
          {classTimes.map(([zone, time]) => (
            <span key={zone}>
              {zone} {time}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
