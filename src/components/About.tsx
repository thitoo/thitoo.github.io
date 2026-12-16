import { profile } from '@/data/profile'
import { SectionHeading } from '@/components/SectionHeading'

export function About() {
  return (
    <section
      id="about"
      className="mx-auto flex min-h-[calc(100svh-3.5rem)] max-w-4xl snap-start snap-always flex-col justify-center px-6 py-12"
    >
      <SectionHeading>about</SectionHeading>

      <div className="mt-4 max-w-3xl space-y-3 text-muted">
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <h3 className="mt-6 text-sm font-semibold text-accent">// core stack</h3>
      <ul className="mt-2 flex flex-wrap gap-2">
        {profile.skills.map((s) => (
          <li key={s} className="rounded-full border border-line bg-surface px-3 py-1 text-sm">
            {s}
          </li>
        ))}
      </ul>

      <h3 className="mt-6 text-sm font-semibold text-accent">// tools</h3>
      <ul className="mt-2 flex flex-wrap gap-2">
        {profile.tools.map((t) => (
          <li key={t} className="rounded-full border border-line bg-surface px-3 py-1 text-sm">
            {t}
          </li>
        ))}
      </ul>
    </section>
  )
}
