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

  const navigate = (path) => {
    onNavigate(path)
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
        <button className="header-brand" onClick={() => navigate('/')}>
          <img src="/logo.png" alt="Eat Glow Fit with Arthi" className="navbar-logo" />
          <span>Eat Glow Fit With Arthi</span>
        </button>
        <button className="header-profile" onClick={() => navigate('/contact')} aria-label="Contact Eat Glow Fit">
          <span></span>
        </button>
      </div>
      <nav className="navbar" aria-label="Primary navigation">
      <button
        className={`menu-toggle ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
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
            <button
              className={currentPath === path ? 'active' : undefined}
              aria-current={currentPath === path ? 'page' : undefined}
              onClick={() => navigate(path)}
            >
              {label}
            </button>
          </li>
        ))}
      </ul>
      </nav>
    </header>
  )
}

export default Navbar
