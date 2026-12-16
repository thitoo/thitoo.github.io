import { useRef } from 'react'
import { AlienBaby } from '@/components/AlienBaby'
import { AlienHead } from '@/components/AlienHead'
import { ScrollChevrons } from '@/components/ScrollChevrons'
import { profile } from '@/data/profile'
import { useScrollFade } from '@/hooks/useScrollFade'

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  // The scroll cue fades out as you scroll past the hero and back in when you return.
  const cueRef = useScrollFade<HTMLAnchorElement>(sectionRef)

  return (
    <section
      ref={sectionRef}
      className="relative mx-auto flex min-h-[calc(100svh-3.5rem)] max-w-4xl flex-col justify-center px-6 pt-16 pb-40"
    >
      <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
        <div>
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
        </div>
        <AlienBaby className="mx-auto w-40 md:w-56" />
      </div>
      <a
        ref={cueRef}
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-accent"
      >
        <AlienHead className="h-12 w-auto" />
        <span className="text-xs tracking-wide text-muted">Curious to know more? Come on down</span>
        <ScrollChevrons className="h-6 w-6" />
      </a>
    </section>
  )
}
