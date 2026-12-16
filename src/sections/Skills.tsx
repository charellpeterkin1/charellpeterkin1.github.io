
import { motion } from 'motion/react'
import type { CSSProperties } from 'react'

import {
  Layers,
  Code2,
  Monitor,
  Network,
  Database,
  ShieldCheck,
  Terminal,
  ArrowUpRight,
} from 'lucide-react'
import '../styles/Skills.css'

const serviceNowSkills = [
  'GlideRecord',
  'Business Rules',
  'Client Scripts',
  'Script Includes',
  'UI Policies',
  'Flow Designer',
  'Workflow Studio',
  'Scripted REST APIs',
  'Service Catalog',
  'Knowledge Management',
  'Scoped Applications',
  'Decision Tables',
  'ITSM',
  'Roles & Groups',
]

const skillCategories = [
  {
    number: '01',
    title: 'Programming Languages',
    icon: Code2,
    accent: '#22d3ee',
    description:
      'Programming and scripting across application development, automation, and enterprise systems.',
    skills: [
      'JavaScript',
      'TypeScript',
      'Python',
      'Java',
      'Swift',
      'SQL',
    ],
  },
  {
    number: '02',
    title: 'Frontend Development',
    icon: Monitor,
    accent: '#60a5fa',
    description:
      'Responsive, accessible, and interactive user interfaces.',
    skills: [
      'React',
      'HTML5',
      'CSS3',
      'Vite',
      'Motion',
      'Responsive Design',
    ],
  },
  {
    number: '03',
    title: 'Backend & Integration',
    icon: Network,
    accent: '#c084fc',
    description:
      'Application logic, system communication, and API integrations.',
    skills: [
      'Node.js',
      'REST APIs',
      'Postman',
      'Spring',
      'JSON',
    ],
  },
  {
    number: '04',
    title: 'Database & Data Systems',
    icon: Database,
    accent: '#34d399',
    description:
      'Data management, relational structures, and database integrity.',
    skills: [
      'MongoDB',
      'SQL',
      'Data Modeling',
      'Data Integrity',
      'Database Operations',
      'Access Provisioning',
    ],
  },
  {
    number: '05',
    title: 'Quality Engineering',
    icon: ShieldCheck,
    accent: '#fbbf24',
    description:
      'Software validation, automated testing, and application reliability.',
    skills: [
      'Selenium',
      'pytest',
      'WebdriverIO',
      'Appium',
      'UAT',
      'Regression Testing',
      'Functional Testing',
    ],
  },
  {
    number: '06',
    title: 'Development Tools',
    icon: Terminal,
    accent: '#a78bfa',
    description:
      'Development workflows, version control, and technical collaboration.',
    skills: [
      'Git',
      'GitHub',
      'Linux',
      'CLI',
      'VS Code',
      'Jira',
      'Agile',
    ],
  },
]

export default function Skills() {
  return (
    <section
      id="skills"
      className="skills-section"
      aria-labelledby="skills-heading"
    >
      <div className="section-container">

        <motion.div
          className="skills-intro"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="section-eyebrow">
            <span>03 /</span>
            TECHNICAL ARSENAL
          </div>

          <h2
            id="skills-heading"
            className="section-title"
          >
            Built with{' '}
            <span className="skills-title-accent">
              purpose.
            </span>
          </h2>

          <p className="section-description">
            A multidisciplinary technical toolkit spanning
            enterprise platforms, application development,
            data systems, automation, and quality engineering.
          </p>
        </motion.div>

        <motion.article
          className="skills-specialization"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="specialization-header">

            <div className="specialization-identity">
              <div className="specialization-icon">
                <Layers size={32} aria-hidden="true" />
              </div>

              <div>
                <span className="specialization-label">
                  PRIMARY SPECIALIZATION
                </span>

                <h3>ServiceNow</h3>
              </div>
            </div>

            <ArrowUpRight
              className="specialization-arrow"
              size={24}
              aria-hidden="true"
            />

          </div>

          <p className="specialization-description">
            Enterprise application development, platform
            configuration, workflow automation, and system
            integration within the ServiceNow ecosystem.
          </p>

          <ul
            className="skill-tags specialization-tags"
            aria-label="ServiceNow technical skills"
          >
            {serviceNowSkills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>

          <div className="specialization-footer">
            <span className="specialization-status-dot" />
            CERTIFIED SYSTEM ADMINISTRATOR
          </div>

        </motion.article>

        <div className="skills-grid">
          {skillCategories.map((category, index) => {
            const CategoryIcon = category.icon

            const cardStyle = {
              '--skill-accent': category.accent,
            } as CSSProperties

            return (
              <motion.article
                key={category.number}
                className="skill-category"
                style={cardStyle}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: (index % 3) * 0.1,
                }}
              >
                <div className="skill-category-header">

                  <div className="skill-category-icon">
                    <CategoryIcon
                      size={25}
                      aria-hidden="true"
                    />
                  </div>

                  <span className="skill-category-number">
                    {category.number} /
                  </span>

                </div>

                <h3>{category.title}</h3>

                <p className="skill-category-description">
                  {category.description}
                </p>

                <ul
                  className="skill-tags"
                  aria-label={category.title}
                >
                  {category.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>

              </motion.article>
            )
          })}
        </div>

        <div className="skills-endnote">
          <span />
          TECHNOLOGY EVOLVES. SO DO I.
          <span />
        </div>

      </div>
    </section>
  )
}
