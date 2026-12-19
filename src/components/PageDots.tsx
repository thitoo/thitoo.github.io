import { PAGES } from '@/data/pages'

type Props = { active: number; go: (index: number) => void; locked?: boolean }

/** Page dots, shown from 1100px wide. */
export function PageDots({ active, go, locked = false }: Props) {
  return (
    <nav
      aria-label="Pages"
      className="absolute top-1/2 right-5 z-25 hidden -translate-y-1/2 flex-col items-center gap-0.5 min-[1100px]:flex"
    >
      {PAGES.map((label, i) => (
        <button
          key={label}
          type="button"
          onClick={() => go(i)}
          disabled={locked}
          aria-label={`Go to ${label}`}
          aria-current={i === active ? 'true' : 'false'}
          className="flex min-h-[26px] w-11 cursor-pointer items-center justify-center border-0 bg-transparent py-1 disabled:cursor-not-allowed disabled:opacity-45"
        >
          <span
            className="block w-1.5 rounded-full transition-[height,background-color] duration-300"
            style={{ height: i === active ? 28 : 8, background: i === active ? 'var(--accent)' : 'var(--line)' }}
          />
        </button>
      ))}
      <span className="mt-2 text-[11px] tracking-wide text-muted [writing-mode:vertical-rl]">
        {String(active + 1).padStart(2, '0')} / {String(PAGES.length).padStart(2, '0')}
      </span>
    </nav>
  )
}
