import { BackToTop } from '@/components/BackToTop'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { Page } from '@/components/Page'
import { PageDots } from '@/components/PageDots'
import { PAGES } from '@/data/pages'
import { usePager } from '@/hooks/usePager'

export default function App() {
  const { scrollerRef, active, seen, go } = usePager()

  return (
    <div className="relative h-svh overflow-hidden">
      <main ref={scrollerRef} tabIndex={-1} className="spa-scroll absolute inset-0 overflow-x-hidden overflow-y-auto">
        <Hero scrollerRef={scrollerRef} onNext={() => go(1)} onMissions={() => go(3)} onContact={() => go(PAGES.length - 1)} />
        {/* Pages 2 to 7 are placeholders until their content lands. */}
        {PAGES.slice(1).map((_, k) => (
          <Page key={k + 1} index={k + 1} seen={seen.includes(k + 1)} />
        ))}
      </main>
      <Header active={active} go={go} />
      <PageDots active={active} go={go} />
      <BackToTop visible={active >= 2} onClick={() => go(0)} />
    </div>
  )
}
