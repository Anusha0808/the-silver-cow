import { CAMP, FREE_LECTURE_MAILTO } from "@/lib/camp";

export function FreeLectureBanner() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-12 motion-safe:animate-fade-in">
      <div className="flex flex-col gap-6 rounded-xl border-2 border-primary bg-card p-8 shadow-sm md:flex-row md:items-center md:justify-between md:p-10">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-wider text-primary">free sample · no sign-up needed</p>
          <h2 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">Watch a full lecture before you decide.</h2>
          <p className="mt-3 text-lg">
            Email us and we'll send you a free recorded lecture from the camp, so you can see exactly how we teach.
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-start gap-2 md:items-end">
          <a
            href={FREE_LECTURE_MAILTO}
            className="rounded bg-primary px-7 py-4 text-lg font-semibold text-primary-foreground hover:opacity-90"
          >
            Email me the free lecture
          </a>
          <span className="font-mono text-xs text-muted-foreground">{CAMP.contactEmail}</span>
        </div>
      </div>
    </section>
  );
}
