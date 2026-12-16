import { profile } from '../data/profile'

export function About() {
  return (
    <section id="about" className="mx-auto max-w-4xl scroll-mt-20 px-6 py-16">
      <h2 className="text-2xl font-bold text-accent">// about</h2>
      <p className="mt-4 max-w-2xl text-muted">{profile.about}</p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {profile.skills.map((s) => (
          <li
            key={s}
            className="rounded-full border border-line bg-surface px-3 py-1 text-sm"
          >
            {s}
          </li>
        ))}
      </ul>
    </section>
  )
}
