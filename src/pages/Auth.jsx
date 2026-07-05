import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Auth.css'

// One component for both login and signup — `mode` decides which.
function Auth({ mode }) {
  const isSignup = mode === 'signup'
  const { signIn, signUp, session } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')
  const [loading, setLoading] = useState(false)

  // if you're already logged in, don't show the form
  useEffect(() => {
    if (session) navigate('/dashboard')
  }, [session, navigate])

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setInfo('')
    setLoading(true)

    const action = isSignup ? signUp : signIn
    const { data, error } = await action(email, password)
    setLoading(false)

    if (error) {
      setError(error.message)
      return
    }

    // on signup Supabase may need email confirmation, so there's no session yet
    if (isSignup && !data.session) {
      setInfo('Almost there — check your email to confirm your account.')
      return
    }

    navigate('/dashboard')
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link to="/" className="auth-logo">
          <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
            <line x1="7" y1="7" x2="19" y2="19" stroke="#6EE7B7" strokeWidth="1.6" />
            <circle cx="7" cy="7" r="4" fill="#0F0F0F" stroke="#6EE7B7" strokeWidth="1.6" />
            <circle cx="19" cy="19" r="4" fill="#6EE7B7" />
          </svg>
          <span>PathForge</span>
        </Link>

        <h1 className="auth-title">
          {isSignup ? 'Create your account' : 'Welcome back'}
        </h1>
        <p className="auth-sub">
          {isSignup
            ? 'Start building your learning record.'
            : 'Log in to continue where you left off.'}
        </p>

        <form onSubmit={handleSubmit} className="auth-form">
          <label className="auth-label">Email</label>
          <input
            type="email"
            className="auth-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />

          <label className="auth-label">Password</label>
          <input
            type="password"
            className="auth-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            minLength={6}
            required
          />

          {error && <div className="auth-error">{error}</div>}
          {info && <div className="auth-info">{info}</div>}

          <button type="submit" className="auth-submit" disabled={loading}>
            {loading ? 'Please wait…' : isSignup ? 'Sign up' : 'Log in'}
          </button>
        </form>

        <div className="auth-switch">
          {isSignup ? (
            <>
              Already have an account? <Link to="/login">Log in</Link>
            </>
          ) : (
            <>
              New here? <Link to="/signup">Create an account</Link>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Auth
