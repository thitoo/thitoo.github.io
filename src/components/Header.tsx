import { useState } from 'react'
import { AlienHead } from '@/components/AlienHead'
import { PAGES } from '@/data/pages'
import { ThemeToggle } from '@/components/ThemeToggle'
import { profile } from '@/data/profile'

type Props = { active: number; go: (index: number) => void; locked?: boolean }

export function Header({ active, go, locked = false }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)
  const choose = (i: number) => {
    setMenuOpen(false)
    go(i)
  }

  return (
    <header className="absolute inset-x-0 top-0 z-30 border-b border-line bg-hdr backdrop-blur-[10px]">
      <nav aria-label="Sections" className="mx-auto flex min-h-14 max-w-[1040px] items-center justify-between gap-x-6 gap-y-1 px-6 py-1.5">
        <button
          type="button"
          onClick={() => choose(0)}
          className="inline-flex min-h-11 cursor-pointer items-center gap-2.5 border-0 bg-transparent p-0 text-base font-bold text-accent"
        >
          <AlienHead className="h-8 w-auto" />
          {profile.name}
        </button>
        <div className="flex items-center gap-x-0.5">
          <div className="hide-sm flex items-center gap-x-0.5">
            {PAGES.slice(1).map((label, k) => {
              const i = k + 1
              const on = i === active
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => go(i)}
                  disabled={locked}
                  aria-current={on ? 'true' : 'false'}
                  className={`inline-flex min-h-11 cursor-pointer items-center border-0 bg-transparent px-[11px] text-sm underline-offset-[7px] decoration-2 disabled:cursor-not-allowed disabled:opacity-45 ${
                    on ? 'text-accent underline' : 'text-muted hover:text-accent'
                  }`}
                >
                  {label}
                </button>
              )
            })}
          </div>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            disabled={locked}
            aria-expanded={menuOpen}
            aria-controls="nav-panel"
            aria-label="Menu"
            className="ml-2 hidden min-h-11 cursor-pointer items-center border-0 bg-transparent p-0 disabled:cursor-not-allowed disabled:opacity-45 max-sm:inline-flex"
          >
            <span className="rounded-md border border-line bg-surface px-2.5 py-1 text-xs text-accent">{menuOpen ? '✕ close' : '☰ menu'}</span>
          </button>
        </div>
      </nav>
      {menuOpen && (
        <div id="nav-panel" className="mx-auto flex max-w-[1040px] flex-col px-6 pb-3 sm:hidden">
          {PAGES.map((label, i) => (
            <button
              key={label}
              type="button"
              onClick={() => choose(i)}
              disabled={locked}
              aria-current={i === active ? 'true' : 'false'}
              className={`flex min-h-12 cursor-pointer items-center border-0 border-b border-line bg-transparent p-0 text-left text-base disabled:cursor-not-allowed disabled:opacity-45 ${
                i === active ? 'text-accent' : 'text-muted'
              }`}
            >
              ./{label}
            </button>
          ))}
        </div>
      )}
    </header>
  )
}
