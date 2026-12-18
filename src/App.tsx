import { useEffect, useLayoutEffect, useState, type ReactNode } from 'react'
import { awards, certifications, contact, education, labels, notes, projects, publications, service, type Language } from './content'
import Notes from './Notes'
import Reactions from './Reactions'

function Arrow({ up = false }: { up?: boolean }) {
  return (
    <svg className="arrow" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      <path d={up ? 'M10 18V2M3 9l7-7 7 7' : 'M3 17 17 3M3.5 3H17v13.5'} stroke="currentColor" strokeWidth="1.8" fill="none" />
    </svg>
  )
}

function Link({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target={href.startsWith('https:') ? '_blank' : undefined} rel="noopener noreferrer">
      {children}<Arrow />
    </a>
  )
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="section" aria-labelledby={id + '-title'}>
      <h2 id={id + '-title'}>{title}</h2>
      <div className="rows">{children}</div>
    </section>
  )
}

type HistoryEntry = {
  title: Record<Language, string>
  detail: Record<Language, string>
  description?: Record<Language, string>
  date: string | Record<Language, string>
  url?: string
}

function History({ entries, lang }: { entries: HistoryEntry[]; lang: Language }) {
  return entries.map(({ title, detail, description, date, url }) => (
    <div className="row history" key={title.en}>
      <h3>{url ? <Link href={url}>{title[lang]}</Link> : title[lang]}</h3>
      <span className="role">{detail[lang]}</span>
      <span className="date">{typeof date === 'string' ? date : date[lang]}</span>
      {description && <p>{description[lang]}</p>}
    </div>
  ))
}

function Portrait({ lang }: { lang: Language }) {
  const [showSketch, setShowSketch] = useState(false)
  const t = labels[lang]

  return (
    <button
      type="button"
      className="portrait"
      aria-label={t.showSketch}
      aria-pressed={showSketch}
      title={showSketch ? t.showPhoto : t.showSketch}
      onClick={() => setShowSketch(value => !value)}
    >
      <span className="portrait-disc">
        <span className="portrait-photo">
          <img src="/profile.jpg" alt="" width="3000" height="4000" fetchPriority="high" draggable={false} />
        </span>
        <img className="portrait-sketch" src="/profile-sketch.png" alt="" width="1254" height="1254" draggable={false} />
      </span>
    </button>
  )
}

function Profile({ lang, query }: { lang: Language; query: string }) {
  const t = labels[lang]

  useLayoutEffect(() => {
    function redirectOldNotesLink() {
      if (window.location.hash === '#notes') {
        window.location.replace('/notes/' + window.location.search)
      }
    }

    // Cross-page anchors can be resolved before React mounts the target section.
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
    redirectOldNotesLink()
    window.addEventListener('hashchange', redirectOldNotesLink)
    return () => window.removeEventListener('hashchange', redirectOldNotesLink)
  }, [])

  return (
    <>
      <div className="intro">
        <div className="bio">
          <h1>
            {lang === 'ko' ? <>김현진 <span lang="en">Hyunjin Kim</span></> : <>Hyunjin Kim <span lang="ko">김현진</span></>}
          </h1>
          <p>{t.intro[0]}<br />{t.intro[1]}</p>
          <div className="contact">
            <Link href={contact.github}>GitHub</Link>
            <Link href={contact.linkedin}>LinkedIn</Link>
            <Link href={'mailto:' + contact.email}>Email</Link>
          </div>
        </div>
        <Portrait lang={lang} />
      </div>

      <Section title={t.education} id="education">
        <History entries={education} lang={lang} />
      </Section>
      <Section title={t.projects} id="projects">
        {projects.map(({ sites: [primary, ...links], role, start, description }) => (
          <article className="row project" key={primary.url}>
            <div className="project-heading">
              <h3><Link href={primary.url}>{primary.name}</Link></h3>
              <div className="project-links">
                {links.map(site => (
                  <Link key={site.url} href={site.url}>{site.name}</Link>
                ))}
              </div>
            </div>
            <span className="role" lang="en">{role}</span>
            <span className="date">{start} — {t.now}</span>
            <p>{description[lang]}</p>
          </article>
        ))}
      </Section>
      <Section title={t.publications} id="publications">
        <History entries={publications} lang={lang} />
      </Section>
      <Section title={t.awards} id="awards">
        <History entries={awards} lang={lang} />
      </Section>
      <Section title={t.service} id="service">
        <History entries={service} lang={lang} />
      </Section>
      <Section title={t.certifications} id="certifications">
        <History entries={certifications} lang={lang} />
      </Section>
      <Section title={t.notes} id="recent-notes">
        {notes.slice(0, 3).map(note => (
          <a key={note.slug} className="recent-note" href={'/notes/' + note.slug + '/' + query}>
            <span>{note[lang].title}</span>
            <span className="forward" aria-hidden="true">→</span>
          </a>
        ))}
      </Section>
      <a className="notes-shortcut" href={'/notes/' + query}>
        {t.viewNotes}
        <span aria-hidden="true" className="forward">→</span>
      </a>
    </>
  )
}

