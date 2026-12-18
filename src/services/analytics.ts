const MEASUREMENT_ID = 'G-9QRT2F32X9'
const CONSENT_KEY = 'cp-analytics-consent'

type AnalyticsValue = string | number | boolean
type AnalyticsParameters = Record<string, AnalyticsValue>

export type AnalyticsConsent =
  | 'granted'
  | 'denied'
  | 'unset'

type AnalyticsWindow = Window & {
  dataLayer?: unknown[]
  gtag?: (...args: unknown[]) => void
  [key: `ga-disable-${string}`]: boolean | undefined
}

let initialized = false

function getAnalyticsWindow(): AnalyticsWindow {
  return window as unknown as AnalyticsWindow
}

function isProductionDomain(): boolean {
  return (
    import.meta.env.PROD &&
    window.location.hostname ===
      'charellpeterkin1.github.io'
  )
}

export function getAnalyticsConsent(): AnalyticsConsent {
  try {
    const value = localStorage.getItem(CONSENT_KEY)

    if (value === 'granted' || value === 'denied') {
      return value
    }
  } catch {
    // Analytics remains disabled if storage is unavailable.
  }

  return 'unset'
}

function clearAnalyticsCookies(): void {
  const cookies = document.cookie.split(';')

  for (const cookie of cookies) {
    const name = cookie.split('=')[0].trim()

    if (name === '_ga' || name.startsWith('_ga_')) {
      document.cookie =
        `${name}=; Max-Age=0; path=/`

      document.cookie =
        `${name}=; Max-Age=0; path=/; domain=${window.location.hostname}`
    }
  }
}

export function initializeAnalytics(): void {
  if (
    initialized ||
    !isProductionDomain() ||
    getAnalyticsConsent() !== 'granted'
  ) {
    return
  }

  try {
    const analyticsWindow = getAnalyticsWindow()

    analyticsWindow[`ga-disable-${MEASUREMENT_ID}`] = false

    analyticsWindow.dataLayer =
      analyticsWindow.dataLayer || []

    // Preserve Google's conventional gtag command format.
    analyticsWindow.gtag = function () {
      // eslint-disable-next-line prefer-rest-params
      analyticsWindow.dataLayer?.push(arguments)
    }

    analyticsWindow.gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    })

    analyticsWindow.gtag('js', new Date())

    analyticsWindow.gtag('config', MEASUREMENT_ID, {
      send_page_view: true,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_domain: 'none',
      cookie_flags: 'SameSite=Lax;Secure',
      page_location:
        window.location.origin + window.location.pathname,
    })

    const script = document.createElement('script')

    script.async = true
    script.src =
      `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`

    script.id = 'portfolio-google-analytics'

    document.head.appendChild(script)

    initialized = true
  } catch {
    // Analytics must never interrupt portfolio functionality.
  }
}

export function setAnalyticsConsent(
  consent: 'granted' | 'denied'
): void {
  try {
    localStorage.setItem(CONSENT_KEY, consent)
  } catch {
    if (consent === 'granted') return
  }

  const analyticsWindow = getAnalyticsWindow()

  if (consent === 'granted') {
    initializeAnalytics()
    return
  }

  analyticsWindow[`ga-disable-${MEASUREMENT_ID}`] = true

  clearAnalyticsCookies()

  if (initialized) {
    window.location.reload()
  }
}

export function trackEvent(
  eventName: string,
  parameters: AnalyticsParameters = {}
): void {
  if (
    !initialized ||
    !isProductionDomain() ||
    getAnalyticsConsent() !== 'granted'
  ) {
    return
  }

  try {
    getAnalyticsWindow().gtag?.(
      'event',
      eventName,
      parameters
    )
  } catch {
    // Tracking failures must not affect application behavior.
  }
}