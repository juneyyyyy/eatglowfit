import { useState, useEffect } from 'react'
import { Facebook, Instagram, YouTube } from './Icons'

function Navbar({ currentPath, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navigate = (event) => {
    onNavigate(event)
    setMenuOpen(false)
  }

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-top">
        <div className="header-socials" aria-label="Social links">
          <a href="https://www.facebook.com/profile.php?id=61557344499892" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <Facebook size={18} />
          </a>
          <a href="https://www.instagram.com/eatglowfit.arthi" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <Instagram size={18} />
          </a>
          <a href="https://www.youtube.com/@eatglowfit_arthi" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
            <YouTube size={18} />
          </a>
        </div>
        <a className="header-brand" href="/" onClick={navigate}>
          <img src="/logo.png" alt="Eat Glow Fit with Arthi" className="navbar-logo" />
          <span>Eat Glow Fit With Arthi</span>
        </a>
        <a className="header-profile" href="/contact" onClick={navigate} aria-label="Contact Eat Glow Fit">
          <span></span>
        </a>
      </div>
      <nav className="navbar" aria-label="Primary navigation">
      <button
        className={`menu-toggle ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu" aria-expanded={menuOpen}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
      <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {[
          ['/', 'Home'],
          ['/about', 'About Me'],
          ['/transformations', 'Client Transformations'],
          ['/packages', 'Packages/Rates'],
          ['/contact', 'Subscribe/Contact Us'],
        ].map(([path, label]) => (
          <li key={path}>
            <a
              className={currentPath === path ? 'active' : undefined}
              aria-current={currentPath === path ? 'page' : undefined}
              href={path} onClick={navigate}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
      </nav>
    </header>
  )
}

export default Navbar
