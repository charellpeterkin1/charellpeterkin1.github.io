
import { MotionConfig } from 'motion/react'

import Navbar from './components/Navbar'
import Hero from './sections/Hero'

import './App.css'

const upcomingSections = [
  {
    id: 'projects',
    number: '01',
    eyebrow: 'SELECTED WORK',
    title: 'Engineering in action.',
    description:
      'Enterprise applications, intelligent automation, software development, and quality engineering.',
  },
  {
    id: 'about',
    number: '02',
    eyebrow: 'BEHIND THE CODE',
    title: 'The engineer behind the interface.',
    description:
      'Curiosity, technical precision, and a passion for solving complex problems through technology.',
  },
  {
    id: 'skills',
    number: '03',
    eyebrow: 'TECHNICAL ARSENAL',
    title: 'Built with purpose.',
    description:
      'A multidisciplinary toolkit spanning enterprise platforms, programming, databases, automation, and testing.',
  },
  {
    id: 'certifications',
    number: '04',
    eyebrow: 'PROFESSIONAL CREDENTIALS',
    title: 'Never stop learning.',
    description:
      'Industry certifications and continuous technical development.',
  },
  {
    id: 'contact',
    number: '05',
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
