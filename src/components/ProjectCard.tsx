import { trackEvent } from '../services/analytics'

import { useState } from 'react'
import type { CSSProperties } from 'react'
import { motion } from 'motion/react'

import {
  Activity,
  Workflow,
  ShieldCheck,
  FlaskConical,
  ShoppingCart,
  Smartphone,
  ArrowUpRight,
  Code2,
  ChevronDown,
  PlayCircle,
  Check,
} from 'lucide-react'

import type { Project } from '../data/projects'

interface ProjectCardProps {
  project: Project
}

const projectIcons = {
  pulse: Activity,
  'nexa-hr': Workflow,
  drift: ShieldCheck,
  'uat-billing': FlaskConical,
  'qa-ecommerce': ShoppingCart,
  'cp-todo': Smartphone,
}

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false)
  const [showVideo, setShowVideo] = useState(false)

  const ProjectIcon =
    projectIcons[project.id as keyof typeof projectIcons] || Code2

  const cardStyle = {
    '--project-accent': project.accent,
  } as CSSProperties

  const detailsId = `${project.id}-details`

  return (
    <motion.article
      className={`project-card ${
        project.featured ? 'project-card-featured' : ''
      }`}
      style={cardStyle}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5 }}
    >
      <div className="project-card-header">
        <div className="project-index">
          <span>{project.number} /</span>
          {project.category.toUpperCase()}
        </div>

        <div className="project-icon">
          <ProjectIcon size={24} aria-hidden="true" />
        </div>
      </div>

      <div className="project-visual">
        {project.imageUrl ? (
          <img
            src={project.imageUrl}
            alt={`${project.name} application interface`}
            loading="lazy"
          />
        ) : (
          <div
            className="project-visual-placeholder"
            aria-hidden="true"
          >
            <div className="project-visual-grid" />

            <div className="project-visual-orbit" />

            <ProjectIcon
              size={64}
              className="project-visual-icon"
              strokeWidth={1.2}
            />

            <span className="project-visual-label">
              {project.name.toUpperCase()} // {project.number}
            </span>
          </div>
        )}
      </div>

      <div className="project-card-content">
        <h3 className="project-name">
          {project.name}
        </h3>

        <p className="project-subtitle">
          {project.subtitle}
        </p>

        <p className="project-description">
          {project.description}
        </p>

        <ul
          className="project-technologies"
          aria-label="Technologies used"
        >
          {project.technologies.map((technology) => (
            <li
              key={technology}
              className="project-tech-tag"
            >
              {technology}
            </li>
          ))}
        </ul>

        <div className="project-details">
          <button
            type="button"
            className="project-details-toggle"
            aria-expanded={expanded}
            aria-controls={detailsId}
            onClick={() => {
              if (!expanded) {
                trackEvent('project_expand', {
                  project_id: project.id,
                })
              }
              setExpanded(!expanded)
            }}
          >
            <span>Engineering highlights</span>

            <ChevronDown
              size={16}
              className={expanded ? 'is-expanded' : ''}
              aria-hidden="true"
            />
          </button>

          <div id={detailsId} hidden={!expanded}>
            <ul className="project-highlights">
              {project.highlights.map((highlight) => (
                <li key={highlight}>
                  <Check size={14} aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {project.videoUrl && (
          <div className="project-video-section">
            <button
              type="button"
              className="project-video-button"
              aria-expanded={showVideo}
              aria-controls={`${project.id}-video`}
              onClick={() => setShowVideo(!showVideo)}
            >
              <PlayCircle size={19} aria-hidden="true" />
              {showVideo
                ? 'Hide Application Demo'
                : 'Watch Application Demo'}
              <ChevronDown
                size={16}
                aria-hidden="true"
              />
            </button>

            <div
              id={`${project.id}-video`}
              hidden={!showVideo}
            >
              {showVideo && (
                <div className="project-video-container">
                  <video
                    onPlay={() => {
                      trackEvent('nexa_demo_play', {
                        project_id: project.id,
                      })
                    }}
                    controls
                    playsInline
                    preload="metadata"
                    aria-label={`${project.name} application demonstration`}
                  >
                    <source
                      src={project.videoUrl}
                      type="video/mp4"
                    />
                    Your browser does not support video playback.
                  </video>
                  <p className="project-video-caption">
                    Recorded demonstration of the original
                    ServiceNow application.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {(project.repositoryUrl || project.demoUrl) && (
          <div className="project-card-actions">
            {project.repositoryUrl && (
              <a
                href={project.repositoryUrl}
                onClick={() => trackEvent('repository_click', {
                  project_id: project.id,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                <Code2 size={16} aria-hidden="true" />
                Source code
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                onClick={() => trackEvent('pulse_launch', {
                  source: 'project_card',
                })}
                target={
                  project.demoUrl.startsWith('#')
                    ? undefined
                    : '_blank'
                }
                rel={
                  project.demoUrl.startsWith('#')
                    ? undefined
                    : 'noopener noreferrer'
                }
                className="project-link project-demo-link"
              >
                {project.demoLabel || 'View demo'}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  )
}
