import { projects } from '../data/profile'

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-4xl scroll-mt-20 px-6 py-16">
      <h2 className="text-2xl font-bold text-accent">// projects</h2>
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
