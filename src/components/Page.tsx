import type { ReactNode } from 'react'
import { SparklesIcon } from '@/components/SparklesIcon'
import { PAGES } from '@/data/pages'

type PageProps = {
  index: number
  seen: boolean
  children: ReactNode
}

/** One full-screen page of the scroller. Marked children (`rise r1`..`r6`) animate in when seen. */
export function Page({ index, seen, children }: PageProps) {
  const label = PAGES[index]
  return (
    <section
      id={label}
      data-sec=""
      aria-labelledby={`h-${label}`}
      className={`sec relative box-border flex min-h-full flex-col justify-center pt-24 pb-24 ${seen ? 'seen' : ''}`}
    >
      <div className="mx-auto w-full max-w-[1040px] px-6">{children}</div>
    </section>
  )
}

/** "04 / 07 · missions" */
export function Kicker({ index }: { index: number }) {
  const pad = (n: number) => String(n).padStart(2, '0')
  return (
    <p className="rise r1 flex items-center gap-2 text-xs tracking-wide">
      <SparklesIcon className="size-4 text-accent" />
      <span className="text-accent">
        {pad(index + 1)} / {pad(PAGES.length)}
      </span>
      <span className="text-fg">· {PAGES[index]}</span>
    </p>
  )
}

export function PageHeading({ index, children }: { index: number; children: ReactNode }) {
  return (
    <h2 id={`h-${PAGES[index]}`} className="rise r2 mt-3 text-[clamp(28px,3vw,40px)] leading-[1.15] font-bold text-accent">
      {children}
    </h2>
  )
}

/** Chip list used for the stack and the tools. */
export function Chips({ items, className = '' }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={`chips-sm flex flex-wrap gap-2 ${className}`}>
      {items.map((item) => (
        <li key={item} className="rounded-full border border-line bg-surface px-3 py-1 text-[13px] leading-normal text-fg">
          {item}
        </li>
      ))}
    </ul>
  )
}
