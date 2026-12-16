import { AlienHead } from '@/components/AlienHead'
import { profile } from '@/data/profile'
import { ThemeToggle } from '@/components/ThemeToggle'

// const links = [
//   { href: '#about', label: 'About' },
//   { href: '#projects', label: 'Projects' },
//   { href: '#contact', label: 'Contact' },
// ]

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-bg/80 backdrop-blur">
      <nav className="mx-auto flex max-w-4xl h-14 items-center justify-between px-6">
        <a href="#" className="flex items-center gap-2 font-bold text-accent">
          <AlienHead className="h-8 w-auto" />
          {profile.name}
        </a>
        <div className="flex items-center gap-6 text-sm">
          {/* <ul className="flex gap-6">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-muted hover:text-accent">
                  {l.label}
                </a>
              </li>
            ))}
          </ul> */}
          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}
