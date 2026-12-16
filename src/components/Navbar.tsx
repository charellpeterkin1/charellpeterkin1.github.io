
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import {
  ArrowUpRight,
  Command,
  Menu,
  X,
} from 'lucide-react'

import '../styles/Navbar.css'

const navigationLinks = [
  { label: 'Home', href: '#home', number: '01' },
  { label: 'Work', href: '#projects', number: '02' },
  {
    label: 'Engineering Lab',
    href: '#engineering-lab',
    number: '03',
  },
  { label: 'About', href: '#about', number: '04' },
  { label: 'Skills', href: '#skills', number: '05' },
  {
    label: 'Certifications',
    href: '#certifications',
    number: '06',
  },
  {
    label: 'Experience',
    href: '#experience',
    number: '07',
  },
]

interface NavbarProps {
  onOpenCommandPalette?: () => void
}

export default function Navbar({
  onOpenCommandPalette,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  // Detect scrolling and update the active section.
  useEffect(() => {
    const sections = [
      ...navigationLinks.map((link) =>
        link.href.slice(1)
      ),
      'contact',
    ]

    function handleScroll() {
      setScrolled(window.scrollY > 30)

      const navbar = document.querySelector('.navbar')

      const navbarHeight =
        navbar?.getBoundingClientRect().height ?? 100

      const scrollPadding =
        parseFloat(
          getComputedStyle(document.documentElement)
            .scrollPaddingTop
        ) || 0

      const isAtBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5

      if (isAtBottom) {
        setActiveSection('contact')
        return
      }

      const current = [...sections]
        .reverse()
        .find((id) => {
          const section = document.getElementById(id)

          if (!section) return false

          const scrollMargin =
            parseFloat(
              getComputedStyle(section).scrollMarginTop
            ) || 0

          const offset =
            Math.max(
              navbarHeight,
              scrollPadding + scrollMargin
            ) + 15

          return (
            section.getBoundingClientRect().top <= offset
          )
        })

      setActiveSection(current ?? 'home')
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })

    window.addEventListener('resize', handleScroll)
    window.addEventListener('hashchange', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      window.removeEventListener('hashchange', handleScroll)
    }
  }, [])

  // Allow keyboard users to close the mobile menu.
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  // Close the mobile menu when navigating.
  function handleNavigation(href: string) {
    setActiveSection(href.slice(1))
    setMenuOpen(false)
  }

  return (
    <header
      className={`navbar ${
        scrolled ? 'navbar-scrolled' : ''
      }`}
    >
      <div className="nav-container">

        {/* Personal branding */}
        <a
          href="#home"
          className="brand"
          aria-label="Charell Peterkin home"
          onClick={() => handleNavigation('#home')}
        >
          <span className="brand-symbol">
            CP<span>.</span>
          </span>

          <span className="brand-divider" />

          <span className="brand-caption">
            ENGINEERING
            <br />
            PORTFOLIO
          </span>
        </a>

        {/* Desktop navigation */}
        <nav
          className="nav-links"
          aria-label="Main navigation"
        >
          {navigationLinks.map((link) => {
            const isActive =
              activeSection === link.href.slice(1)

            return (
              <a
                key={link.href}
                href={link.href}
                className={`nav-link ${
                  isActive ? 'nav-link-active' : ''
                }`}
                aria-current={
                  isActive ? 'location' : undefined
                }
                onClick={() =>
                  handleNavigation(link.href)
                }
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        {/* Navigation actions */}
        <div className="nav-actions">

          {onOpenCommandPalette && (
            <button
              type="button"
              className="command-trigger"
              onClick={onOpenCommandPalette}
              aria-label="Open command palette"
            >
              <Command size={13} />
              <span>K</span>
            </button>
          )}

          <a
            href="#contact"
            className={`nav-cta ${
              activeSection === 'contact'
                ? 'nav-cta-active'
                : ''
            }`}
            aria-current={
              activeSection === 'contact'
                ? 'location'
                : undefined
            }
            onClick={() =>
              handleNavigation('#contact')
            }
          >
            Let's connect
            <ArrowUpRight size={15} />
          </a>

          <button
            type="button"
            className="mobile-toggle"
            aria-label={
              menuOpen ? 'Close menu' : 'Open menu'
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() =>
              setMenuOpen((previous) => !previous)
            }
          >
            {menuOpen ? (
              <X size={25} />
            ) : (
              <Menu size={25} />
            )}
          </button>

        </div>
      </div>

      {/* Animated mobile navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
          >
            {navigationLinks.map((link, index) => {
              const isActive =
                activeSection === link.href.slice(1)

              return (
                <motion.a
                  key={link.href}
                  href={link.href}
                  className={`mobile-nav-link ${
                    isActive
                      ? 'mobile-nav-link-active'
                      : ''
                  }`}
                  aria-current={
                    isActive ? 'location' : undefined
                  }
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04 }}
                  onClick={() =>
                    handleNavigation(link.href)
                  }
                >
                  <span className="mobile-link-number">
                    {link.number}
                  </span>

                  <span>{link.label}</span>

                  <ArrowUpRight size={18} />
                </motion.a>
              )
            })}

            <a
              href="#contact"
              className="mobile-contact"
              aria-current={
                activeSection === 'contact'
                  ? 'location'
                  : undefined
              }
              onClick={() =>
                handleNavigation('#contact')
              }
            >
              Let's connect
              <ArrowUpRight size={18} />
            </a>

          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
