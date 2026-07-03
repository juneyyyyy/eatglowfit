function Hero({ onNavigate }) {
  return (
    <section id="hero" className="hero">
      <div className="hero-overlay" />
      <div className="hero-content">
        <img src="/logo.png" alt="Eat Glow Fit with Arthi" className="hero-logo" />
        <p className="hero-kicker">Certified Nutrition & Fitness Coach</p>
        <h1>12-Week Coaching For Real-Life Weight Loss</h1>
        <p className="hero-description">
          Personalized meal planning, accountability, habit coaching, and workout
          guidance for busy Indian women, couples, friends, and families.
        </p>
        <ul className="hero-highlights">
          <li>Custom plans built around cultural foods and your schedule</li>
          <li>Weekly check-ins, coaching calls, and WhatsApp support</li>
          <li>Simple, sustainable structure for losing 15 to 20 lbs</li>
        </ul>
        <div className="hero-buttons">
          <a href="https://calendly.com/glow-fit-with-me/30min" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Book a Free Clarity Call
          </a>
          <button className="btn btn-secondary" onClick={() => onNavigate('/packages')}>
            Explore Packages
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero
