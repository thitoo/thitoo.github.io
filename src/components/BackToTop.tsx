import { AlienHead } from '@/components/AlienHead'
import { ScrollChevrons } from '@/components/ScrollChevrons'

type Props = { visible: boolean; onClick: () => void }

/** Upward chevrons, the alien head and a label that return to page 1. Hidden (and unfocusable) on pages 1 and 2. */
export function BackToTop({ visible, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Back to top"
      className={`top-btn ${visible ? 'top-on' : ''} absolute right-4 bottom-5 z-30 flex cursor-pointer flex-col items-center gap-1 border-0 bg-transparent p-1 font-[inherit] text-accent`}
    >
      {/* The hero's cue chevrons, flipped to point up. */}
      <span aria-hidden="true" className="inline-flex h-[22px] rotate-180">
        <ScrollChevrons className="size-[22px]" />
      </span>
      <span className="top-head w-12">
        <AlienHead className="h-auto w-full" />
      </span>
      <span aria-hidden="true" className="text-xs text-muted">
        back to top
      </span>
    </button>
  )
}
