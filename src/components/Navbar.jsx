import { useState } from 'react'

function Navbar({ currentPath, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const navigate = (path) => {
    onNavigate(path)
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <a className="header-brand" href="/">
        <img src="/logo.png" alt="" width="48" height="48" />
        EatGlowFit
      </a>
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
          ['/transformations', 'Client Stories'],
          ['/packages', 'Programs'],
          ['/contact', 'Contact'],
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
      <a className="btn btn-primary" href="https://calendly.com/glow-fit-with-me/30min" target="_blank" rel="noopener noreferrer">Book a free call</a>
    </header>
  )
}

export default Navbar
