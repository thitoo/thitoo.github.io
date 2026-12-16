import { AlienHead } from '@/components/AlienHead'
import { profile } from '@/data/profile'

export function Hero() {
  return (
    <section className="relative mx-auto flex min-h-[calc(100svh-3.5rem)] max-w-4xl flex-col justify-center px-6 py-16">
      <p className="text-sm text-accent">&gt; {profile.role}</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">
        Greetings, earthling. I'm <span className="text-accent">{profile.name}</span>
        <span className="animate-pulse text-accent">_</span>
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-muted">{profile.tagline}</p>
      <div className="mt-8 flex gap-4">
        <a
          href="#projects"
          className="rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent shadow-glow hover:opacity-90"
        >
          View projects
        </a>
        <a
          href={profile.links.github}
          target="_blank"
          rel="noreferrer"
          className="rounded-md border border-line px-5 py-2.5 text-sm font-semibold hover:border-accent hover:text-accent"
        >
          GitHub
        </a>
      </div>
      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-accent"
      >
        <AlienHead className="h-12 w-auto" />
      </a>
    </section>
  )
}
