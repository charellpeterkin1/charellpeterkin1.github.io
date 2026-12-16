
import type { CSSProperties } from 'react'
import { motion } from 'motion/react'

import {
  BriefcaseBusiness,
  GraduationCap,
  CalendarDays,
  MapPin,
  Database,
  Layers,
  ShieldCheck,
  Workflow,
  Check,
  ArrowUpRight,
  Code2,
} from 'lucide-react'

import { experience } from '../data/experience'

import type {
  Experience as ExperienceItem,
} from '../data/experience'

import '../styles/Experience.css'

const professionalIcons = {
  g3ms: Database,
  particle3: Layers,
  fema: ShieldCheck,
}

const careerMetrics = [
  {
    value: '20+',
    label: 'Workflows validated',
    description: 'Application quality assurance',
    icon: Workflow,
    accent: '#c4b5fd',
  },
  {
    value: '100+',
    label: 'Products supported',
    description: 'Digital production operations',
    icon: Layers,
    accent: '#22d3ee',
  },
  {
    value: 'MongoDB',
    label: 'Database support',
    description: 'Record relationships & integrity',
    icon: Database,
    accent: '#4ade80',
  },
]

function TechnologyTags({
  technologies,
}: {
  technologies: string[]
}) {
  return (
    <ul
      className="experience-technologies"
      aria-label="Technical skills"
    >
      {technologies.map((technology) => (
        <li key={technology}>
          {technology}
        </li>
      ))}
    </ul>
  )
}

function ProfessionalCard({
  item,
}: {
  item: ExperienceItem
}) {
  const Icon =
    professionalIcons[
      item.id as keyof typeof professionalIcons
    ] ?? BriefcaseBusiness

  const accentStyle = {
    '--experience-accent': item.accent,
  } as CSSProperties

  return (
    <motion.article
      className="experience-timeline-item"
      style={accentStyle}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4 }}
    >
      <div
        className="experience-timeline-marker"
        aria-hidden="true"
      >
        <Icon size={21} />
      </div>

      <div
        className={`experience-card ${
          item.featured
            ? 'experience-card-featured'
            : ''
        }`}
      >
        <div className="experience-card-header">

          <span className="experience-category">
            {item.featured
              ? 'Featured Technical Experience'
              : 'Professional Experience'}
          </span>

          <span className="experience-period">
            <CalendarDays
              size={14}
              aria-hidden="true"
            />
            {item.period}
          </span>

        </div>

        <div className="experience-identity">
          <h3>{item.organization}</h3>

          <p className="experience-role">
            {item.role}
          </p>

          {item.location && (
            <p className="experience-location">
              <MapPin
                size={14}
                aria-hidden="true"
              />
              {item.location}
            </p>
          )}
        </div>

        <p className="experience-description">
          {item.description}
        </p>

        {item.metrics && (
          <div className="experience-impact-grid">
            {item.metrics.map((metric) => (
              <div
                className="experience-impact-metric"
                key={metric.label}
              >
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        )}

        <div className="experience-contributions">

          <h4>Key Contributions</h4>

          <ul className="experience-highlights">
            {item.highlights.map((highlight) => (
              <li key={highlight}>
                <Check
                  size={16}
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

        </div>

        {item.brands && (
          <div className="experience-brands">
            <span className="experience-small-label">
              SELECTED PROJECT BRANDS
            </span>

            <div className="experience-brand-list">
              {item.brands.map((brand) => (
                <span key={brand}>
                  {brand}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="experience-card-footer">
          <span className="experience-small-label">
            TECHNOLOGIES & COMPETENCIES
          </span>

          <TechnologyTags
            technologies={item.technologies}
          />
        </div>

      </div>
    </motion.article>
  )
}

function EducationCard({
  item,
}: {
  item: ExperienceItem
}) {
  const accentStyle = {
    '--experience-accent': item.accent,
  } as CSSProperties

  return (
    <motion.article
      className="experience-education-card"
      style={accentStyle}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
    >
      <div className="experience-education-header">

        <div className="experience-education-icon">
          <GraduationCap
            size={21}
            aria-hidden="true"
          />
        </div>

        <span className="experience-period">
          {item.period}
        </span>

      </div>

      <h4>{item.organization}</h4>

      <p className="experience-role">
        {item.role}
      </p>

      <p className="experience-education-description">
        {item.description}
      </p>

      <TechnologyTags
        technologies={item.technologies}
      />

      {item.organizationUrl && (
        <a
          className="experience-external-link"
          href={item.organizationUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn More
          <ArrowUpRight size={14} />
        </a>
      )}

    </motion.article>
  )
}

export default function Experience() {
  const professionalExperience =
    experience.filter(
      (item) => item.category === 'professional',
    )

  const technicalEducation =
    experience.filter(
      (item) => item.category === 'education',
    )

  return (
    <section
      id="experience"
      className="experience-section"
      aria-labelledby="experience-heading"
    >
      <div className="section-container">

        <motion.div
          className="experience-intro"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-eyebrow">
            CAREER / PROFESSIONAL JOURNEY
          </p>

          <h2
            id="experience-heading"
            className="section-title"
          >
            Professional{' '}
            <span className="experience-gradient">
              Experience.
            </span>
          </h2>

          <p className="section-description">
            A multidisciplinary technology background
            spanning application quality assurance,
            database integrity, digital production,
            and enterprise application development.
          </p>
        </motion.div>

        <div className="experience-stats">
          {careerMetrics.map((metric) => {
            const Icon = metric.icon

            return (
              <div
                className="experience-stat"
                key={metric.label}
                style={{
                  '--experience-accent':
                    metric.accent,
                } as CSSProperties}
              >
                <Icon
                  size={27}
                  aria-hidden="true"
                />

                <div>
                  <strong className="experience-stat-value">
                    {metric.value}
                  </strong>

                  <span className="experience-stat-label">
                    {metric.label}
                  </span>

                  <p className="experience-stat-description">
                    {metric.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="experience-subheading">
          <BriefcaseBusiness
            size={20}
            aria-hidden="true"
          />
          <h3>Career History</h3>
          <span>
            {professionalExperience.length} roles
          </span>
        </div>

        <div className="experience-timeline">
          {professionalExperience.map((item) => (
            <ProfessionalCard
              key={item.id}
              item={item}
            />
          ))}
        </div>

        <div className="experience-education-section">

          <div className="experience-education-intro">

            <p className="section-eyebrow">
              CONTINUOUS PROFESSIONAL DEVELOPMENT
            </p>

            <h3>
              Technical Education
              <span className="experience-gradient">
                {' '}& Development.
              </span>
            </h3>

            <p>
              Specialized technical training and
              academic development supporting my
              progression into enterprise application
              development and software engineering.
            </p>

          </div>

          <div className="experience-education-grid">
            {technicalEducation.map((item) => (
              <EducationCard
                key={item.id}
                item={item}
              />
            ))}
          </div>

        </div>

        <div className="experience-endnote">
          <Code2
            size={19}
            aria-hidden="true"
          />

          <span>
            Combining professional experience with
            continuous technical development to build
            reliable, thoughtful enterprise solutions.
          </span>
        </div>

      </div>
    </section>
  )
}
