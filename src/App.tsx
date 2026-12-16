
import { MotionConfig } from 'motion/react'

import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import Projects from './sections/Projects'
import About from './sections/About'
import Skills from './sections/Skills'
import Certifications from './sections/Certifications'
import Experience from './sections/Experience'

import './App.css'

const upcomingSections = [
  {
    id: 'contact',
    number: '06',
    eyebrow: 'ESTABLISH CONNECTION',
    title: "Let's build something.",
    description:
      'Open to opportunities, technical collaborations, and meaningful conversations.',
  },
]

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">

        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">

          <Hero />

          <Projects />

          <About />

          <Skills />

          <Certifications />

          <Experience />

           {upcomingSections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="section-placeholder"
            >
              <div className="section-container">

                <div className="section-eyebrow">
                  <span>{section.number} /</span>
                  {section.eyebrow}
                </div>

                <h2 className="section-title">
                  {section.title}
                </h2>

                <p className="section-description">
                  {section.description}
                </p>

                <div className="development-status">
                  <span className="development-dot" />
                  MODULE IN DEVELOPMENT
                </div>

              </div>
            </section>
          ))}

        </main>

        <footer className="app-footer">
          <div className="footer-container">

            <div className="footer-brand">
              CP<span>.</span>
            </div>

            <p>
              Designed and engineered by Charell Peterkin.
            </p>

            <span className="footer-copyright">
              © {new Date().getFullYear()}
            </span>

          </div>
        </footer>

      </div>
    </MotionConfig>
  )
}

export default App
