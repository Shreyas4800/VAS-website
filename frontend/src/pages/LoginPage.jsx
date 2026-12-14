import { useEffect, useState } from 'react'
import { ArrowRight, LockKeyhole, ShieldCheck, UserRound } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth.js'

function returnPath(value) {
  return value?.startsWith('/') && !value.startsWith('//') && value !== '/login' ? value : '/account/saved'
}

export function LoginPage() {
  const { signIn, signUp, user, loading } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const loginMode = new URLSearchParams(location.search).get('mode')
  const isAdminMode = loginMode === 'admin'
  const isRegister = loginMode === 'register'
  const intendedPath = new URLSearchParams(location.search).get('returnTo')
  const switchModeUrl = isRegister
    ? `/login${intendedPath ? `?returnTo=${encodeURIComponent(intendedPath)}` : ''}`
    : `/login?mode=register${intendedPath ? `&returnTo=${encodeURIComponent(intendedPath)}` : ''}`
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!loading && user && (!isAdminMode || user.role === 'admin')) {
      navigate(user.role === 'admin' ? '/admin' : returnPath(intendedPath), { replace: true })
    }
  }, [intendedPath, isAdminMode, loading, navigate, user])

  async function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    setSubmitting(true)
    setError('')
    try {
      const credentials = {
        email: formData.get('email'),
        password: formData.get('password'),
      }
      let account
      if (isRegister) {
        credentials.name = formData.get('name')
        account = await signUp(credentials)
      } else {
        account = await signIn(credentials, isAdminMode ? 'admin' : 'customer')
      }

      if (isAdminMode && account.role !== 'admin') {
        throw new Error('This sign-in is for administrator accounts only.')
      }

      navigate(account.role === 'admin' ? '/admin' : returnPath(intendedPath), { replace: true })
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="auth-page">
      <div className={`auth-panel ${isAdminMode ? 'auth-panel-admin' : ''}`}>
        <div className="auth-panel-kicker"><span className="live-dot" /> {isAdminMode ? 'VAS ADMINISTRATOR ACCESS' : 'VAS CUSTOMER SPACE'}</div>
        <div className="auth-mode-switch" aria-label="Choose sign-in type">
          <Link className={!isAdminMode ? 'auth-mode-active' : ''} to="/login"><UserRound size={14} /> Customer</Link>
          <Link className={isAdminMode ? 'auth-mode-active' : ''} to="/login?mode=admin"><ShieldCheck size={14} /> Admin sign in</Link>
        </div>
        <span className={`auth-icon ${isAdminMode ? 'auth-icon-admin' : ''}`}>
          {isAdminMode ? <ShieldCheck size={23} /> : <UserRound size={23} />}
        </span>
        <h1>{isAdminMode ? 'Administrator sign in.' : isRegister ? 'Create your account.' : 'Welcome back.'}</h1>
        <p>{isAdminMode
          ? 'Sign in with an administrator account to manage products and enquiries.'
          : isRegister
            ? 'Save instruments and keep your shortlist close while you explore.'
            : 'Sign in to view your saved instruments and continue exploring.'}</p>
        <form className="auth-form" onSubmit={handleSubmit}>
          {isRegister && <label>Your name<input name="name" autoComplete="name" minLength="2" maxLength="80" required placeholder="Name" /></label>}
          <label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@company.com" /></label>
          <label>Password<input name="password" type="password" autoComplete={isRegister ? 'new-password' : 'current-password'} minLength={isRegister ? 12 : 1} maxLength="72" required placeholder={isRegister ? 'At least 12 characters' : 'Your password'} /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button-dark auth-submit" type="submit" disabled={submitting || loading}>
            {submitting ? 'Please wait...' : isRegister ? 'Create account' : isAdminMode ? 'Sign in to admin' : 'Sign in'}
            <ArrowRight size={16} />
          </button>
        </form>
        {!isAdminMode && <div className="auth-switch">{isRegister ? 'Already have an account?' : 'New to VAS customer space?'} <Link to={switchModeUrl}>{isRegister ? 'Sign in' : 'Create account'}</Link></div>}
        {isAdminMode && <div className="auth-switch">Looking for customer access? <Link to="/login">Customer sign in</Link></div>}
        <div className="auth-security"><LockKeyhole size={14} /> Admin access is verified by the API. Only provisioned admin accounts can sign in here.</div>
      </div>
    </section>
  )
}
