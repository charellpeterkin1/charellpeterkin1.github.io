import { trackEvent } from '../services/analytics'

import { motion } from 'motion/react'
import {
  ArrowUpRight,
  ArrowDown,
  Download,
  MapPin,
  GitBranch,
  BriefcaseBusiness,
  Code2,
  ShieldCheck,
  Layers3,
} from 'lucide-react'

import ParticleNetwork from '../components/ParticleNetwork'
import {
  resumeUrl,
  resumeFilename,
} from '../data/contact'

import '../styles/Hero.css'

const metrics = [
  { value: '05+', label: 'Years in technology' },
  { value: 'CSA', label: 'ServiceNow certified' },
  { value: '03', label: 'Micro-certifications' },
  { value: '∞', label: 'Continuous innovation' },
]

const capabilities = [
  { icon: Code2, label: 'Application Development' },
  { icon: Layers3, label: 'Enterprise Platforms' },
  { icon: ShieldCheck, label: 'Quality Engineering' },
]

export default function Hero() {
  return (
    <section id="home" className="hero">

      <div className="hero-grid-background" />
      <div className="hero-ambient-glow" />

      <div className="hero-container">

        <div className="hero-main">

          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >

            <div className="availability-badge">
              <span className="status-dot" />
              AVAILABLE FOR OPPORTUNITIES
            </div>

            <div className="hero-eyebrow">
              <span className="eyebrow-line" />
              HELLO WORLD, I'M
            </div>

            <h1 className="hero-name">
              Charell
              <br />
              Peterkin<span>.</span>
            </h1>

            <motion.h2
              className="hero-headline"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.25,
              }}
            >
              Engineering beyond
              <br />
              the interface.
            </motion.h2>

          <p className="hero-description">
            ServiceNow Certified System Administrator and
            application developer focused on enterprise
            technology, software engineering, intelligent
            automation, and system integrations. I transform
            complex technical challenges into scalable,
            reliable, and intuitive digital solutions.
          </p>

            <div className="hero-capabilities">
              {capabilities.map(({ icon: Icon, label }) => (
                <div className="capability" key={label}>
                  <Icon size={14} />
                  <span>{label}</span>
                </div>
              ))}
            </div>

            <div className="hero-actions">

              <motion.a
                  href="#engineering-lab"
                  onClick={() => trackEvent('pulse_launch', {
                    source: 'hero',
                  })}
                  className="hero-primary-button"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
              >
               Launch PULSE Command Center
              <ArrowUpRight size={19} />
              </motion.a>

                <motion.a
                  href="#projects"
                  className="hero-secondary-button"
                   whileHover={{ y: -3 }}
                   whileTap={{ scale: 0.98 }}
                >
                   Explore my work
                  <ArrowDown size={17} />
                  </motion.a>

            
              <motion.a
                href={resumeUrl}
                download={resumeFilename}
                className="hero-secondary-button hero-resume-button"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
              >
                Download Resume
                <Download size={17} aria-hidden="true" />
              </motion.a>

            </div>

            <div className="hero-meta">

              <div className="hero-location">
                <MapPin size={15} />
                New York City, NY
              </div>

              <span className="hero-meta-divider" />

              <a
                href="https://github.com/charellpeterkin1"
                onClick={() => trackEvent('repository_click', {
                  source: 'hero',
                  destination: 'github_profile',
                })}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="hero-social"
              >
                <GitBranch size={19} />
              </a>

              <a
                href="#contact"
                onClick={() => trackEvent('contact_section_open', {
                  source: 'hero',
                })}
                aria-label="Professional networking information"
                className="hero-social"
              >
                <BriefcaseBusiness size={19} />
              </a>

            </div>

          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 1.2,
              delay: 0.2,
            }}
          >

            <div className="visual-corner top-left" />
            <div className="visual-corner top-right" />
            <div className="visual-corner bottom-left" />
            <div className="visual-corner bottom-right" />

            <div className="visual-top-label">
              <span className="visual-status-dot" />
              DIGITAL IDENTITY // 001
            </div>

            <div className="particle-wrapper">
              <ParticleNetwork />
            </div>

            <div className="visual-label visual-label-left">
              <span>01 / PLATFORM</span>
              <strong>ServiceNow</strong>
            </div>

            <div className="visual-label visual-label-right">
              <span>02 / ENGINEERING</span>
              <strong>Full Stack</strong>
            </div>

            <div className="visual-bottom-label">
              <span>SYSTEM ONLINE</span>
              <span>NYC // USA</span>
            </div>

          </motion.div>

        </div>

        <motion.div
          className="hero-metrics"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.5,
          }}
        >
          {metrics.map((metric, index) => (
            <div className="hero-metric" key={metric.label}>
              <span className="metric-index">
                0{index + 1} /
              </span>

              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          ))}
        </motion.div>

        <a href="#projects" className="hero-scroll">
          <span className="scroll-line" />
          SCROLL TO EXPLORE
          <ArrowDown size={13} />
        </a>

      </div>
    </section>
  )
}
