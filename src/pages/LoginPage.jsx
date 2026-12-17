import { useEffect, useRef, useState } from 'react'
import ErrorMessage from '../components/ErrorMessage'
import LoginForm from '../components/LoginForm'
import { environment, isLocalEnvironment } from '../config/environment'
import { isApprovedCallbackUrl, SsoRequestError, submitSsoLogin } from '../services/ssoService'
const messages = { credentials: 'Invalid username or password. Please try again.', expired: 'Your login session has expired. Please restart the login process.', network: 'Unable to connect to the authentication server. Please try again.', unavailable: 'The authentication service is temporarily unavailable. Please try again later.', 'rate-limit': 'Too many login attempts. Please try again later.', unexpected: 'We could not complete your authentication. Please restart the login process.' }
export default function LoginPage() {
  const transactionId = new URLSearchParams(window.location.search).get('transaction_id'); const [error, setError] = useState(''); const [isSubmitting, setIsSubmitting] = useState(false); const initiated = useRef(false)
  let validStartUrl = true
  try { const start = new URL(environment.ssoStartUrl); validStartUrl = ['http:', 'https:'].includes(start.protocol) } catch { validStartUrl = false }
  useEffect(() => { if (transactionId || initiated.current || !validStartUrl) return; initiated.current = true; window.location.assign(environment.ssoStartUrl) }, [transactionId, validStartUrl])
  const restart = () => window.location.assign(environment.ssoStartUrl)
  const handleSubmit = async ({ username, password, clearPassword }) => { if (!transactionId || isSubmitting) return; setError(''); setIsSubmitting(true); try { const redirectUrl = await submitSsoLogin({ transactionId, username, password }); if (!isApprovedCallbackUrl(redirectUrl)) throw new SsoRequestError('unexpected'); clearPassword(); window.location.replace(redirectUrl) } catch (requestError) { const kind = requestError instanceof SsoRequestError ? requestError.kind : 'unexpected'; setError(messages[kind] || messages.unexpected); setIsSubmitting(false) } }
  const startError = !validStartUrl ? 'We could not start a secure login session. Please restart the login process.' : ''
  const displayedError = error || startError
  const needsRestart = !transactionId || error === messages.expired || error === messages.unexpected
  return <main className="portal-shell"><header className="site-header"><div className="header-content"><div className="site-mark" aria-hidden="true">SI</div><div><p className="site-title">School Infrastructure Portal</p><p className="site-subtitle">RO Ecosystem secure sign-in</p></div></div></header><section className="login-layout"><div className="login-card">{isLocalEnvironment && <span className="environment-badge">Testing environment</span>}<span className="eyebrow">Secure sign-in</span><h1>Sign in to RO Ecosystem</h1><p className="login-intro">Sign in using your existing Sunwat RO Ecosystem credentials.</p>{displayedError && <ErrorMessage>{displayedError}</ErrorMessage>}{transactionId && <LoginForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />}{needsRestart && <div className="restart-area"><p>Start a new secure login session to continue.</p><button type="button" className="secondary-button" onClick={restart}>Restart login</button></div>}<p className="security-note"><span aria-hidden="true">🔒</span><span><strong>Secure login.</strong> Your credentials are verified by Sunwat and are not stored by this portal.</span></p></div></section></main>
}