const [, section, slug] = window.location.pathname.split('/')
const isNotes = section === 'notes'
const activeNote = isNotes ? notes.find(note => note.slug === slug) : undefined

export default function App() {
  const [lang, setLang] = useState<Language>(() =>
    new URLSearchParams(window.location.search).get('lang') === 'en' ? 'en' : 'ko',
  )
  const t = labels[lang]
  const query = lang === 'en' ? '?lang=en' : ''
  const notesUrl = '/notes/' + query
  const home = isNotes ? '/' + query : ''

  useEffect(() => {
    document.documentElement.lang = lang
    const name = lang === 'ko' ? '김현진' : 'Hyunjin Kim'
    const otherName = lang === 'ko' ? 'Hyunjin Kim' : '김현진'
    const title = activeNote?.[lang].title ?? t.notes
    document.title = isNotes ? title + ' — ' + name : name + ' — ' + otherName
    if (activeNote) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', activeNote[lang].paragraphs[0])
    }
  }, [lang, t.notes])

  function changeLanguage(next: Language) {
    const url = new URL(window.location.href)
    if (next === 'en') url.searchParams.set('lang', next)
    else url.searchParams.delete('lang')
    window.history.replaceState(window.history.state, '', url)
    setLang(next)
  }

  return (
    <div id="top" className="page">
      <a className="skip" href="#main">{t.skip}</a>
      <header>
        <a href={home || '#top'} aria-label="Hyunjin Kim" className="brand">
          <img src="/profile-sketch.png" width="44" height="44" alt="" />
        </a>
        <nav aria-label={t.menu}>
          <a href={home + '#education'}>{t.education}</a>
          <a href={home + '#projects'}>{t.projects}</a>
          <a href={home + '#publications'}>{t.publications}</a>
          <a href={home + '#awards'}>{t.awards}</a>
          <a href={home + '#certifications'}>{t.certifications}</a>
          <a href={notesUrl} aria-current={activeNote ? 'location' : isNotes ? 'page' : undefined}>{t.notes}</a>
        </nav>
        <div className="language">
          <button lang="ko" aria-label="한국어" aria-pressed={lang === 'ko'} onClick={() => changeLanguage('ko')}>KO</button>
          <span aria-hidden="true">/</span>
          <button lang="en" aria-label="English" aria-pressed={lang === 'en'} onClick={() => changeLanguage('en')}>EN</button>
        </div>
      </header>

      <main id="main">
        {isNotes ? <Notes lang={lang} query={query} activeNote={activeNote} /> : <Profile lang={lang} query={query} />}
      </main>

      <footer>
        <span>© {new Date().getFullYear()} Hyunjin Kim</span>
        <a href="#top">{t.top} <Arrow up /></a>
      </footer>
      <Reactions label={t.react} />
    </div>
  )
}
