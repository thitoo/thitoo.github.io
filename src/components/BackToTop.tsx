import { AlienHead } from '@/components/AlienHead'

type Props = { visible: boolean; onClick: () => void }

/** Alien-head button that returns to page 1. Hidden (and unfocusable) on pages 1 and 2. */
export function BackToTop({ visible, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Back to top"
      className={`top-btn ${visible ? 'top-on' : ''} absolute right-6 bottom-6 z-30 flex size-16 cursor-pointer items-center justify-center rounded-full border border-line2 bg-surface p-0 text-accent shadow-glow`}
    >
      <span
        aria-hidden="true"
        className="absolute -top-3 left-1/2 flex size-6 -translate-x-1/2 items-center justify-center rounded-full bg-accent text-on-accent shadow-glow"
      >
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m18 15-6-6-6 6" />
        </svg>
      </span>
      <span className="top-head mt-1.5 w-11">
        <AlienHead className="h-auto w-full" />
      </span>
    </button>
  )
}
