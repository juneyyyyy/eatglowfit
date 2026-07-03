import { Check } from './Icons'

const programs = [
  {
    number: '01',
    title: 'Personalized 1:1 Coaching',
    subtitle: 'Individual or Couples',
    description: 'A fully customized 12-week experience for busy people or clients with dietary restrictions who want a simple, structured plan that removes the guesswork.',
    features: [
      '60-90 minute onboarding consultation',
      'Weekly personalized meal planning',
      'Optional grocery lists, recipes, and meal prep guidance',
      'Weekly private coaching calls',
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
  ['Meal Planning', 'Meal plans and general guidance', 'Personalized weekly meal plans, grocery lists, recipes, and prep guidance if preferred'],
  ['Workouts', 'Recorded workouts or charts', 'Custom workouts and charts as necessary'],
  ['WhatsApp Support', 'Support and motivation', 'Direct personalized support'],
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
    </section>
  )
}

export default Services
