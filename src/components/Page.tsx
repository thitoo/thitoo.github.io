import { PAGES } from '@/data/pages'
import type { ReactNode } from 'react'

type Props = {
  index: number
  seen: boolean
  children?: ReactNode
}

/** One full-screen page of the scroller. Marked children (`rise r1`..`r6`) animate in when seen. */
export function Page({ index, seen, children }: Props) {
  const label = PAGES[index]
  return (
    <section
      id={label}
      data-sec=""
      aria-labelledby={`h-${label}`}
      className={`sec relative box-border flex min-h-full flex-col justify-center pt-24 pb-24 ${seen ? 'seen' : ''}`}
    >
      <div className="mx-auto w-full max-w-[1040px] px-6">
        <p className="rise r1 text-xs tracking-wide text-muted">
          {String(index + 1).padStart(2, '0')} / {String(PAGES.length).padStart(2, '0')} · {label}
        </p>
        <h2 id={`h-${label}`} className="rise r2 mt-2 text-[clamp(28px,3vw,40px)] leading-tight font-bold text-accent">
          // {label}
        </h2>
        {children}
      </div>
    </section>
  )
}
