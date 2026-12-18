import { trackEvent } from '../services/analytics'

import type { CSSProperties } from 'react'
import { motion } from 'motion/react'
import {
  Mail,
  Network,
  Code2,
  Download,
  ArrowUpRight,
  MapPin,
  BriefcaseBusiness,
  Layers,
  Radio,
  Terminal,
} from 'lucide-react'

import {
  contactProfile,
  contactMethods,
  resumeFilename,
} from '../data/contact'

import type {
  ContactMethod,
} from '../data/contact'

import '../styles/Contact.css'

const contactIcons = {
  email: Mail,
  linkedin: Network,
  github: Code2,
  resume: Download,
}

function ContactCard({
  method,
}: {
  method: ContactMethod
}) {
  const Icon = contactIcons[method.id]

  const accentStyle = {
    '--contact-accent': method.accent,
  } as CSSProperties

  return (
    <motion.a
      className="contact-card"
      href={method.href}
      onClick={() => trackEvent('contact_click', {
        contact_method: method.id,
      })}
      download={
        method.id === 'resume'
          ? resumeFilename
          : undefined
      }
      style={accentStyle}
      target={method.external ? '_blank' : undefined}
      rel={
        method.external
          ? 'noopener noreferrer'
          : undefined
      }
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
    >
      <div className="contact-card-header">

        <div className="contact-card-icon">
          <Icon size={24} aria-hidden="true" />
        </div>

        <ArrowUpRight
          size={20}
          className="contact-card-arrow"
          aria-hidden="true"
        />

      </div>

      <h3>{method.label}</h3>

      <p>{method.description}</p>

    </motion.a>
  )
}

export default function Contact() {
  const activeMethods = contactMethods.filter(
    (method) => method.href.trim().length > 0
  )

  const connectionDetails = [
    {
      id: 'location',
      label: 'Location',
      value: contactProfile.location,
      icon: MapPin,
    },
    {
      id: 'preference',
      label: 'Work Preference',
      value: contactProfile.workPreference,
      icon: BriefcaseBusiness,
    },
    {
      id: 'specialization',
      label: 'Specialization',
      value: contactProfile.specialization,
      icon: Layers,
    },
    {
      id: 'availability',
      label: 'Availability',
      value: contactProfile.available
        ? 'Open to opportunities'
        : 'Currently unavailable',
      icon: Radio,
    },
  ]

  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-heading"
    >
      <div className="section-container">

        <motion.div
          className="contact-intro"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-eyebrow">
            06 / ESTABLISH CONNECTION
          </p>

          <h2
            id="contact-heading"
            className="section-title"
          >
            Let's build{' '}
            <span className="contact-gradient">
              something meaningful.
            </span>
          </h2>

          <p className="section-description">
            {contactProfile.introduction}
          </p>

          <div
            className={`contact-availability ${
              contactProfile.available
                ? 'available'
                : 'unavailable'
            }`}
          >
            <span
              className="contact-status-dot"
              aria-hidden="true"
            />

            {contactProfile.available
              ? contactProfile.availabilityLabel
              : 'Currently unavailable'}
          </div>

        </motion.div>

        <div className="contact-layout">

          <div className="contact-methods">

            <div className="contact-subheading">
              <span>01 / COMMUNICATION CHANNELS</span>
              <h3>Connect with me.</h3>
            </div>

            <div className="contact-grid">
              {activeMethods.map((method) => (
                <ContactCard
                  key={method.id}
                  method={method}
                />
              ))}
            </div>

          </div>

          <motion.aside
            className="connection-panel"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            aria-label="Professional connection details"
          >

            <div className="connection-panel-header">

              <Terminal
                size={18}
                aria-hidden="true"
              />

              <span>connection_status.ts</span>

              <div
                className="connection-window-controls"
                aria-hidden="true"
              >
                <span />
                <span />
                <span />
              </div>

            </div>

            <div className="connection-panel-body">

              <p className="connection-comment">
                // Professional connection profile
              </p>

              <div className="connection-details">

                {connectionDetails.map((detail) => {
                  const Icon = detail.icon

                  return (
                    <div
                      className="connection-detail"
                      key={detail.id}
                    >

                      <div className="connection-detail-icon">
                        <Icon
                          size={18}
                          aria-hidden="true"
                        />
                      </div>

                      <div className="connection-detail-content">

                        <span className="connection-detail-label">
                          {detail.label}
                        </span>

                        <span className="connection-detail-value">
                          {detail.value}
                        </span>

                      </div>

                    </div>
                  )
                })}

              </div>

              <div className="connection-panel-footer">

                <span
                  className={`connection-indicator ${
                    contactProfile.available
                      ? 'online'
                      : 'offline'
                  }`}
                  aria-hidden="true"
                />

                <span>
                  {contactProfile.available
                    ? 'Connection ready'
                    : 'Connection unavailable'}
                </span>

              </div>

            </div>

          </motion.aside>

        </div>

        <div className="contact-endnote">
          Technology connects ideas.
          Collaboration turns them into impact.
        </div>

      </div>
    </section>
  )
}
