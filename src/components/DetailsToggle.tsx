import type { ReactNode } from 'react'
import { ChevronDown } from '@/components/icons'

type Details = { open: boolean; id: string; toggle: () => void }

/** "details" / "less" button. Phones only (<=640px): wider screens always show the panel, so it is hidden there. */
export function DetailsButton({ details, className = '' }: { details: Details; className?: string }) {
  return (
    <button
      type="button"
      onClick={details.toggle}
      aria-expanded={details.open}
      aria-controls={details.id}
      className={`more-btn cursor-pointer border-0 bg-transparent p-0 font-[inherit] text-accent ${className}`}
    >
      {details.open ? 'less' : 'details'}
      <ChevronDown size={14} />
    </button>
  )
}

/** The content behind the toggle. Collapsed (and unfocusable) on phones until opened, always visible above 640px. */
export function DetailsPanel({ details, children }: { details: Details; children: ReactNode }) {
  return (
    <div id={details.id} className="more" data-open={details.open}>
      <div className="more-in">{children}</div>
    </div>
  )
}
