const trimTrailingSlash = (value) => value.replace(/\/+$/, '')
export const environment = { apiBaseUrl: trimTrailingSlash(import.meta.env.VITE_API_BASE_URL || 'https://api.sunwatsolutions.com/api/v1'), ssoStartUrl: import.meta.env.VITE_SSO_START_URL || 'https://www.sunwatsolutions.com/ro_ecosystem/auth/sso/start', ssoCallbackUrl: import.meta.env.VITE_SSO_CALLBACK_URL || 'https://www.sunwatsolutions.com/ro_ecosystem/auth/callback', appEnv: import.meta.env.VITE_APP_ENV || 'production' }
export const isLocalEnvironment = environment.appEnv !== 'production'
