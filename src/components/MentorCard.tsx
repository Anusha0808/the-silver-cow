import type { Mentor } from "@/lib/camp";

export function MentorCard({ mentor, detailed = false }: { mentor: Mentor; detailed?: boolean }) {
  return (
    <a
      href={mentor.href}
      target="_blank"
      rel="noreferrer"
      className="lift group block rounded-xl border border-border bg-card p-4 transition-transform duration-200 hover:-translate-y-1"
    >
      <img
        src={mentor.photo}
        alt={`Portrait of ${mentor.name}`}
        width="1000"
        height="1000"
        loading="lazy"
        className="aspect-[4/3] w-full rounded-lg object-cover"
      />
      <div className="p-2 pt-5">
        <p className="eyebrow">{mentor.role}</p>
        <h3 className="mt-2 text-3xl font-semibold text-foreground group-hover:underline">{mentor.name} ↗</h3>
        <p className="mt-3 text-lg font-medium italic leading-snug text-foreground">{mentor.tagline}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {mentor.tag.split(" · ").map((tag) => (
            <span key={tag} className="rounded-full bg-secondary px-2.5 py-1 font-mono text-[11px] text-secondary-foreground">{tag}</span>
          ))}
        </div>
        {detailed ? <p className="mt-5 leading-relaxed">{mentor.bio}</p> : null}
      </div>
    </a>
  );
}
