
import { motion } from 'motion/react'

import {
  Terminal,
  Layers,
  Code2,
  Database,
  ShieldCheck,
  MapPin,
  Brain,
  Target,
  BookOpen,
} from 'lucide-react'
import '../styles/About.css'

const engineeringDomains = [
  {
    icon: Layers,
    title: 'Enterprise Platforms',
    description: 'ServiceNow development and workflow automation',
  },
  {
    icon: Code2,
    title: 'Software Engineering',
    description: 'Application development and system integrations',
  },
  {
    icon: Database,
    title: 'Data & Systems',
    description: 'Database operations and data integrity',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Engineering',
    description: 'Software testing and test automation',
  },
]

const engineeringPrinciples = [
  {
    number: '01',
    icon: Brain,
    title: 'Analytical Thinking',
    description:
      'Understanding the problem before designing the solution. I approach technical challenges with curiosity, logic, and attention to detail.',
  },
  {
    number: '02',
    icon: Target,
    title: 'Purposeful Engineering',
    description:
      'Building solutions with intention, balancing functionality, maintainability, reliability, and the needs of the people using them.',
  },
  {
    number: '03',
    icon: BookOpen,
    title: 'Continuous Learning',
    description:
      'Remaining curious, embracing unfamiliar technologies, and continuously expanding my technical capabilities through hands-on development.',
  },
]

export default function About() {
  return (
    <section
      id="about"
      className="about-section"
      aria-labelledby="about-heading"
    >
      <div className="section-container">

        <motion.div
          className="about-intro"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="section-eyebrow">
            <span>02 /</span>
            BEHIND THE CODE
          </div>

          <h2
            id="about-heading"
            className="section-title"
          >
            The engineer behind{' '}
            <span className="about-title-accent">
              the interface.
            </span>
          </h2>
        </motion.div>

        <div className="about-grid">

          <motion.div
            className="about-narrative"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="about-narrative-label">
              <span className="about-status-dot" />
              THE HUMAN SIDE OF ENGINEERING
            </div>

            <h3 className="about-headline">
              Curiosity drives me.
              <br />
              Engineering gives it direction.
            </h3>

            <div className="about-biography">
              <p>
                I'm Charell Peterkin, a technology professional
                with five years of experience spanning software
                development, enterprise technology, database
                operations, and quality engineering.
              </p>

              <p>
                What draws me to technology is the opportunity
                to understand how things work and discover how
                they can work better. I enjoy breaking down
                complex problems, connecting technical concepts,
                and developing solutions that are both
                functional and intuitive.
              </p>

              <p>
                As a ServiceNow Certified System Administrator,
                I bring a multidisciplinary perspective to
                enterprise application development, workflow
                automation, system integrations, and software
                quality. My background allows me to approach
                development with an understanding of the entire
                application lifecycle, from implementation
                to validation.
              </p>

              <p>
                I believe good engineering extends beyond
                writing code. It requires thoughtful decisions,
                adaptability, accountability, and a genuine
                commitment to building technology that serves
                a meaningful purpose.
              </p>
            </div>

            <div className="about-signature">
              <span className="about-signature-line" />

              <div>
                <span className="about-signature-name">
                  Charell Peterkin
                </span>

                <span className="about-signature-role">
                  TECHNOLOGY PROFESSIONAL & DEVELOPER
                </span>
              </div>
            </div>
          </motion.div>

          <motion.aside
            className="about-profile"
            aria-labelledby="profile-heading"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="about-profile-header">
              <div className="about-profile-heading">
                <Terminal size={18} aria-hidden="true" />

                <h3 id="profile-heading">
                  ENGINEER_PROFILE
                </h3>
              </div>

              <div
                className="about-terminal-controls"
                aria-hidden="true"
              >
                <span />
                <span />
                <span />
              </div>
            </div>

            <div className="about-profile-body">

              <div className="about-experience-stat">
                <span className="about-stat-label">
                  PROFESSIONAL EXPERIENCE
                </span>

                <div className="about-stat-value">
                  5<span>+</span>
                </div>

                <p>Years in technology</p>
              </div>

              <div className="about-domain-list">
                {engineeringDomains.map((domain) => {
                  const DomainIcon = domain.icon

                  return (
                    <div
                      className="about-domain"
                      key={domain.title}
                    >
                      <div className="about-domain-icon">
                        <DomainIcon
                          size={21}
                          aria-hidden="true"
                        />
                      </div>

                      <div>
                        <h4>{domain.title}</h4>
                        <p>{domain.description}</p>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="about-profile-location">
                <MapPin size={16} aria-hidden="true" />
                <span>New York City, USA</span>
              </div>

            </div>

            <div className="about-profile-footer">
              <span className="about-status-dot" />
              OPEN TO NEW OPPORTUNITIES
            </div>
          </motion.aside>

        </div>

        <div className="about-principles">

          <div className="about-principles-heading">
            <span>ENGINEERING PHILOSOPHY</span>
            <h3>How I approach my work.</h3>
          </div>

          <div className="about-principles-grid">
            {engineeringPrinciples.map((principle, index) => {
              const PrincipleIcon = principle.icon

              return (
                <motion.article
                  className="about-principle-card"
                  key={principle.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                >
                  <div className="about-principle-header">
                    <PrincipleIcon
                      size={26}
                      aria-hidden="true"
                    />

                    <span>{principle.number} /</span>
                  </div>

                  <h4>{principle.title}</h4>
                  <p>{principle.description}</p>
                </motion.article>
              )
            })}
          </div>

        </div>

      </div>
    </section>
  )
}
