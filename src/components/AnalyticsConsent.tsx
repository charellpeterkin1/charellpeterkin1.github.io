import { useEffect, useState } from 'react'
import { ShieldCheck, X } from 'lucide-react'

import {
  getAnalyticsConsent,
  initializeAnalytics,
  setAnalyticsConsent,
} from '../services/analytics'

import type {
  AnalyticsConsent as ConsentStatus,
} from '../services/analytics'

import '../styles/AnalyticsConsent.css'

export default function AnalyticsConsent() {
  const [consent, setConsent] =
    useState<ConsentStatus>(getAnalyticsConsent)

  const [isOpen, setIsOpen] =
    useState(() => getAnalyticsConsent() === 'unset')

  const [showDetails, setShowDetails] = useState(false)

  useEffect(() => {
    if (consent === 'granted') {
      initializeAnalytics()
    }
  }, [consent])

  function handleConsent(value: 'granted' | 'denied') {
    setAnalyticsConsent(value)
    setConsent(getAnalyticsConsent())
    setIsOpen(false)
    setShowDetails(false)
  }

  return (
    <aside
      className="analytics-privacy"
      aria-label="Website privacy settings"
    >
      {isOpen ? (
        <section
          className="analytics-consent-panel"
          aria-labelledby="analytics-consent-title"
        >
          <div className="analytics-consent-header">
            <ShieldCheck size={23} aria-hidden="true" />

            <h2 id="analytics-consent-title">
              Privacy &amp; Analytics
            </h2>

            <button
              type="button"
              className="analytics-close"
              aria-label="Close privacy settings"
              onClick={() => setIsOpen(false)}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <p>
            I use optional Google Analytics to understand
            how visitors interact with my engineering
            portfolio. Analytics is disabled unless you
            accept. Your choice will not affect website
            functionality.
          </p>

          <button
            type="button"
            className="analytics-details-toggle"
            aria-expanded={showDetails}
            aria-controls="analytics-privacy-details"
            onClick={() => setShowDetails(!showDetails)}
          >
            {showDetails
              ? 'Hide privacy information'
              : 'Privacy information'}
          </button>

          {showDetails && (
            <div
              id="analytics-privacy-details"
              className="analytics-privacy-details"
            >
              <p>
                If enabled, Google Analytics may process
                device information, approximate location,
                referral sources, page views, cookies,
                and website interaction events.
              </p>

              <p>
                Analytics is used to evaluate portfolio
                performance and visitor engagement.
                Advertising personalization is disabled.
              </p>

              <p>
                Your preference is stored locally in your
                browser. You can change your choice at
                any time using Privacy settings.
              </p>

              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Privacy Policy
              </a>
            </div>
          )}

          <div className="analytics-consent-actions">
            <button
              type="button"
              onClick={() => handleConsent('denied')}
            >
              Decline
            </button>

            <button
              type="button"
              onClick={() => handleConsent('granted')}
            >
              Accept analytics
            </button>
          </div>

          <span className="analytics-consent-status">
            Analytics preference: {
              consent === 'granted'
                ? 'Enabled'
                : consent === 'denied'
                  ? 'Disabled'
                  : 'Not selected'
            }
          </span>
        </section>
      ) : (
        <button
          type="button"
          className="analytics-settings-button"
          onClick={() => setIsOpen(true)}
        >
          <ShieldCheck size={16} aria-hidden="true" />
          Privacy settings
        </button>
      )}
    </aside>
  )
}
