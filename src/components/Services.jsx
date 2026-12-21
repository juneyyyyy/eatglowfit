import Faq from './Faq'
import { Check } from './Icons'

const programs = [
  {
    number: '01',
    title: 'Personalized 1:1 Coaching',
    subtitle: 'Individual or Couples',
    description: 'A fully customized 12-week experience for busy people or clients with dietary restrictions who want a simple, structured plan that removes the guesswork.',
    features: [
      'One-hour onboarding consultation',
      'Weekly personalized meal planning',
      'Optional grocery lists, recipes, and meal prep guidance',
      'Weekly private 30-minute Google Meet calls',
      'Daily WhatsApp support during daytime hours',
      'Customized home-friendly or gym-based workouts',
      'Lifestyle and habit integration around sleep, stress, and emotional eating',
    ],
    bestFor: 'Clients who want fully personalized support or have dietary restrictions.',
    highlighted: true,
  },
  {
    number: '02',
    title: 'Group Coaching Program',
    subtitle: 'Minimum 3 Members',
    description: 'A structured, supportive 12-week program for friends or family with similar goals who want accountability, sustainable weight loss, and weekly guidance.',
    features: [
      'Private 1:1 kickstart call',
      'Weekly group check-ins',
      'Weekly or biweekly meal plans as needed',
      'Live group Zoom coaching sessions',
      'Nutrition education, mindset work, and Q&A',
      'Weekly lifestyle and fitness challenges',
      'Recorded workout videos and WhatsApp support',
    ],
    bestFor: 'People who want group motivation, accountability, and shared momentum.',
    highlighted: false,
  },
]

const comparison = [
  ['Program Length', '12 weeks', '12 weeks'],
  ['Group Size', 'Minimum of 3', 'Individual or couples'],
  ['Kickoff Call', '1 comprehensive 1:1 call', '1 comprehensive 1:1 call'],
  ['Weekly Check-Ins', 'Group check-ins', 'Personalized 1:1 calls'],
  ['Meal Planning', 'Meal plans and general guidance', 'Personalized weekly meal plans, recipes, and prep guidance with optional grocery lists ($20 extra)'],
  ['Workouts', 'Recorded workouts or charts', 'Custom workouts and charts as necessary'],
  ['WhatsApp Support', 'Support and motivation', 'Direct personalized support'],
]

