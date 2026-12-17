import { About } from '@/components/About'
// import { Contact } from '@/components/Contact'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
// import { Projects } from '@/components/Projects'

export default function App() {
  return (
    <>
      <Header />
      <main className="overflow-x-clip">
        <Hero />
        <About />
        {/* <Projects /> */}
      </main>
      {/* <Contact /> */}
    </>
  )
}
