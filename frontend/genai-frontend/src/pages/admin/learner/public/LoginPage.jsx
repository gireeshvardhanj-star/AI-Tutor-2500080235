import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import AuthLayout from './AuthLayout.jsx'

function LoginPage({ initialRole = 'learner', showRoleSwitch = true }) {
  const [role, setRole] = useState(initialRole)
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const justRegistered = searchParams.get('registered') === '1'

  function handleSubmit(event) {
    event.preventDefault()
    navigate(role === 'admin' ? '/admin' : '/learner')
  }

  return (
    <AuthLayout>
      <div className="form-heading">
        <p className="form-kicker">WELCOME BACK</p>
        <h2>Sign in to AI Tutor</h2>
        <p className="form-subtitle">Continue to your learning or administration workspace.</p>
      </div>

      {justRegistered && (
        <p className="crud-notice" role="status">
          Account created. Sign in to continue.
        </p>
      )}

      {showRoleSwitch && (
        <div className="role-switch" aria-label="Choose account role">
          <button
            aria-pressed={role === 'learner'}
            className={`role-option ${role === 'learner' ? 'active' : ''}`}
            onClick={() => setRole('learner')}
            type="button"
          >
            <span className="role-icon" aria-hidden="true">◎</span>
            Learner
          </button>
          <button
            aria-pressed={role === 'admin'}
            className={`role-option ${role === 'admin' ? 'active' : ''}`}
            onClick={() => setRole('admin')}
            type="button"
          >
            <span className="role-icon admin-icon" aria-hidden="true">A</span>
            Administrator
          </button>
        </div>
      )}

      <div className="mode-switch" aria-label="Account action">
        <Link className="mode-option selected" to="/login" aria-current="page">Sign in</Link>
        <Link className="mode-option" to="/register">Create account</Link>
      </div>

      <form className="auth-form login-form" onSubmit={handleSubmit}>
        <label className="field">
          <span>{role === 'admin' ? 'Admin username or email' : 'Username or email'}</span>
          <input autoComplete="username" name="username" placeholder="Enter your account" required />
        </label>
        <label className="field">
          <span>Password</span>
          <input
            autoComplete="current-password"
            minLength={8}
            name="password"
            placeholder="Enter your password"
            required
            type="password"
          />
        </label>
        <p className="auth-preview-note">
          This is a frontend preview. Credentials are not sent or stored.
        </p>
        <button className="submit-button" type="submit">
          Sign in <span aria-hidden="true">→</span>
        </button>
      </form>
    </AuthLayout>
  )
}

export default LoginPage