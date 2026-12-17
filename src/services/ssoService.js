import { environment } from '../config/environment'
export class SsoRequestError extends Error { constructor(kind) { super(kind); this.kind = kind } }
export async function submitSsoLogin({ transactionId, username, password }) {
  let response
  try { response = await fetch(`${environment.apiBaseUrl}/sso/login`, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ transaction_id: transactionId, username, password }) }) } catch { throw new SsoRequestError('network') }
  if (!response.ok) { if (response.status === 401 || response.status === 403) throw new SsoRequestError('credentials'); if (response.status === 404 || response.status === 410) throw new SsoRequestError('expired'); if (response.status === 429) throw new SsoRequestError('rate-limit'); if (response.status >= 500) throw new SsoRequestError('unavailable'); throw new SsoRequestError('unexpected') }
  let body; try { body = await response.json() } catch { throw new SsoRequestError('unexpected') }
  if (!body || typeof body.redirect_url !== 'string') throw new SsoRequestError('unexpected')
  return body.redirect_url
}
export function isApprovedCallbackUrl(value) { try { const actual = new URL(value); const expected = new URL(environment.ssoCallbackUrl); return actual.protocol === expected.protocol && actual.hostname === expected.hostname && actual.port === expected.port && actual.pathname === expected.pathname && !actual.username && !actual.password && !actual.hash } catch { return false } }
