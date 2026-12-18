
import { motion } from 'motion/react'
import type { CSSProperties } from 'react'

import {
  ShieldCheck,
  BookOpen,
  CalendarClock,
  Target,
  Award,
  ArrowUpRight,
  FileText,
} from 'lucide-react'

import {
  certifications,
  certificationStatusLabels,
} from '../data/certifications'

import type {
  Certification,
  CertificationStatus,
} from '../data/certifications'

import '../styles/Certifications.css'

const statusIcons = {
  earned: ShieldCheck,
  'in-progress': BookOpen,
  scheduled: CalendarClock,
  planned: Target,
}

const statusColors: Record<CertificationStatus, string> = {
  earned: '#4ade80',
  'in-progress': '#fbbf24',
  scheduled: '#22d3ee',
  planned: '#a1aabd',
}

function CertificationCard({
  certification,
}: {
  certification: Certification
}) {
  const StatusIcon = statusIcons[certification.status]

  const cardStyle = {
    '--credential-accent': statusColors[certification.status],
  } as CSSProperties

  return (
    <motion.article
      className="credential-card"
      style={cardStyle}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="credential-header">

        <div className="credential-emblem">
          {certification.badgeUrl &&
          certification.status === 'earned' ? (
            <img
              src={certification.badgeUrl}
              alt={`${certification.name} certification badge`}
              loading="lazy"
            />
          ) : (
            <>
              <StatusIcon size={30} aria-hidden="true" />
              <span>{certification.abbreviation}</span>
            </>
          )}
        </div>

        <div className="credential-identity">
          <span className="credential-issuer">
            {certification.issuer}
          </span>

          <h3>{certification.name}</h3>

          <div className="credential-status">
            <StatusIcon size={14} aria-hidden="true" />

            <span>
              {certificationStatusLabels[certification.status]}
            </span>

            {certification.earnedDate && (
              <span>· {certification.earnedDate}</span>
            )}
          </div>
        </div>

      </div>

      <p className="credential-description">
        {certification.description}
      </p>

      <div className="credential-competencies">
        <span className="credential-competencies-label">
          {certification.status === 'earned'
            ? 'CORE COMPETENCIES'
            : 'CURRENT STUDY AREAS'}
        </span>

        <ul className="credential-tags">
          {certification.competencies.map((competency) => (
            <li key={competency}>{competency}</li>
          ))}
        </ul>
      </div>

      <div className="credential-footer">

        {certification.status === 'earned' &&
          certification.certificateUrl && (
            <a
              href={certification.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="credential-link credential-certificate-link"
              aria-label={`View ${certification.name} certificate (PDF)`}
            >
              <FileText size={16} aria-hidden="true" />
              View Certificate
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}


        {certification.status === 'earned' &&
          certification.credentialUrl && (
            <a
              href={certification.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="credential-link"
            >
              Verify credential
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}

        {certification.status === 'earned' &&
          !certification.credentialUrl && (
            <span className="credential-footer-label">
              <Award size={16} aria-hidden="true" />
              {certification.category === 'micro-certification'
                ? 'MICRO-CERTIFICATION'
                : 'PROFESSIONAL CERTIFICATION'}
            </span>
          )}

        {certification.status === 'in-progress' && (
          <span className="credential-footer-label">
            <BookOpen size={16} aria-hidden="true" />
            EXAM PREPARATION UNDERWAY
          </span>
        )}

        {certification.status === 'scheduled' && (
          <span className="credential-footer-label">
            <CalendarClock size={16} aria-hidden="true" />
            {certification.examDate
              ? `EXAM: ${certification.examDate}`
              : 'EXAM SCHEDULED'}
          </span>
        )}

        {certification.status === 'planned' && (
          <span className="credential-footer-label">
            <Target size={16} aria-hidden="true" />
            FUTURE LEARNING GOAL
          </span>
        )}

      </div>
    </motion.article>
  )
}

export default function Certifications() {
 const earned = certifications.filter(
  (credential) =>
    credential.status === 'earned' &&
    credential.category === 'professional'
)

const microCertifications = certifications.filter(
  (credential) =>
    credential.status === 'earned' &&
    credential.category === 'micro-certification'
)

  const inProgress = certifications.filter(
    (credential) =>
      credential.status === 'in-progress' ||
      credential.status === 'scheduled'
  )

  const planned = certifications.filter(
    (credential) => credential.status === 'planned'
  )

  const groups = [
    {
      id: 'earned',
      title: 'Earned Credentials',
      label: '01 / PROFESSIONAL ACHIEVEMENTS',
      items: earned,
    },
    {
      id: 'micro-certifications',
      title: 'Micro-certifications',
      label: '02 / SPECIALIZED KNOWLEDGE',
      items: microCertifications,
    },
    {
      id: 'in-progress',
      title: 'Certifications in Progress',
      label: '03 / ACTIVE LEARNING',
      items: inProgress,
    },
    {
      id: 'planned',
      title: 'Future Certifications',
      label: '04 / LEARNING ROADMAP',
      items: planned,
    },
  ]

  return (
    <section
      id="certifications"
      className="certifications-section"
      aria-labelledby="certifications-heading"
    >
      <div className="section-container">

        <motion.div
          className="certifications-intro"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="section-eyebrow">
            <span>04 /</span>
            PROFESSIONAL CREDENTIALS
          </div>

          <h2
            id="certifications-heading"
            className="section-title"
          >
            Never stop{' '}
            <span className="certifications-title-accent">
              learning.
            </span>
          </h2>

          <p className="section-description">
            A commitment to technical excellence,
            continuous learning, and professional growth
            through industry-recognized certifications.
          </p>
        </motion.div>

        
<div className="certification-stats">

  <div className="certification-stat">
    <ShieldCheck
      size={24}
      aria-hidden="true"
      className="earned-stat-icon"
    />

    <div>
      <span className="certification-stat-value">
        {String(earned.length).padStart(2, '0')}
      </span>

      <span className="certification-stat-label">
        MAINLINE CERTIFICATIONS
      </span>
    </div>
  </div>

  <div className="certification-stat">
    <Award
      size={24}
      aria-hidden="true"
      className="micro-stat-icon"
    />

    <div>
      <span className="certification-stat-value">
        {String(microCertifications.length).padStart(2, '0')}
      </span>

      <span className="certification-stat-label">
        MICRO-CERTIFICATIONS
      </span>
    </div>
  </div>

  <div className="certification-stat">
    <BookOpen
      size={24}
      aria-hidden="true"
      className="progress-stat-icon"
    />

    <div>
      <span className="certification-stat-value">
        {String(inProgress.length).padStart(2, '0')}
      </span>

      <span className="certification-stat-label">
        CERTIFICATIONS IN PROGRESS
      </span>
    </div>
  </div>

</div>

        <div className="certification-groups">
          {groups
            .filter((group) => group.items.length > 0)
            .map((group) => (
              <div
                className="certification-group"
                key={group.id}
              >
                <div className="certification-group-heading">
                  <span>{group.label}</span>
                  <h3>{group.title}</h3>
                </div>

                <div className={`certification-grid certification-grid--${group.id}`}>
                  {group.items.map((certification) => (
                    <CertificationCard
                      key={certification.id}
                      certification={certification}
                    />
                  ))}
                </div>
              </div>
            ))}
        </div>

        <div className="certifications-endnote">
          <BookOpen size={16} aria-hidden="true" />
          CONTINUOUS LEARNING. CONTINUOUS GROWTH.
        </div>

      </div>
    </section>
  )
}
