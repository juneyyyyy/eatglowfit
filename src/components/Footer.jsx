import portrait from '../assets/arthi.jpg'
import { Instagram, YouTube, Facebook, LinkedIn } from './Icons'

function Footer() {
  const pin = new URLSearchParams({
    url: window.location.origin + window.location.pathname,
    media: new URL(portrait, window.location.origin).href,
    description: 'EatGlowFit with Arthi | Indian nutrition and online fitness coaching',
  })
  return (
    <footer className="footer">
      <div className="footer-content">
        <img src="/logo.png" alt="Eat Glow Fit with Arthi" className="footer-logo" />
        <p className="footer-tagline">
          Eat better. Glow from within. Get fit.
        </p>
        <div className="footer-socials">
          <a href="https://www.instagram.com/eatglowfit.arthi" target="_blank" rel="noopener noreferrer" className="footer-social-icon" aria-label="Instagram">
            <Instagram size={20} /> Instagram
          </a>
          <a href={'https://www.pinterest.com/pin/create/button/?' + pin} target="_blank" rel="noopener noreferrer" className="footer-social-icon">
            Save to Pinterest ↗
          </a>
          <a href="https://www.youtube.com/@eatglowfit_arthi" target="_blank" rel="noopener noreferrer" className="footer-social-icon" aria-label="YouTube">
            <YouTube size={20} />
          </a>
          <a href="https://www.facebook.com/profile.php?id=61557344499892" target="_blank" rel="noopener noreferrer" className="footer-social-icon" aria-label="Facebook">
            <Facebook size={20} />
          </a>
          <a href="https://www.linkedin.com/company/eatglowfit-arthi/" target="_blank" rel="noopener noreferrer" className="footer-social-icon" aria-label="LinkedIn">
            <LinkedIn size={20} />
          </a>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Eat Glow Fit with Arthi. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
