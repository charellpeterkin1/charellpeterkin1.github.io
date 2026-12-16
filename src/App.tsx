
import { MotionConfig } from 'motion/react'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Hero from './sections/Hero'
import Projects from './sections/Projects'
import EngineeringLab from './sections/EngineeringLab'
import About from './sections/About'
import Skills from './sections/Skills'
import Certifications from './sections/Certifications'
import Experience from './sections/Experience'
import Contact from './sections/Contact'

import './App.css'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />

      <main>
        <Hero />
        <Projects />
        <EngineeringLab />
        <About />
        <Skills />
        <Certifications />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </MotionConfig>
  )
}
