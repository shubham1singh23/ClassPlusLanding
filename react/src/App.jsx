import './App.css'

const features = [
  {
    title: 'Anonymous live signals',
    description:
      'Students tap Got It, Sort Of, or Lost in under a second, giving teachers an honest pulse without public embarrassment.',
  },
  {
    title: 'Instant teacher dashboard',
    description:
      'Watch comprehension shift in real time, spot Lost spikes fast, and respond before confusion spreads across the room.',
  },
  {
    title: 'AI doubt summaries',
    description:
      'ClassPulse groups similar student questions into short, useful summaries so teachers can address the real blockers quickly.',
  },
  {
    title: 'Offline-ready classrooms',
    description:
      'Built for under-resourced schools with low-friction setup, browser-based access, and fallback support when internet is unreliable.',
  },
]

const steps = [
  'Start a live session and share a simple 4-digit code or QR link.',
  'Students join from any phone browser and send anonymous comprehension signals.',
  'Teachers monitor trends, answer doubts, and adjust instruction in the moment.',
]

const plans = [
  {
    name: 'Free',
    price: 'Rs. 0',
    period: '/month',
    description: 'For teachers getting started with live classroom check-ins.',
    details: ['1 active classroom', 'Live comprehension dashboard', 'Basic question queue'],
  },
  {
    name: 'Premium',
    price: 'Rs. 1,499',
    period: '/month',
    description: 'For growing schools that want stronger visibility and better follow-up.',
    details: ['Unlimited sessions', 'AI doubt summaries', 'Weekly teacher insights'],
    featured: true,
  },
  {
    name: 'Gold',
    price: 'Rs. 3,499',
    period: '/month',
    description: 'For institutions rolling out ClassPulse across multiple teams or campuses.',
    details: ['Admin reporting', 'Priority onboarding', 'Advanced implementation support'],
  },
]

const faqs = [
  {
    question: 'Do students need to install an app?',
    answer:
      'No. Students join through a mobile-friendly browser experience, so there is nothing to download before class starts.',
  },
  {
    question: 'Will teachers see which student is confused during class?',
    answer:
      'No. The in-class experience is anonymous so students feel safe sharing honest comprehension signals.',
  },
  {
    question: 'Is ClassPulse only for high-tech schools?',
    answer:
      'Not at all. It is designed for real classrooms where bandwidth, devices, and setup time can all be limited.',
  },
  {
    question: 'Can schools start small?',
    answer:
      'Yes. A single teacher can begin with one class, prove the value, and scale to a school-wide rollout later.',
  },
]

