import { MotionConfig } from 'framer-motion'
import { About } from './components/About'
import { ContactCTA } from './components/ContactCTA'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Stats } from './components/Stats'
import { Timeline } from './components/Timeline'
import { Toolkit } from './components/Toolkit'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <div className="flex min-h-screen flex-col overflow-x-clip">
        <Header />
        <main id="main" className="flex-grow">
          <Hero />
          <Stats />
          <About />
          <Toolkit />
          <Projects />
          <Timeline />
          <ContactCTA />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
