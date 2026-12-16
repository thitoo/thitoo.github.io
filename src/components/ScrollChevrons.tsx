// Two down-pointing chevrons that cascade, hinting there is more below.
// The animation lives in index.css (.scroll-chevron).
export function ScrollChevrons({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`stroke-current ${className ?? ''}`}>
      <path className="scroll-chevron" d="m6 5 6 6 6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path
        className="scroll-chevron scroll-chevron-2"
        d="m6 12 6 6 6-6"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
