import type { Lang } from '../i18n/translations'

export type Page = 'home' | 'privacy'

export const homePath = (lang: Lang) => (lang === 'ar' ? '/ar/' : '/')
export const privacyPath = (lang: Lang) => `${homePath(lang)}privacy/`

/** Which page a URL path serves. Must match what scripts/prerender.mjs writes. */
export const pageFromPath = (path: string): Page =>
  /\/privacy\/?$/.test(path) ? 'privacy' : 'home'
