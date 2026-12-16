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

      <ul className="mt-6 grid gap-4 md:grid-cols-3">
        {profile.highlights.map((h) => (
          <li key={h.title} className="rounded-lg border border-line bg-surface p-4">
            <h3 className="font-semibold text-accent">{h.title}</h3>
            <p className="mt-2 text-sm text-muted">{h.text}</p>
          </li>
        ))}
      </ul>

      <ul className="mt-6 flex flex-wrap gap-2">
        {profile.skills.map((s) => (
          <li key={s} className="rounded-full border border-line bg-surface px-3 py-1 text-sm">
            {s}
          </li>
        ))}
      </ul>
    </section>
  )
}
