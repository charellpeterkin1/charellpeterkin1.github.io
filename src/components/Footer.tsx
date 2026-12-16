
import {
  ArrowUp,
  ArrowUpRight,
  Code2,
} from 'lucide-react'

import {
  contactProfile,
  contactMethods,
} from '../data/contact'

import '../styles/Footer.css'

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Work', href: '#projects' },
  { label: 'Engineering Lab', href: '#engineering-lab' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = contactMethods.filter(
    (method) =>
      method.href.trim().length > 0 &&
      method.id !== 'resume'
  )

  function scrollToTop() {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'instant' : 'smooth',
    })
  }

  return (
    <footer className="portfolio-footer">

      <div className="footer-container">

        <div className="footer-main">

          <div className="footer-brand">

            <a
              href="#home"
              className="footer-logo"
              aria-label="Return to home"
            >
              {contactProfile.initials}
              <span>.</span>
            </a>

            <h3>{contactProfile.name}</h3>

            <p>
              Designed and engineered with purpose.
            </p>

            <div className="footer-engineering-label">
              <Code2 size={15} aria-hidden="true" />
              Built with curiosity. Driven by innovation.
            </div>

          </div>

          <nav
            className="footer-navigation"
            aria-label="Footer navigation"
          >
            <h4>Explore</h4>

            <ul>
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-social">

            <h4>Connect</h4>

            <ul>
              {socialLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    target={
                      link.external
                        ? '_blank'
                        : undefined
                    }
                    rel={
                      link.external
                        ? 'noopener noreferrer'
                        : undefined
                    }
                  >
                    {link.label}

                    <ArrowUpRight
                      size={13}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>

          </div>

          <button
            type="button"
            className="footer-back-to-top"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUp size={20} aria-hidden="true" />
          </button>

        </div>

        <div className="footer-bottom">

          <p>
            © {currentYear} {contactProfile.name}.
            All rights reserved.
          </p>

          <p className="footer-tech-stack">
            React
            <span>·</span>
            TypeScript
            <span>·</span>
            Vite
          </p>

        </div>

      </div>

    </footer>
  )
}
