import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Link2, LineChart, GitFork, Check, ArrowRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import './Landing.css'

// Small interactive demo in the hero — click a step to mark it done.
function MiniRoadmap() {
  const steps = ['HTML & CSS', 'JavaScript', 'React', 'Build a project', 'Get hired']
  const [done, setDone] = useState([true, true, false, false, false])

  const completed = done.filter(Boolean).length
  const percent = Math.round((completed / steps.length) * 100)

  function toggle(i) {
    setDone(done.map((d, idx) => (idx === i ? !d : d)))
  }

  return (
    <div className="demo">
      <div className="demo-head">
        <span className="demo-title mono">Frontend Path</span>
        <span className="demo-count mono">
          {completed} / {steps.length} done
        </span>
      </div>
      <div className="demo-bar">
        <div className="demo-bar-fill" style={{ width: percent + '%' }} />
      </div>
      <div className="demo-steps">
        {steps.map((s, i) => (
          <button
            key={i}
            className={done[i] ? 'demo-node done' : 'demo-node'}
            onClick={() => toggle(i)}
          >
            <span className="demo-mark">{done[i] ? '✓' : i + 1}</span>
            <span>{s}</span>
          </button>
        ))}
      </div>
      <div className="demo-hint">↑ click a step to mark it done</div>
    </div>
  )
}

const FEATURES = [
  {
    icon: Link2,
    title: 'Resource-linked progress',
    text: 'Every completed step remembers the video, article or repo you actually learned from — not just a checkbox.',
  },
  {
    icon: LineChart,
    title: 'Personalization that earns itself',
    text: 'It watches your pace and what you like, then suggests the best next 1–3 things to focus on.',
  },
  {
    icon: GitFork,
    title: 'Fork & make it yours',
    text: 'Take any roadmap, add or remove steps, swap resources, and keep your own private copy.',
  },
]

function Landing() {
  const { session } = useAuth()

  return (
    <div className="landing">
      {/* nav */}
      <header className="landing-nav">
        <div className="landing-brand">
          <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
            <line x1="7" y1="7" x2="19" y2="19" stroke="#6EE7B7" strokeWidth="1.6" />
            <circle cx="7" cy="7" r="4" fill="#0F0F0F" stroke="#6EE7B7" strokeWidth="1.6" />
            <circle cx="19" cy="19" r="4" fill="#6EE7B7" />
          </svg>
          <span>PathForge</span>
        </div>
        <nav className="landing-nav-links">
          {session ? (
            <Link to="/dashboard" className="nav-cta">
              Go to dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" className="nav-link">
                Log in
              </Link>
              <Link to="/signup" className="nav-cta">
                Get started
              </Link>
            </>
          )}
        </nav>
      </header>

      {/* hero */}
      <section className="hero">
        <div className="hero-text">
          <div className="hero-tag">roadmap.sh, but it remembers you</div>
          <h1 className="hero-title">
            Learning that <span className="accent">remembers you</span>.
          </h1>
          <p className="hero-sub">
            Follow a roadmap, attach what you actually used to learn each step, and
            let PathForge adapt to your pace. Your progress becomes a real record —
            not just a pile of checkboxes.
          </p>
          <div className="hero-actions">
            <Link to="/signup" className="btn-hero primary">
              Start for free <ArrowRight size={16} />
            </Link>
            <a href="#features" className="btn-hero ghost">
              See how it works
            </a>
          </div>
        </div>
        <div className="hero-demo">
          <MiniRoadmap />
        </div>
      </section>

      {/* features */}
      <section id="features" className="features">
        <h2 className="section-heading">Why PathForge</h2>
        <div className="features-grid">
          {FEATURES.map((f) => (
            <div className="feature-card" key={f.title}>
              <div className="feature-icon">
                <f.icon size={20} />
              </div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* pricing */}
      <section className="pricing">
        <h2 className="section-heading">Simple pricing</h2>
        <div className="pricing-grid">
          <div className="price-card">
            <div className="price-name">Free</div>
            <div className="price-amount mono">
              $0<span>/mo</span>
            </div>
            <ul className="price-list">
              <li><Check size={15} /> Up to 3 active roadmaps</li>
              <li><Check size={15} /> Resource-linked progress</li>
              <li><Check size={15} /> Basic AI suggestions</li>
              <li><Check size={15} /> Progress dashboard</li>
            </ul>
            <Link to="/signup" className="price-cta ghost">
              Get started
            </Link>
          </div>

          <div className="price-card pro">
            <div className="price-badge">Pro</div>
            <div className="price-name">Pro</div>
            <div className="price-amount mono">
              $5<span>/mo</span>
            </div>
            <ul className="price-list">
              <li><Check size={15} /> Unlimited roadmaps & forks</li>
              <li><Check size={15} /> Full personalization engine</li>
              <li><Check size={15} /> Higher AI limits</li>
              <li><Check size={15} /> Priority support</li>
            </ul>
            <Link to="/signup" className="price-cta primary">
              Go Pro
            </Link>
          </div>
        </div>
      </section>

      {/* footer cta */}
      <section className="footer-cta">
        <h2>Ready to make your learning count?</h2>
        <Link to="/signup" className="btn-hero primary">
          Create your free account <ArrowRight size={16} />
        </Link>
      </section>

      <footer className="landing-footer">
        <span>PathForge</span>
        <span className="muted">Built for self-taught learners.</span>
      </footer>
    </div>
  )
}

export default Landing
