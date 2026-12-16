import { profile } from '../data/profile'

const year = new Date().getFullYear()

export function Contact() {
  return (
    <footer id="contact" className="mx-auto max-w-4xl scroll-mt-20 px-6 py-16">
      <h2 className="text-2xl font-bold text-accent">// contact</h2>
      <p className="mt-4 text-muted">
        {profile.links.email ? (
          <>
            Reach me at{' '}
            <a className="text-accent" href={`mailto:${profile.links.email}`}>
              {profile.links.email}
            </a>
            .
          </>
        ) : (
          <>
            Find me on{' '}
            <a className="text-accent" href={profile.links.github}>
              GitHub
            </a>
            .
          </>
        )}
      </p>
      <p className="mt-12 text-xs text-muted">
        © {year} {profile.name}
      </p>
    </footer>
  )
}
