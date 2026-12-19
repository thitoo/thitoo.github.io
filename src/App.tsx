import { useState } from 'react'
import { About } from '@/components/About'
import { BackToTop } from '@/components/BackToTop'
import { Contact } from '@/components/Contact'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { Logs } from '@/components/Logs'
import { Missions } from '@/components/Missions'
import { PageDots } from '@/components/PageDots'
import { Path } from '@/components/Path'
import { Toolkit } from '@/components/Toolkit'
import { PAGES } from '@/data/pages'
import { usePager } from '@/hooks/usePager'
import { prefersReducedMotion } from '@/lib/motion'

export default function App() {
  // The Baby Alien intro blocks scrolling and navigation while it plays (never under reduced motion).
  const [introLocked, setIntroLocked] = useState(() => !prefersReducedMotion())
  const { scrollerRef, active, seen, go } = usePager(introLocked)

  return (
    <div className="relative h-svh overflow-hidden">
      <main ref={scrollerRef} tabIndex={-1} className="spa-scroll absolute inset-0 overflow-x-hidden overflow-y-auto">
        <Hero scrollerRef={scrollerRef} onNext={() => go(1)} onMissions={() => go(3)} onContact={() => go(PAGES.length - 1)} onLockChange={setIntroLocked} />
        <About seen={seen.includes(1)} />
        <Toolkit seen={seen.includes(2)} />
        <Missions seen={seen.includes(3)} />
        <Path seen={seen.includes(4)} />
        <Logs seen={seen.includes(5)} />
        <Contact seen={seen.includes(6)} />
      </main>
      <Header active={active} go={go} locked={introLocked} />
      <PageDots active={active} go={go} locked={introLocked} />
      <BackToTop visible={active >= 2} onClick={() => go(0)} />
    </div>
  )
}
