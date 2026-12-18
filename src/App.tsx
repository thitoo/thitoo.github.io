import { About } from '@/components/About'
import { BackToTop } from '@/components/BackToTop'
// import { Contact } from '@/components/Contact'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { Logs } from '@/components/Logs'
import { Missions } from '@/components/Missions'
import { PageDots } from '@/components/PageDots'
import { Path } from '@/components/Path'
import { Toolkit } from '@/components/Toolkit'
import { PAGES } from '@/data/pages'
import { usePager } from '@/hooks/usePager'

export default function App() {
  const { scrollerRef, active, seen, go } = usePager()

  return (
    <div className="relative h-svh overflow-hidden">
      <main ref={scrollerRef} tabIndex={-1} className="spa-scroll absolute inset-0 overflow-x-hidden overflow-y-auto">
        <Hero scrollerRef={scrollerRef} onNext={() => go(1)} onMissions={() => go(3)} onContact={() => go(PAGES.length - 1)} />
        <About seen={seen.includes(1)} />
        <Toolkit seen={seen.includes(2)} />
        <Missions seen={seen.includes(3)} />
        <Path seen={seen.includes(4)} />
        <Logs seen={seen.includes(5)} />
        {/* <Contact seen={seen.includes(6)} /> */}
      </main>
      <Header active={active} go={go} />
      <PageDots active={active} go={go} />
      <BackToTop visible={active >= 2} onClick={() => go(0)} />
    </div>
  )
}
