import { DISCOUNT_MAILTO } from "@/lib/camp";

/** Sits under a price on a primary (blue) background. */
export function DiscountNote({ className = "" }: { className?: string }) {
  return (
    <p className={`text-sm ${className}`}>
      Want a bigger discount?{" "}
      <a href={DISCOUNT_MAILTO} className="font-semibold underline underline-offset-4 hover:opacity-80">
        Email us and we'll figure something out.
      </a>
    </p>
  );
}
