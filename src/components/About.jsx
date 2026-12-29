import arthiPhoto from '../assets/arthi-yellow.jpeg'
import parkPhoto from '../assets/arthi-park.jpeg'

function About({ onNavigate }) {
  return (
    <section id="about" className="about">
      <div className="about-story">
        <div className="about-opening">
          <h1>About Me</h1>
          <p className="about-intro">
            Hi! I’m <strong>Arthi Geetha Sundar</strong>—founder of EatGlowFit, engineer by profession,
            health coach by passion, and mom of two teenage boys and two cats. 🐾
          </p>
          <p>
            I dedicate my coaching practice to my mom, <strong>Geetha</strong>. My journey started at 23,
            when I was diagnosed with PCOS and insulin resistance. Even with the limited resources
            available at that time, I managed to bring it under control holistically through diet,
            exercise, and a complete lifestyle change.
          </p>
          <p>
            Protecting my health has always been deeply personal. With my dad developing diabetes
            at 28 and undergoing heart bypass surgery at 50, diabetes and heart disease run strong
            in my family.
          </p>
          <p>
            Then came the completely unexpected: my mom was diagnosed with Stage 4
            breast cancer at 52—the very first person in her generation—and fought bravely for 7
            years before passing away.
          </p>
        </div>
        <figure className="about-portrait">
          <img src={arthiPhoto} alt="Arthi Geetha Sundar" />
          <figcaption className="about-signature">Arthi <span>Geetha Sundar</span></figcaption>
        </figure>
        <img className="about-park" src={parkPhoto} alt="Arthi and a woman smiling together by a swing in a park" loading="lazy" width="518" height="641" />
        <div className="about-bio">
          <p>
            Knowing that my PCOS and insulin resistance already put me
            at higher risk, and seeing that health challenges aren't just about family history,
            I take my health seriously and am deeply passionate about spreading awareness.
          </p>
          <p>
            When stress and busy mom-life caused my insulin resistance to flare up again in 2020,
            hiring my own health coach changed everything. With weekly accountability and nutrition
            tailored to my body, I lost <strong>50 lbs in 9 months</strong>—and have maintained it ever since. 💪
          </p>
          <p>
            Inspired by how vital a coach's support truly is, I earned an <strong>18-month diploma
            in nutrition and fitness</strong>. Over the past 4 years, I’ve helped 300+ women, men,
            and couples across the USA, Canada, and India reset their health through 1:1 coaching.
          </p>
        </div>
      </div>
      <div className="about-coaching">
        <p>
          Sustainable fat loss isn’t about eating less and exercising more—it’s about supporting
          the systems that drive your metabolism, hormones, and mindset.
        </p>
        <p>
          Today, I help busy women,
          moms, and families navigate weight gain, low energy, and metabolic shifts through:
        </p>
        <ul>
          <li>
            <strong>Personalized, family-friendly weekly meal plans:</strong> Built around your
            schedule and family meals so you never have to cook separate dishes.
          </li>
          <li>
            <strong>Tailored home workout guidance:</strong> Practical movement plans and optional
            live form coaching that fit real life.
          </li>
          <li>
            <strong>Deep, judgment-free emotional support:</strong> Confidential weekly coaching
            calls focused on the mental and behavioral blocks holding you back—not just meal plans.
          </li>
        </ul>
        <p>
          <strong>Coach first, never an influencer:</strong> no brand deals, just science-backed
          facts, real experience, and lasting consistency. Explore my coaching programs or book
          your free, zero-pressure clarity call below! 👇
        </p>
        <div className="about-actions">
          <a className="btn btn-primary" href="/packages" onClick={onNavigate}>
            Explore Coaching Programs
          </a>
          <a className="btn btn-outline" href="https://calendly.com/glow-fit-with-me/30min"
            target="_blank" rel="noopener noreferrer">
            Book a Free Clarity Call
          </a>
        </div>
      </div>
      <div className="about-details">
        <p>🌱 Fat Loss | Metabolic Health | Hormone Health | Fitness</p>
        <p>📍 USA (100% Virtual Coaching Worldwide)</p>
      </div>
    </section>
  )
}

export default About
