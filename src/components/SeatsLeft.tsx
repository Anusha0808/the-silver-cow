import { seatsLeft } from "@/lib/camp";

/** "N of M seats left". Shows nothing until SEATS in camp.ts has real numbers. */
export function SeatsLeft({ className = "" }: { className?: string }) {
  const left = seatsLeft();
  if (left === null) return null;
  return (
    <p className={`font-mono text-sm font-semibold ${className}`}>
      {left === 0
        ? "This group is full. Email us to join the waitlist."
        : left === 1
          ? "Only 1 seat left"
          : `${left} seats left`}
    </p>
  );
}
