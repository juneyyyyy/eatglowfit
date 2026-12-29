import portrait from '../assets/arthi.jpg'

function Hero({ onNavigate }) {
  return (
    <section className="hero">
      <div>
        <p className="section-label">Online nutrition & fitness coaching</p>
        <h1>Indian food. <br />Everyday fitness. <br /><em>Your rhythm.</em></h1>
        <p className="hero-description">
          Keep the dal, rice and family dinners. Build a meal plan and a workout
          routine around your life, with personal coaching from Arthi.
        </p>
        <div className="hero-buttons">
          <button className="btn btn-primary" onClick={() => onNavigate('/packages')}>Explore programs →</button>
          <a href="/about">Meet Arthi</a>
        </div>
      </div>
      <figure>
        <img src={portrait} alt="Arthi Geetha Sundar, founder of EatGlowFit" fetchPriority="high" />
        <figcaption>Arthi Geetha Sundar <span>Nutrition & fitness coach</span></figcaption>
      </figure>
      <div className="coaching-notes">
        <div><h2>Familiar meals</h2><p>Plan around the Indian dishes you already cook and share at home.</p></div>
        <div><h2>Movement at home</h2><p>Fit strength and movement into a busy day with guided workouts.</p></div>
        <div><h2>Weekly support</h2><p>Stay connected with check-ins and WhatsApp support across the US and India.</p></div>
      </div>
    </section>
  )
}

export default Hero
