export function Cow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 48" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 18c-4-1-8 1-9 4 3 1 6 1 9-1" />
      <path d="M50 18c4-1 8 1 9 4-3 1-6 1-9-1" />
      <path d="M20 12l-2-6M44 12l2-6" />
      <path d="M16 20c0-6 7-10 16-10s16 4 16 10c0 5-2 8-3 11" />
      <path d="M19 31c-1-3-3-6-3-11" />
      <ellipse cx="32" cy="36" rx="14" ry="9" />
      <circle cx="26" cy="36" r="1.6" fill="currentColor" />
      <circle cx="38" cy="36" r="1.6" fill="currentColor" />
      <circle cx="24" cy="22" r="1.5" fill="currentColor" />
      <circle cx="40" cy="22" r="1.5" fill="currentColor" />
      <path d="M33 13c3 1 5 3 4 6" opacity="0.6" />
    </svg>
  );
}
