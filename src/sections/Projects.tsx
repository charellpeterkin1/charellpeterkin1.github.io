
import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Layers3 } from 'lucide-react'

import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'
import type { ProjectCategory } from '../data/projects'
import '../styles/Projects.css'

type ProjectFilter = 'All Projects' | ProjectCategory

const categories: ProjectFilter[] = [
  'All Projects',
  'Enterprise Applications',
  'AI Engineering',
  'Quality Engineering',
  'Application Development',
]

export default function Projects() {
  const [activeCategory, setActiveCategory] =
    useState<ProjectFilter>('All Projects')

  const filteredProjects = projects.filter(
    (project) =>
      activeCategory === 'All Projects' ||
      project.category === activeCategory,
  )

  return (
    <section
      id="projects"
      className="projects-section"
      aria-labelledby="projects-heading"
    >
      <div className="section-container">

        <motion.div
          className="projects-intro"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="section-eyebrow">
            <span>01 /</span>
            SELECTED WORK
          </div>

          <h2
            id="projects-heading"
            className="section-title"
          >
            Engineering in{' '}
            <span className="projects-title-accent">
              action.
            </span>
          </h2>

          <p className="section-description">
            A collection of enterprise applications,
            intelligent automation, software development,
            and quality engineering projects that demonstrate
            my approach to solving real-world technical
            challenges.
          </p>
        </motion.div>

        <div className="projects-toolbar">

          <div
            className="project-filters"
            role="group"
            aria-label="Filter projects by category"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`project-filter ${
                  activeCategory === category
                    ? 'project-filter-active'
                    : ''
                }`}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div
            className="projects-count"
            role="status"
            aria-live="polite"
            aria-atomic="true"
          >
            <Layers3 size={16} aria-hidden="true" />

            <span>
              {String(filteredProjects.length).padStart(2, '0')}
              {' / '}
              {String(projects.length).padStart(2, '0')}
              {' PROJECTS'}
            </span>
          </div>

        </div>

        <motion.div
          layout
          className="projects-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                className={`project-grid-item ${
                  project.featured
                    ? 'project-grid-item-featured'
                    : ''
                }`}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="projects-endnote">
          <span className="projects-endnote-line" />
          CONTINUOUSLY BUILDING. CONTINUOUSLY LEARNING.
          <span className="projects-endnote-line" />
        </div>

      </div>
    </section>
  )
}
