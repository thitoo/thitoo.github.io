import { useRef } from 'react'
import { AlienBaby } from '@/components/AlienBaby'
import { AlienHead } from '@/components/AlienHead'
import { ScrollChevrons } from '@/components/ScrollChevrons'
import { SparklesIcon } from '@/components/SparklesIcon'
import { profile } from '@/data/profile'
import { useHeroIntro } from '@/hooks/useHeroIntro'
import { useScrollFade } from '@/hooks/useScrollFade'

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const messageRef = useRef<HTMLDivElement>(null)
  const babyRef = useRef<HTMLDivElement>(null)
  // Intro: the baby alien walks across the viewport unveiling the greeting, then peeks in from the
  // right edge before its head flies to the scroll-cue head.
  const phase = useHeroIntro(messageRef, babyRef)
  // The scroll cue fades out as you scroll past the hero and back in when you return.
  const cueRef = useScrollFade<HTMLAnchorElement>(sectionRef)

  return (
    <section
      ref={sectionRef}
      data-phase={phase}
      className="relative mx-auto flex min-h-[calc(100svh-3.5rem)] max-w-4xl snap-start snap-always flex-col justify-center px-6 pt-10 pb-32 sm:pt-16 sm:pb-40"
    >
      <div ref={messageRef}>
        <p className="flex items-center gap-1.5 text-sm text-fg">
          <SparklesIcon className="size-5 text-accent" />
          <span className="text-accent">{profile.roleHighlight}</span> {profile.role}
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">
          Greetings, earthling. I'm <span className="text-accent">{profile.name}</span>
          <span className="animate-pulse text-accent">_</span>
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-muted sm:mt-6 sm:text-lg">{profile.tagline}</p>
        <blockquote className="mt-4 text-sm font-bold text-accent italic sm:mt-5 sm:text-lg">“{profile.motto}”</blockquote>
        {/* <div className="mt-8 flex gap-4">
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
        </div> */}
      </div>

      {/* The baby walks through here, outside the layout flow, so the greeting keeps the full width. */}
      <div className="pointer-events-none absolute top-10 bottom-32 left-6 sm:top-16 sm:bottom-40 z-10 flex items-center">
        <AlienBaby
          ref={babyRef}
          shared={phase !== 'done'}
          walking={phase === 'walk' || phase === 'return'}
          className={`w-40 md:w-56 ${phase === 'done' ? 'invisible' : ''}`}
        />
      </div>

      <a
        ref={cueRef}
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-6 left-1/2 flex w-max max-w-full -translate-x-1/2 flex-col items-center gap-1 text-accent"
      >
        {/* Landing spot for the baby alien's head (shared element transition). */}
        <span
          className="block"
          style={{
            viewTransitionName: phase === 'done' ? 'alien-head' : undefined,
            visibility: phase === 'done' ? 'visible' : 'hidden',
          }}
        >
          <AlienHead className="h-12 w-auto" />
        </span>
        <span className="cue-extra text-xs tracking-wide text-muted">Curious to know more? Come on down</span>
        <ScrollChevrons className="cue-extra h-6 w-6" />
      </a>
    </section>
  )
}
