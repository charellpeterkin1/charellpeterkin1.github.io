
import { useState } from 'react'
import type { CSSProperties } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import {
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  ChevronDown,
  CalendarDays,
  ArrowUpRight,
  Check,
  Layers,
} from 'lucide-react'

import {
  experience,
  experienceCategoryLabels,
} from '../data/experience'

import type {
  Experience as ExperienceItem,
  ExperienceCategory,
} from '../data/experience'

import '../styles/Experience.css'

type ExperienceFilter = 'all' | ExperienceCategory

const categoryIcons = {
  professional: BriefcaseBusiness,
  project: Code2,
  education: GraduationCap,
}

const filters: {
  id: ExperienceFilter
  label: string
}[] = [
  { id: 'all', label: 'All Experience' },
  { id: 'professional', label: 'Professional' },
  { id: 'project', label: 'Engineering Projects' },
  { id: 'education', label: 'Technical Education' },
]

function ExperienceCard({
  item,
}: {
  item: ExperienceItem
}) {
  const [expanded, setExpanded] = useState(false)

  const Icon = categoryIcons[item.category]

  const accentStyle = {
    '--experience-accent': item.accent,
  } as CSSProperties

  return (
    <motion.article
      className="experience-timeline-item"
      style={accentStyle}
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3 }}
    >
      <div
        className="experience-timeline-marker"
        aria-hidden="true"
      >
        <Icon size={20} />
      </div>

      <div className="experience-card">

        <div className="experience-card-header">

          <span className="experience-category">
            {experienceCategoryLabels[item.category]}
          </span>

          <span className="experience-period">
            <CalendarDays size={14} aria-hidden="true" />
            {item.period}
          </span>

        </div>

        <div className="experience-identity">

          <h3>{item.organization}</h3>

          <p className="experience-role">
            {item.role}
          </p>

        </div>

        <p className="experience-description">
          {item.description}
        </p>

        <ul
          className="experience-technologies"
          aria-label="Technologies"
        >
          {item.technologies.map((technology) => (
            <li key={technology}>
              {technology}
            </li>
          ))}
        </ul>

        <div className="experience-card-footer">

          <button
            type="button"
            className="experience-expand-button"
            aria-expanded={expanded}
            aria-controls={`experience-details-${item.id}`}
            onClick={() => setExpanded(!expanded)}
          >
            <span>
              Technical Accomplishments
            </span>

            <motion.span
              animate={{
                rotate: expanded ? 180 : 0,
              }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown
                size={18}
                aria-hidden="true"
              />
            </motion.span>

          </button>

          <div
            id={`experience-details-${item.id}`}
            hidden={!expanded}
          >
            <ul className="experience-highlights">

              {item.highlights.map((highlight) => (
                <li key={highlight}>
                  <Check
                    size={15}
                    aria-hidden="true"
                  />

                  <span>{highlight}</span>
                </li>
              ))}

            </ul>
          </div>

          {item.organizationUrl && (
            <a
              className="experience-external-link"
              href={item.organizationUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Learn More

              <ArrowUpRight
                size={15}
                aria-hidden="true"
              />
            </a>
          )}

        </div>

      </div>
    </motion.article>
  )
}

export default function Experience() {
  const [activeFilter, setActiveFilter] =
    useState<ExperienceFilter>('all')

  const availableFilters = filters.filter(
    (filter) =>
      filter.id === 'all' ||
      experience.some(
        (item) => item.category === filter.id
      )
  )

  const filteredExperience =
    activeFilter === 'all'
      ? experience
      : experience.filter(
          (item) => item.category === activeFilter
        )

  const projectCount = experience.filter(
    (item) => item.category === 'project'
  ).length

  const educationCount = experience.filter(
    (item) => item.category === 'education'
  ).length

  const professionalCount = experience.filter(
    (item) => item.category === 'professional'
  ).length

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
            05 / PROFESSIONAL JOURNEY
          </p>

          <h2
            id="experience-heading"
            className="section-title"
          >
            Experience that{' '}
            <span className="experience-gradient">
              shapes innovation.
            </span>
          </h2>

          <p className="section-description">
            A journey through enterprise technology,
            software engineering, application development,
            and continuous professional growth.
          </p>

        </motion.div>

        <div className="experience-stats">

          {professionalCount > 0 && (
            <div className="experience-stat">
              <BriefcaseBusiness
                size={24}
                aria-hidden="true"
              />

              <div>
                <span className="experience-stat-value">
                  {String(professionalCount).padStart(2, '0')}
                </span>

                <span className="experience-stat-label">
                  Professional Roles
                </span>
              </div>
            </div>
          )}

          <div className="experience-stat">
            <Code2 size={24} aria-hidden="true" />

            <div>
              <span className="experience-stat-value">
                {String(projectCount).padStart(2, '0')}
              </span>

              <span className="experience-stat-label">
                Featured Engineering Projects
              </span>
            </div>
          </div>

          <div className="experience-stat">
            <GraduationCap
              size={24}
              aria-hidden="true"
            />

            <div>
              <span className="experience-stat-value">
                {String(educationCount).padStart(2, '0')}
              </span>

              <span className="experience-stat-label">
                Technical Learning Programs
              </span>
            </div>
          </div>

        </div>

        <div className="experience-toolbar">

          <div
            className="experience-filters"
            role="group"
            aria-label="Filter experience"
          >
            {availableFilters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className={`experience-filter ${
                  activeFilter === filter.id
                    ? 'active'
                    : ''
                }`}
                aria-pressed={
                  activeFilter === filter.id
                }
                onClick={() =>
                  setActiveFilter(filter.id)
                }
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div
            className="experience-result-count"
            aria-live="polite"
          >
            <Layers size={16} aria-hidden="true" />

            {filteredExperience.length}{' '}
            {filteredExperience.length === 1
              ? 'experience'
              : 'experiences'}
          </div>

        </div>

        <motion.div
          className="experience-timeline"
          layout
        >
          <AnimatePresence initial={false}>
            {filteredExperience.map((item) => (
              <ExperienceCard
                key={item.id}
                item={item}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="experience-endnote">
          <span
            className="experience-status-dot"
            aria-hidden="true"
          />

          Continuously learning. Building with purpose.
          Engineering what comes next.
        </div>

      </div>
    </section>
  )
}
