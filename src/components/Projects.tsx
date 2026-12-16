import { projects } from '@/data/profile'
import { SectionHeading } from '@/components/SectionHeading'

export function Projects() {
  return (
    <section id="projects" className="mx-auto flex min-h-[calc(100svh-3.5rem)] max-w-4xl snap-start snap-always flex-col justify-center px-6 py-12">
      <SectionHeading>projects</SectionHeading>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {projects.map((p) => {
          const body = (
            <>
              <h3 className="font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted">{p.description}</p>
              <ul className="mt-4 flex flex-wrap gap-2 text-xs text-accent">
                {p.tags.map((t) => (
                  <li key={t}>#{t}</li>
                ))}
              </ul>
            </>
          )
          const cls =
            'block rounded-lg border border-line bg-surface p-5 transition hover:border-accent hover:shadow-glow'
          return p.href ? (
            <a key={p.title} href={p.href} target="_blank" rel="noreferrer" className={cls}>
              {body}
            </a>
          ) : (
            <div key={p.title} className={cls}>
              {body}
            </div>
          )
        })}
      </div>
    </section>
  )
}
