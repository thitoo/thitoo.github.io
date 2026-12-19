import { useEffect, useRef, type RefObject } from 'react'
import { AlienBaby } from '@/components/AlienBaby'
import { AlienHead } from '@/components/AlienHead'
import { ScrollChevrons } from '@/components/ScrollChevrons'
import { SparklesIcon } from '@/components/SparklesIcon'
import { profile } from '@/data/profile'
import { useHeroIntro } from '@/hooks/useHeroIntro'
import { useIntroLock } from '@/hooks/useIntroLock'
import { useScrollFade } from '@/hooks/useScrollFade'

type Props = {
  /** The element that scrolls the pages (the cue fades as it scrolls). */
  scrollerRef: RefObject<HTMLElement | null>
  onNext: () => void
  onMissions: () => void
  onContact: () => void
  /** Reports whether the intro is still playing (the page blocks scrolling and navigation meanwhile). */
  onLockChange: (locked: boolean) => void
}

function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function Hero({ scrollerRef, onNext, onMissions, onContact, onLockChange }: Props) {
  const sectionRef = useRef<HTMLElement>(null)
  const messageRef = useRef<HTMLDivElement>(null)
  const walkerRef = useRef<HTMLDivElement>(null)
  // Intro: the greeting is unveiled by the baby alien walking across the screen, then the baby peeks
  // from the top right corner, and after a hold its head flies to the scroll-cue head.
  const phase = useHeroIntro(messageRef, walkerRef)
  const locked = useIntroLock(phase)
  useEffect(() => onLockChange(locked), [locked, onLockChange])
  // The scroll cue fades out as you scroll past the hero and back in when you return.
  const cueRef = useScrollFade<HTMLButtonElement>(sectionRef, 0.4, scrollerRef)

  return (
    <section
      ref={sectionRef}
      data-phase={phase}
      data-sec=""
      data-hero=""
      aria-label="hello"
      id="hello"
      className="sec hero-sec relative box-border flex min-h-full flex-col justify-center pt-24 pb-[150px]"
    >
      <div className="mx-auto w-full max-w-[1040px] px-6">
      <div ref={messageRef} className="hero-stack">
        <p className="flex items-center gap-1.5 text-sm text-fg">
          <SparklesIcon className="size-5 text-accent" />
          <span className="text-accent">{profile.roleHighlight}</span> {profile.role}
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">
          Greetings, earthling. I'm <span className="text-accent">{profile.name}</span>
          <span className="animate-pulse text-accent motion-reduce:animate-none">_</span>
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-muted sm:mt-6 sm:text-lg">{profile.tagline}</p>
        <blockquote className="mt-4 text-sm font-bold text-accent italic sm:mt-5 sm:text-lg">“{profile.motto}”</blockquote>
        <div className="mt-6 flex flex-wrap gap-3 pt-1">
          <button
            type="button"
            onClick={onMissions}
            disabled={locked}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg border border-accent bg-accent px-[18px] text-sm font-bold text-on-accent shadow-glow disabled:cursor-not-allowed disabled:opacity-45"
          >
            View missions
            <ArrowIcon />
          </button>
          <button
            type="button"
            onClick={onContact}
            disabled={locked}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg border border-line bg-card px-[18px] text-sm font-bold text-accent disabled:cursor-not-allowed disabled:opacity-45"
          >
            Transmit a signal
            <SendIcon />
          </button>
        </div>
      </div>
      </div>
          {/* //  */}
      {/* Walking pose: the baby crosses the screen at mid height, outside the layout flow so the greeting keeps
          the full width, and walks out of sight past the right edge. */}
      <div className="pointer-events-none absolute top-24 bottom-[150px] left-6 z-10 flex items-center max-sm:top-20 max-sm:bottom-[140px]">
        <AlienBaby
          ref={walkerRef}
          walking
          className={`w-40 md:w-56 ${phase === 'walk' ? '' : 'invisible'}`}
        />
      </div>

      {/* Peek pose: tilted, half past the top right corner of the viewport. The box is as wide as the
          viewport (not the centred section) so "right edge" is the screen's edge, and it clips the half
          that sticks out so the page never scrolls sideways. It slides in when the walk ends and owns the
          shared head name until the head flies to the scroll cue. */}
      <div className="pointer-events-none absolute top-4 left-1/2 z-10 flex w-screen -translate-x-1/2 justify-end overflow-x-clip sm:top-6">
        <AlienBaby
          shared={phase === 'peek'}
          className={`w-40 -rotate-15 transition-[translate,opacity] duration-500 ease-out md:w-56 ${
            phase === 'peek' ? 'translate-x-1/2 opacity-100' : phase === 'done' ? 'invisible translate-x-1/2' : 'translate-x-full opacity-0'
          }`}
        />
      </div>

      <button
        type="button"
        ref={cueRef}
        onClick={onNext}
        disabled={locked}
        aria-label="Scroll to about section"
        className="absolute cursor-pointer border-0 bg-transparent p-0 bottom-6 left-1/2 flex w-max max-w-full -translate-x-1/2 flex-col items-center gap-1 text-accent"
      >
        {/* Landing spot for the baby alien's head (shared element transition). */}
        <span
          className="block"
          style={{ viewTransitionName: phase === 'done' ? 'alien-head' : undefined, visibility: phase === 'done' ? 'visible' : 'hidden' }}
        >
          <AlienHead className="h-12 w-auto" />
        </span>
        <span className="cue-extra text-xs tracking-wide text-muted">Curious to know more? Come on down</span>
        <ScrollChevrons className="cue-extra h-6 w-6" />
      </button>
    </section>
  )
}
