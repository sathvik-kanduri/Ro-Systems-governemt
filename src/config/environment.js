const trimTrailingSlash = (value) => value.replace(/\/+$/, '')
export const environment = { apiBaseUrl: trimTrailingSlash(import.meta.env.VITE_API_BASE_URL || 'http://localhost:8090/api/v1'), ssoStartUrl: import.meta.env.VITE_SSO_START_URL || 'http://localhost:5173/auth/sso/start', ssoCallbackUrl: import.meta.env.VITE_SSO_CALLBACK_URL || 'http://localhost:5173/auth/callback', appEnv: import.meta.env.VITE_APP_ENV || 'development' }
export const isLocalEnvironment = environment.appEnv !== 'production'
