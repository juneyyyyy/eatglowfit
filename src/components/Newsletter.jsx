import { useState } from 'react'

export default function Newsletter() {
  const [status, setStatus] = useState('idle')

  async function subscribe(event) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('pending')
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: form.elements.email.value }),
      })
      if (!response.ok || !(await response.json()).subscribed) throw new Error()
      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="newsletter" aria-labelledby="newsletter-title">
      <div>
        <p className="section-label">The EatGlowFit newsletter</p>
        <h2 id="newsletter-title">Notes from Arthi</h2>
        <p>Indian meal ideas, home workouts and small habits to try this week.</p>
      </div>
      <form onSubmit={subscribe}>
        <div className="signup">
          <input name="email" type="email" autoComplete="email" aria-label="Email address"
            placeholder="Your email address" required maxLength={254} pattern=".+@.+[.].+" />
          <button className="btn btn-primary" disabled={status === 'pending'}>
            {status === 'pending' ? 'Joining…' : 'Subscribe'}
          </button>
        </div>
        <small role="status">
          {status === 'success' ? 'Thank you! You’re on the list.' :
            status === 'error' ? 'We couldn’t save your email. Please try again later.' :
            'By subscribing, you agree to receive the EatGlowFit newsletter by email.'}
        </small>
      </form>
    </section>
  )
}