function App() {
  return (
    <div className="page-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 64 64" className="brand-mark-svg" role="presentation">
              <rect x="8" y="10" width="48" height="44" rx="14" className="logo-frame" />
              <rect x="15" y="16" width="34" height="15" rx="4.5" className="logo-board" />
              <path d="M22 23h12M22 27h8" className="logo-chalk" fill="none" />
              <circle cx="32" cy="39" r="5.5" className="logo-teacher-head" />
              <path d="M22 50c2.6-5 6.3-7.6 10-7.6s7.4 2.6 10 7.6" className="logo-teacher-body" fill="none" />
              <circle cx="22" cy="45.5" r="3.6" className="logo-student-head" />
              <circle cx="42" cy="45.5" r="3.6" className="logo-student-head" />
              <path d="M16.8 54c1.8-3 3.4-4.5 5.2-4.5s3.4 1.5 5.2 4.5" className="logo-student-body" fill="none" />
              <path d="M36.8 54c1.8-3 3.4-4.5 5.2-4.5s3.4 1.5 5.2 4.5" className="logo-student-body" fill="none" />
              <path d="M44 18.5c3.4 0.7 5.5 3.2 5.5 6.3S47.4 30.4 44 31" className="logo-pulse" fill="none" />
            </svg>
          </div>
          <div>
            <p className="brand-name">ClassPulse</p>
            <p className="brand-tag">Live classroom comprehension, finally visible</p>
          </div>
        </div>

        <nav className="nav">
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </nav>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow">Built for schools that cannot afford silent confusion</p>
            <h1>Give every teacher a real-time view of classroom understanding.</h1>
            <p className="hero-text">
              ClassPulse helps students share confusion anonymously while teachers see
              live comprehension trends, smarter question summaries, and practical
              insights that improve every lesson.
            </p>

            <div className="hero-actions">
              <a className="primary-btn" href="#pricing">
                Start with ClassPulse
              </a>
              <a className="secondary-btn" href="#how-it-works">
                See how it works
              </a>
            </div>

            <div className="hero-metrics">
              <div>
                <strong>1 tap</strong>
                <span>for students to signal confusion</span>
              </div>
              <div>
                <strong>Live</strong>
                <span>dashboard updates during class</span>
              </div>
              <div>
                <strong>Zero install</strong>
                <span>for student participation</span>
              </div>
            </div>
          </div>

          <div className="hero-panel" aria-label="ClassPulse classroom preview">
            <div className="panel-card panel-card-main">
              <p className="panel-label">Live Class View</p>
              <div className="signal-row">
                <span>Got It</span>
                <div className="signal-track">
                  <div className="signal-fill green" style={{ width: '52%' }} />
                </div>
                <strong>52%</strong>
              </div>
              <div className="signal-row">
                <span>Sort Of</span>
                <div className="signal-track">
                  <div className="signal-fill gold" style={{ width: '29%' }} />
                </div>
                <strong>29%</strong>
              </div>
              <div className="signal-row">
                <span>Lost</span>
                <div className="signal-track">
                  <div className="signal-fill coral" style={{ width: '19%' }} />
                </div>
                <strong>19%</strong>
              </div>
            </div>

            <div className="panel-card panel-card-note">
              <p className="panel-label">AI Summary</p>
              <p>
                Students are mainly confused about variable meaning, order of
                operations, and when to apply the formula.
              </p>
            </div>

            <div className="panel-card panel-card-badge">
              <p className="panel-label">Teacher Insight</p>
              <strong>Lost spike detected</strong>
              <span>during the fractions explanation at 14:32</span>
            </div>
          </div>
        </section>

        <section id="features" className="content-section">
          <div className="section-heading">
            <p className="eyebrow">Features</p>
            <h2>Designed to help teachers act faster and teach with confidence.</h2>
          </div>

          <div className="feature-grid">
            {features.map((feature) => (
              <article key={feature.title} className="info-card">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="content-section alternate">
          <div className="section-heading">
            <p className="eyebrow">How It Works</p>
            <h2>Three simple steps from classroom setup to actionable insight.</h2>
          </div>

          <div className="steps">
            {steps.map((step, index) => (
              <article key={step} className="step-card">
                <span className="step-number">0{index + 1}</span>
                <p>{step}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="pricing" className="content-section">
          <div className="section-heading">
            <p className="eyebrow">Pricing</p>
            <h2>Three clear plans for teachers, schools, and larger academic teams.</h2>
          </div>

          <div className="pricing-grid">
            {plans.map((plan) => (
              <article
                key={plan.name}
                className={`price-card${plan.featured ? ' featured' : ''}`}
              >
                <p className="plan-name">{plan.name}</p>
                <div className="price-line">
                  <h3>{plan.price}</h3>
                  <span>{plan.period}</span>
                </div>
                <p>{plan.description}</p>
                <ul>
                  {plan.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
                <a href="#faq" className="plan-link">
                  Choose {plan.name}
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="faq" className="content-section alternate">
          <div className="section-heading">
            <p className="eyebrow">FAQ</p>
            <h2>Questions schools usually ask before rolling out ClassPulse.</h2>
          </div>

          <div className="faq-list">
            {faqs.map((item) => (
              <article key={item.question} className="faq-card">
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
