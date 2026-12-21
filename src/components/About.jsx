import arthiPhoto from '../assets/arthi.jpg'

function About({ onNavigate }) {
  return (
    <section id="about" className="about">
      <div className="section-header">
        <p className="section-label">About Me</p>
        <h2>Hi! I’m Arthi Geetha Sundar</h2>
        <p className="section-subtitle">I’m the founder of <strong>EatGlowFit</strong>, an engineer by profession, a health coach by passion, and a mom to two teenage boys and two cats. 🐾</p>
      </div>
      <div className="about-content">
        <div className="about-image">
          <img src={arthiPhoto} alt="Arthi" className="about-photo" />
          <strong>Founder, EatGlowFit</strong>
          <p>📍 Based in the USA · 100% virtual coaching worldwide</p>
          <div className="about-pills">
            {['Fat Loss', 'Metabolic Health', 'Hormone Health', 'Fitness'].map(topic => (
              <span key={topic} className="pill">{topic}</span>
            ))}
          </div>
        </div>
        <div className="about-text">
          <h3>My health journey</h3>
          <p>
            I dedicate my coaching practice to my mom, <strong>Geetha</strong>.
            Her seven-year battle with stage IV breast cancer, my dad’s heart bypass
            surgery, my family’s history of diabetes, and my own 20-year journey with
            PCOS and insulin resistance taught me how precious our health truly is.
          </p>
          <p>
            In 2020, amid the stress of life as a busy mom, my insulin resistance
            flared up again. Working with my own health coach changed everything.
            With weekly accountability and nutrition tailored to my body, I lost{' '}
            <strong>50 lbs in 9 months</strong> and have kept the weight off ever since. 💪
          </p>
          <h3>How I became a coach</h3>
          <p>
            Experiencing firsthand how life-changing the right coach can be inspired
            me to complete an <strong>18-month diploma in nutrition and fitness</strong>.
            Over the past four years, I’ve helped <strong>300+ women, men, and couples</strong>{' '}
            across the USA, Canada, and India reset their health through 1:1 coaching.
          </p>
        </div>
      </div>
      <div className="about-coaching about-text">
        <h3>How I can support you</h3>
        <p>
          My approach to sustainable fat loss goes beyond how much you eat and exercise.
          It also takes your metabolism, hormonal health, and mindset into account.
          Today, I help busy women, moms, and families navigate weight gain, low energy,
          and metabolic shifts through three kinds of support.
        </p>
        <ul>
          <li>
            <strong>Personalized, family-friendly weekly meal plans.</strong> I build
            your plan around your schedule and family meals so you don’t have to cook separate dishes.
          </li>
          <li>
            <strong>Tailored home workout guidance.</strong> You’ll get practical movement
            plans that fit your routine, with optional live coaching on your form.
          </li>
          <li>
            <strong>Deep, judgment-free emotional support.</strong> In confidential weekly
            coaching calls, we’ll explore the thoughts and habits that may be holding you back.
          </li>
        </ul>
        <p>
          <strong>Coach first, never an influencer.</strong> I don’t do brand deals.
          My coaching is grounded in science, real experience, and habits you can sustain.
        </p>
        <p>Explore my coaching programs or book a free, zero-pressure clarity call below! 👇</p>
        <div className="about-actions">
          <button className="btn btn-primary" onClick={() => onNavigate('/packages')}>
            Explore Coaching Programs
          </button>
          <a className="btn btn-outline" href="https://calendly.com/glow-fit-with-me/30min"
            target="_blank" rel="noopener noreferrer">
            Book a Free Clarity Call
          </a>
        </div>
      </div>
    </section>
  )
}

export default About
