import React, { useState, useEffect } from 'react'
import './Navbar.css'

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experiences', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'work', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

const Navbar = ({ theme, toggleTheme }) => {
  const [activeSection, setActiveSection] = useState('home')
  const [sticky, setSticky] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 20)

      const scrollPos = window.scrollY + 140
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const section = document.getElementById(NAV_ITEMS[i].id)
        if (section && section.offsetTop <= scrollPos) {
          setActiveSection(NAV_ITEMS[i].id)
          break
        }
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleNavClick = (id) => {
    setActiveSection(id)
    setMobileOpen(false)
  }

  return (
    <header className={`navbar ${sticky ? 'navbar-sticky' : ''}`}>
      <div className="navbar-inner">
        <a
          href="#home"
          className="logo-text"
          onClick={() => handleNavClick('home')}
        >
          <span className="logo-mark">RB</span>
          <span>Riya Bansal</span>
        </a>

        <nav aria-label="Primary navigation">
          <ul className={`nav-menu ${mobileOpen ? 'open' : ''}`}>
            <li className="nav-mobile-header">
              <span className="nav-mobile-title">Menu</span>
              <button
                type="button"
                className="nav-mob-close"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </li>

            {NAV_ITEMS.map((item) => (
              <li
                key={item.id}
                className={activeSection === item.id ? 'active' : ''}
              >
                <a
                  href={`#${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                >
                  {item.label}
                </a>
              </li>
            ))}

            <li className="nav-mobile-cta">
              <a
                href="#contact"
                className="nav-connect-mobile"
                onClick={() => handleNavClick('contact')}
              >
                Let&apos;s Talk
              </a>
            </li>
          </ul>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-switch"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            <span className={`theme-chip ${theme === 'light' ? 'active' : ''}`} aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2" />
                <path d="M12 20v2" />
                <path d="m4.93 4.93 1.41 1.41" />
                <path d="m17.66 17.66 1.41 1.41" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="m6.34 17.66-1.41 1.41" />
                <path d="m19.07 4.93-1.41 1.41" />
              </svg>
            </span>
            <span className={`theme-chip ${theme === 'dark' ? 'active' : ''}`} aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            </span>
          </button>

          <a href="#contact" className="nav-connect">
            Let&apos;s Talk
          </a>

          <button
            type="button"
            className="nav-mob-open"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
          >
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="nav-backdrop"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}
    </header>
  )
}

export default Navbar
