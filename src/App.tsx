import { useLayoutEffect } from 'react'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Impact } from './components/Impact'
import { Work } from './components/Work'
import { Experience } from './components/Experience'
import { Stack } from './components/Stack'
import { Education } from './components/Education'
import { Contact } from './components/Contact'

function App() {
  // A link like /#work from a case study arrives before React has drawn the section, so the
  // browser can't scroll to it. Run it again once the fonts are in, since they change the layout.
  useLayoutEffect(() => {
    const [visit] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
    if (!location.hash || visit?.type !== 'navigate') return
    const jump = () => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    jump()
    document.fonts.ready.then(jump)
  }, [])

  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Impact />
        <Experience />
        <Work />
        <Stack />
        <Education />
      </main>
      <Contact />
    </>
  )
}

export default App
