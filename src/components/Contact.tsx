import { profile } from '@/data/profile'
// import { SectionHeading } from '@/components/SectionHeading'

const year = new Date().getFullYear()

export function Contact() {
  return (
    <footer id="contact" className="mx-auto flex min-h-[calc(100svh-3.5rem)] max-w-4xl snap-start snap-always flex-col justify-center px-6 py-12">
      {/* <SectionHeading>contact</SectionHeading> */}
      {/* <p className="mt-4 text-muted">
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
      </p> */}
      <p className="mt-12 text-xs text-muted">
        © {year} {profile.name}
      </p>
    </footer>
  )
}
