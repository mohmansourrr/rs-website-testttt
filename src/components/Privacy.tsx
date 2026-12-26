import { useLang } from '../i18n/LanguageContext'
import { SITE } from '../data/site'
import { homePath } from '../data/paths'
import Logo from './Logo'
import LanguageToggle from './LanguageToggle'

/** Position of the Meta Pixel entry in translations.privacy.sections. */
const META_SECTION = 1

const link =
  'inline-block text-[15px] font-semibold text-rust-700 underline underline-offset-4 hover:text-ink'

/** Stand-alone privacy notice, served at /privacy/ and /ar/privacy/. */
export default function Privacy() {
  const { t, lang } = useLang()
  const home = homePath(lang)

  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-ink">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-24 lg:px-8">
          <a href={home} aria-label={t.nav.home} className="flex shrink-0 items-center">
            <Logo priority className="h-12 sm:h-14 xl:h-16" />
          </a>
          <LanguageToggle tone="light" />
        </div>
        <div className="h-1.5 bg-rust-500" aria-hidden="true" />
      </header>

      <main id="main" className="flex-1 bg-cream py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="section-heading">{t.privacy.title}</h1>
          <span className="rule mt-5 mb-7" aria-hidden="true" />
          <p className="lede">{t.privacy.intro}</p>

          {t.privacy.sections.map((s, i) => (
            <section key={s.title} className="mt-10">
              <h2 className="mb-3 text-xl font-bold text-ink">{s.title}</h2>
              {s.text.map((p) => (
                <p key={p} className="body-text mt-3">
                  {p}
                </p>
              ))}
              {i === META_SECTION && (
                <a
                  href="https://www.facebook.com/privacy/policy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${link} mt-3`}
                >
                  {t.privacy.metaLink}
                </a>
              )}
            </section>
          ))}

          <a href={`mailto:${SITE.email}`} dir="ltr" className={`${link} mt-3`}>
            {SITE.email}
          </a>

          <p className="mt-12 border-t border-ink/10 pt-6 text-[13px] text-muted-light">
            {t.privacy.updated}
          </p>
          <a href={home} className="btn-outline mt-6">
            {t.privacy.back}
          </a>
        </div>
      </main>

      <footer className="bg-ink-900 px-4 py-5 text-center text-[12px] text-muted-dark">
        © {new Date().getFullYear()} RS for Stainless Industrial Co. {t.footer.rights}
      </footer>
    </div>
  )
}
