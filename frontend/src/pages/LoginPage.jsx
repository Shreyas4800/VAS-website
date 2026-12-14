import { useEffect, useState } from 'react'
import { ArrowRight, LockKeyhole, UserRound } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth.js'

function returnPath(value) {
  return value?.startsWith('/') && !value.startsWith('//') && value !== '/login' ? value : '/account/saved'
}

export function LoginPage() {
  const { signIn, signUp, user, loading } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const isRegister = new URLSearchParams(location.search).get('mode') === 'register'
  const intendedPath = new URLSearchParams(location.search).get('returnTo')
  const switchModeUrl = isRegister
    ? `/login${intendedPath ? `?returnTo=${encodeURIComponent(intendedPath)}` : ''}`
    : `/login?mode=register${intendedPath ? `&returnTo=${encodeURIComponent(intendedPath)}` : ''}`
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!loading && user) navigate(user.role === 'admin' ? '/admin' : returnPath(intendedPath), { replace: true })
  }, [intendedPath, loading, navigate, user])

  async function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    setSubmitting(true)
    setError('')
    try {
      const method = isRegister ? signUp : signIn
      const credentials = {
        email: formData.get('email'),
        password: formData.get('password'),
      }
      if (isRegister) credentials.name = formData.get('name')
      const account = await method(credentials)
      const target = account.role === 'admin' ? '/admin' : returnPath(intendedPath)
      navigate(target, { replace: true })
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-panel">
        <div className="auth-panel-kicker"><span className="live-dot" /> VAS CUSTOMER SPACE</div>
        <span className="auth-icon"><UserRound size={23} /></span>
        <h1>{isRegister ? 'Create your account.' : 'Welcome back.'}</h1>
        <p>{isRegister ? 'Save instruments and keep your shortlist close while you explore.' : 'Sign in to view your saved instruments and continue exploring.'}</p>
        <form className="auth-form" onSubmit={handleSubmit}>
          {isRegister && <label>Your name<input name="name" autoComplete="name" minLength="2" maxLength="80" required placeholder="Name" /></label>}
          <label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@company.com" /></label>
          <label>Password<input name="password" type="password" autoComplete={isRegister ? 'new-password' : 'current-password'} minLength={isRegister ? 12 : 1} maxLength="72" required placeholder={isRegister ? 'At least 12 characters' : 'Your password'} /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button-dark auth-submit" type="submit" disabled={submitting || loading}>{submitting ? 'Please wait…' : isRegister ? 'Create account' : 'Sign in'} <ArrowRight size={16} /></button>
        </form>
        <div className="auth-switch">{isRegister ? 'Already have an account?' : 'New to VAS customer space?'} <Link to={switchModeUrl}>{isRegister ? 'Sign in' : 'Create account'}</Link></div>
        <div className="auth-security"><LockKeyhole size={14} /> Your session is protected with a secure, HttpOnly sign-in token.</div>
      </div>
    </section>
  )
}
