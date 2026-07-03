import arthiPhoto from '../assets/arthi.jpg'

function About() {
  return (
    <section id="about" className="about">
      <div className="section-header">
        <p className="section-label">About Me</p>
        <h2>Meet Arthi</h2>
        <p className="section-subtitle">
          Placeholder copy for now. This section can be updated with Arthi's full
          story, credentials, and coaching philosophy when the final bio is ready.
        </p>
      </div>
      <div className="about-content">
        <div className="about-image">
          <img src={arthiPhoto} alt="Arthi from Eat Glow Fit" className="about-photo" />
        </div>
        <div className="about-text">
          <p>
            Arthi is a certified nutrition and fitness coach helping clients create
            practical, sustainable routines around food, movement, sleep, stress,
            and everyday life.
          </p>
          <p>
            This placeholder section is intentionally simple until the final About
            Me content is written. The design leaves room for a personal story,
            certification details, and a short welcome video.
          </p>
          <div className="about-pills">
            <span className="pill">Nutrition Coaching</span>
            <span className="pill">Habit Support</span>
            <span className="pill">Fitness Guidance</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
