/** Large decorative version of the logo pin, used as a faint background shape. */
export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" className={className} aria-hidden>
      <circle cx="100" cy="95" r="80" stroke="currentColor" strokeWidth="26" />
      <circle cx="100" cy="95" r="36" stroke="currentColor" strokeWidth="22" />
      <path d="M100 95 172 172" stroke="currentColor" strokeWidth="26" strokeLinecap="round" />
    </svg>
  );
}