const faqs = [
  {
    question: 'Who is your coaching best suited for?',
    answer: (
      <p>
        I primarily coach busy women and moms who want to lose weight, feel stronger,
        and build sustainable habits without extreme diets or sacrificing family time.
        I also coach young women, men, and couples working toward their goals together.
      </p>
    ),
  },
  {
    question: 'What does the 1:1 coaching package include?',
    answer: (
      <ul>
        <li><strong>One-hour consultation.</strong> We plan for everyday life, including vacations, dining out, and sick days.</li>
        <li><strong>Weekly meal plans.</strong> I tailor each plan to your tastes, schedule, and family routine.</li>
        <li><strong>Weekly 30-minute Google Meet calls.</strong> We work on mindset, habits, and accountability.</li>
        <li><strong>Daily support and home workouts.</strong> You get WhatsApp support, fitness app access, workout charts, and exercise videos.</li>
        <li><strong>Optional extras.</strong> You can add weekly grocery lists or live strength training sessions on Zoom for an additional fee.</li>
      </ul>
    ),
  },
  {
    question: 'Will I get a generic workout and diet plan?',
    answer: (
      <>
        <p>No. I plan meals around what you and your family enjoy so you won’t need to cook separate dishes. I tailor home workouts to your current fitness level.</p>
        <p>Our weekly 30-minute calls are the heart of 1:1 coaching. They give you a confidential space to explore emotional triggers, understand your eating habits, and build accountability without judgment.</p>
      </>
    ),
  },
  {
    question: 'How much do coaching packages and add-ons cost?',
    answer: (
      <>
        <strong>12-week packages</strong>
        <ul>
          <li><strong>1:1 coaching — $480</strong> ($40 per week).</li>
          <li><strong>Couples coaching — 50% off the second package</strong> when partners have similar nutrition needs.</li>
          <li><strong>Maintenance — $240</strong> after your initial program, including calls and updated meal plans every two weeks plus ongoing WhatsApp support.</li>
        </ul>
        <strong>Optional add-ons</strong>
        <ul>
          <li><strong>$20 total</strong> for custom weekly grocery lists throughout the 12-week program.</li>
          <li><strong>$20 per session</strong> for a one-hour live Zoom workout with feedback on your form.</li>
        </ul>
      </>
    ),
  },
  {
    question: 'Do you offer any discounts?',
    answer: (
      <>
        <p>I don’t offer a standard discount on first-time individual 1:1 packages. I do offer these savings for returning clients and couples.</p>
        <ul>
          <li><strong>Renewals.</strong> Save 5% on your second 12-week package, 7% on your third, and 10% on each subsequent package.</li>
          <li><strong>Couples.</strong> Partners with similar nutrition needs get 50% off the second package.</li>
          <li><strong>Maintenance.</strong> After your initial program, you can switch to 12 weeks of maintenance for $240, half the regular 1:1 rate.</li>
        </ul>
        <p>I also announce occasional promotions on <a href="https://www.instagram.com/eatglowfit.arthi">Instagram</a> around New Year’s, International Women’s Day, and Thanksgiving.</p>
      </>
    ),
  },
  {
    question: 'How long do we work together?',
    answer: <p>Each signature program lasts 12 weeks. During your clarity call, we’ll discuss whether 12 or 24 weeks makes sense for your goals and gives you enough time to build lasting habits.</p>,
  },
  {
    question: 'What happens after my initial coaching commitment ends?',
    answer: <p>After 12 or 24 weeks, you can move into a 12-week maintenance package for $240. We’ll meet and update your meal plan every two weeks. You’ll also have ongoing WhatsApp support as you learn to maintain your results independently.</p>,
  },
]

function Services({ onNavigate }) {
  return (
    <section id="services" className="services">
      <div className="section-header">
        <p className="section-label">Packages/Rates</p>
        <h2>Choose Your Level Of Support</h2>
        <p className="section-subtitle">
          Signature 12-week coaching packages built around your lifestyle, health
          concerns, schedule, stress load, fitness level, and eating habits.
        </p>
      </div>
      <div className="programs-grid">
        {programs.map((program) => (
          <article
            key={program.number}
            className={`program-card${program.highlighted ? ' program-card--highlighted' : ''}`}
          >
            {program.highlighted && <span className="program-badge">Most Personalized</span>}
            <span className="service-number">{program.number}</span>
            <h3>{program.title}</h3>
            <p className="program-subtitle">{program.subtitle}</p>
            <p className="program-description">{program.description}</p>
            <ul className="program-features">
              {program.features.map((feature) => (
                <li key={feature}>
                  <Check size={16} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <p className="program-best-for"><strong>Best for:</strong> {program.bestFor}</p>
            <button
              onClick={() => onNavigate('/contact')}
              className={`btn ${program.highlighted ? 'btn-primary' : 'btn-outline'} program-cta`}
            >
              Start Here
            </button>
          </article>
        ))}
      </div>

      <div className="comparison-panel">
        <div className="comparison-copy">
          <p className="section-label">Program Comparison</p>
          <h3>What Is Included</h3>
          <p>
            Both options are 12 weeks and include structured coaching, meal
            planning, accountability, and support. The 1:1 package adds deeper
            personalization for food preferences, restrictions, workouts, and
            day-to-day guidance.
          </p>
        </div>
        <div className="comparison-table-wrap">
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Feature</th>
                <th>Group Coaching</th>
                <th>1:1 Coaching</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map(([feature, group, personal]) => (
                <tr key={feature}>
                  <th>{feature}</th>
                  <td>{group}</td>
                  <td>{personal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <Faq items={faqs} />
    </section>
  )
}

export default Services
