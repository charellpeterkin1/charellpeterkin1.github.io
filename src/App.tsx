import { lazy, Suspense } from 'react'
import { MotionConfig } from 'motion/react'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AnalyticsConsent from './components/AnalyticsConsent'

import Hero from './sections/Hero'
import Projects from './sections/Projects'
import About from './sections/About'
import Skills from './sections/Skills'
import Certifications from './sections/Certifications'
import Experience from './sections/Experience'
import Contact from './sections/Contact'

import './App.css'

const EngineeringLab = lazy(
  () => import('./sections/EngineeringLab')
)

function EngineeringLabFallback() {
  return (
    <section
      id="engineering-lab"
      className="engineering-lab-fallback"
      aria-busy="true"
      aria-label="Loading PULSE Command Center"
    >
      <div className="lab-loading-indicator" aria-hidden="true" />

      <span className="lab-loading-label">
        SYSTEM INITIALIZATION
      </span>

      <h2>Initializing PULSE Command Center</h2>

      <p role="status">
        Loading enterprise simulation modules...
      </p>
    </section>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />

      <main>
        <Hero />
        <Projects />

        <Suspense fallback={<EngineeringLabFallback />}>
          <EngineeringLab />
        </Suspense>

        <About />
        <Skills />
        <Certifications />
        <Experience />
        <Contact />
      </main>

      <Footer />
      <AnalyticsConsent />
    </MotionConfig>
  )
}
