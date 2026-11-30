import { useState } from "react";
import { mentors, reviews, type Review } from "@/lib/camp";

function teacherPhoto(about: string) {
  return mentors.find((m) => m.name.startsWith(about))?.photo;
}

function ReviewCard({ review }: { review: Review }) {
  const [open, setOpen] = useState(false);
  const photo = teacherPhoto(review.about);
  const long = review.quote.length > 180;
  return (
    <figure className="flex h-full flex-col rounded-lg border border-primary bg-card p-6 offset-shadow">
      <p className="font-bold leading-snug text-foreground">
        <span aria-hidden className="mr-1 font-mono text-primary">“</span>
        {review.highlight}
      </p>
      <blockquote className={`mt-3 text-sm leading-relaxed text-muted-foreground ${open ? "" : "line-clamp-4"}`}>
        {review.quote}
      </blockquote>
      {!long && <div className="mb-5" />}
      {long && (

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="mt-2 mb-5 self-start font-mono text-xs text-primary hover:underline"
        >
          {open ? "show less" : "read more"}
        </button>
      )}
      <figcaption className="mt-auto flex items-center gap-3 border-t border-border pt-4">
        {photo && <img src={photo} alt={review.about} className="h-8 w-8 rounded-full object-cover ring-2 ring-primary/30" />}
        <div className="font-mono text-xs leading-relaxed">
          <p className="font-semibold text-foreground">{review.name}</p>
          <p className="text-muted-foreground">about {review.about}</p>
        </div>
      </figcaption>
    </figure>
  );
}

export function Reviews() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-14 motion-safe:animate-fade-in">
      <h2 className="text-4xl font-bold">Hear from our students</h2>
      <div className="mt-6 grid items-stretch gap-6 md:grid-cols-3">
        {reviews.map((review) => (
          <ReviewCard key={review.quote} review={review} />
        ))}
      </div>
    </section>
  );
}
