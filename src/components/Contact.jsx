import Faq from './Faq'
import { Calendar, WhatsApp, Instagram, YouTube, Facebook, LinkedIn } from './Icons'

const faqs = [
  {
    question: 'How do I get started, and what happens on the clarity call?',
    answer: (
      <>
        <p><a href="https://calendly.com/glow-fit-with-me/30min">Book a free 30-minute clarity call</a>. Choose a time, enter your name and contact details, and add a message if you’d like.</p>
        <p>We’ll talk about your lifestyle, family routine, and goals so I can recommend a program and timeline that fit. There’s no pressure to commit.</p>
      </>
    ),
  },
  {
    question: 'Do I need to live near you to work together?',
    answer: <p>No. My coaching is 100% virtual, so we can work together from anywhere in the world. Most of my clients live in the USA and Canada. I’ve also coached clients in India and Singapore.</p>,
  },
]

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="section-header">
        <p className="section-label">Subscribe/Contact Us</p>
        <h2>Ready To Get Started?</h2>
        <p className="section-subtitle">
          Book a free 30-minute clarity call or send a message. We will talk
          through your goals, schedule, food preferences, and best-fit package.
        </p>
      </div>
      <div className="contact-actions">
        <a
          href="https://calendly.com/glow-fit-with-me/30min"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-action-card"
        >
          <div className="contact-action-icon-wrap">
            <Calendar size={28} />
          </div>
          <h3>Book a Free Clarity Call</h3>
          <p>Schedule a 30-minute call to discuss your goals and find the right program for you.</p>
          <span className="btn btn-outline contact-action-btn">Book Now</span>
        </a>
        <a
          href="https://wa.me/message/P4GGRLGGGNYHH1"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-action-card"
        >
          <div className="contact-action-icon-wrap whatsapp">
            <WhatsApp size={28} />
          </div>
          <h3>Message on WhatsApp</h3>
          <p>Have a quick question? Send a message and I will get back to you as soon as I can.</p>
          <span className="btn btn-outline contact-action-btn">Message Now</span>
        </a>
      </div>
      <Faq items={faqs} />
      <div className="subscribe-strip">
        <div>
          <p className="section-label">Stay Connected</p>
          <h3>Nutrition, fitness, and habit tips from Eat Glow Fit</h3>
        </div>
        <a href="https://calendly.com/glow-fit-with-me/30min" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
          Join The List
        </a>
      </div>
      <div className="contact-socials">
        <a href="https://www.instagram.com/eatglowfit.arthi" target="_blank" rel="noopener noreferrer" className="social-link">
          <Instagram size={18} /> Instagram
        </a>
        <a href="https://www.youtube.com/@eatglowfit_arthi" target="_blank" rel="noopener noreferrer" className="social-link">
          <YouTube size={18} /> YouTube
        </a>
        <a href="https://www.facebook.com/profile.php?id=61557344499892" target="_blank" rel="noopener noreferrer" className="social-link">
          <Facebook size={18} /> Facebook
        </a>
        <a href="https://www.linkedin.com/in/arthi-geetha-sundar-1540942b/" target="_blank" rel="noopener noreferrer" className="social-link">
          <LinkedIn size={18} /> LinkedIn
        </a>
        <a href="https://www.linkedin.com/company/eatglowfit-arthi/" target="_blank" rel="noopener noreferrer" className="social-link">
          <LinkedIn size={18} /> Business Page
        </a>
      </div>
    </section>
  )
}

export default Contact
