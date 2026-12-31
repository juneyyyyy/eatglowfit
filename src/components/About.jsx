import arthiPhoto from '../assets/arthi-yellow.jpeg'
import parkPhoto from '../assets/arthi-park.jpeg'

function About({ onNavigate }) {
  return (
    <section id="about" className="about">
      <div className="about-story">
        <div className="about-opening">
          <h1>About Me</h1>
          <p className="about-intro">
            Hi! I'm <strong>Arthi Geetha Sundar</strong>, founder of EATGLOWFIT—an engineer by profession,
            a health coach by passion, a mom of two teenage boys, and a proud cat mom of two. 🐾
          </p>
          <p><em>EATGLOWFIT is dedicated to my mom, Geetha.</em> ❤️</p>
          <p>
            My mom was diagnosed with Stage 4 breast cancer at just 52—the first person in her
            generation to face this diagnosis. She fought bravely for seven years before passing
            away. Watching her go through that journey profoundly changed the way I look at health,
            life, and the importance of taking care of ourselves.
          </p>
        </div>
        <figure className="about-portrait">
          <img src={arthiPhoto} alt="Arthi Geetha Sundar" />
          <figcaption className="about-signature">Arthi <span>Geetha Sundar</span></figcaption>
        </figure>
        <img className="about-park" src={parkPhoto} alt="Arthi and her mother, Geetha, smiling together by a swing in a park" loading="lazy" width="518" height="641" />
        <div className="about-bio">
          <p>
            My own health journey began at 23, when I was diagnosed with PCOS and insulin resistance.
            Despite the limited resources available at the time, I managed to bring my condition under
            control through changes in my diet, exercise, and lifestyle.
          </p>
          <p>
            My family's health history made this even more personal. My dad developed diabetes at 28
            and underwent heart bypass surgery at 50. Diabetes and heart disease have been significant
            health concerns in my family. These experiences made me realise early on how important it
            is to understand our bodies and take an active role in our health.
          </p>
          <p>
            In 2020, the stress and demands of busy mom-life caused my insulin resistance to flare up
            again. This time, I decided to seek professional support and hired my own health coach.
            That decision changed everything. With weekly accountability and nutrition guidance
            tailored to my needs, I lost <strong>50 lbs in nine months</strong>—and have maintained
            that progress ever since. 💪
          </p>
        </div>
      </div>
      <div className="about-coaching">
        <p>
          That experience showed me just how valuable the right support and accountability can be.
          It inspired me to pursue my passion for health and fitness, and I went on to earn an
          <strong> 18-month diploma in nutrition and fitness</strong>.
        </p>
        <p>
          Over the past four years, I've had the privilege of helping more than 300 women, men,
          and couples across the USA, Canada, and India work toward their health and fitness goals
          through personalised 1:1 coaching.
        </p>
        <p>
          Today, my mission is to help others make sustainable changes without extreme diets,
          unrealistic routines or workouts, or a one-size-fits-all approach. I believe lasting
          progress comes from understanding your individual needs, building habits that work
          with your lifestyle, and having the right support along the way.
        </p>
        <p>
          <strong>I'm a coach first, never an influencer.</strong> No brand deals or quick-fix
          promises—just science-informed guidance, real-life experience, and a commitment to
          helping people build healthier, more sustainable lifestyles.
        </p>
        <p>
          <em>This journey is deeply personal to me, and through EATGLOWFIT, I hope to honour
          my mom's memory by helping others make their health a priority.</em> 💜
        </p>
        <p>Thank you for being here and taking the time to learn my story!</p>
        <p>
          Explore the next page to learn more about EATGLOWFIT coaching programs and how we can
          work together.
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
        <p>📍 USA | 100% Virtual Coaching Worldwide</p>
      </div>
    </section>
  )
}

export default About
