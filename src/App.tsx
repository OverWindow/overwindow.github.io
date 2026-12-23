import { useEffect, useLayoutEffect, useState, type MouseEvent, type ReactNode } from 'react'
import { awards, certifications, contact, education, labels, notes, projects, publications, service, type Language } from './content.ts'
import { Arrow, Link } from './Links.tsx'
import Notes, { NoteDate } from './Notes.tsx'
import { localizedPath, pageInfo } from './pages.ts'
import ProjectRole from './ProjectRole.tsx'
import Reactions from './Reactions.tsx'
import Timeline from './Timeline.tsx'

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
  expired?: boolean
  url?: string
}

function History({ entries, lang }: { entries: HistoryEntry[]; lang: Language }) {
  return entries.map(({ title, detail, description, date, expired, url }) => (
    <div className={expired ? 'row history expired' : 'row history'} key={title.en}>
      <h3>{url ? <Link href={url}>{title[lang]}</Link> : title[lang]}</h3>
      <span className="role">{detail[lang]}</span>
      <span className="date">{typeof date === 'string' ? date : date[lang]}</span>
      {description && <p>{description[lang]}</p>}
    </div>
  ))
}

function Portrait({ lang }: { lang: Language }) {
  const [flipCount, setFlipCount] = useState(0)
  const showSketch = flipCount % 2 === 1
  const t = labels[lang]

  return (
    <button
      type="button"
      className="portrait"
      aria-label={t.showSketch}
      aria-pressed={showSketch}
      title={showSketch ? t.showPhoto : t.showSketch}
      onClick={() => setFlipCount(count => count + 1)}
    >
      <span className="portrait-disc" style={{ transform: `rotateY(${flipCount * 180}deg)` }}>
        <img
          className="portrait-photo"
          src="/profile-384.webp"
          srcSet="/profile-384.webp 384w, /profile-768.webp 768w"
          sizes="(max-width: 620px) clamp(136px, 40vw, 176px), 252px"
          alt=""
          width="384"
          height="384"
          fetchPriority="high"
          draggable={false}
        />
        <img className="portrait-sketch" src="/profile-sketch.png" alt="" width="1254" height="1254" draggable={false} />
      </span>
    </button>
  )
}

function Profile({ lang, notesUrl }: { lang: Language; notesUrl: string }) {
  const t = labels[lang]

  useLayoutEffect(() => {
    function redirectOldNotesLink() {
      if (window.location.hash === '#notes') {
        window.location.replace(notesUrl + window.location.search)
      }
    }

    // Cross-page anchors can be resolved before React mounts the target section.
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
    redirectOldNotesLink()
    window.addEventListener('hashchange', redirectOldNotesLink)
    return () => window.removeEventListener('hashchange', redirectOldNotesLink)
  }, [notesUrl])

  return (
    <>
      <div className="intro">
        <div>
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
        {projects.map(({ sites: [primary, ...links], role, card, start, description }) => (
          <article className="row project" key={primary.url}>
            <div className="project-heading">
              <h3><Link href={primary.url}>{primary.name}</Link></h3>
              <div className="project-links">
                {links.map(site => (
                  <Link key={site.url} href={site.url}>{site.name}</Link>
                ))}
              </div>
            </div>
            <span className="role"><ProjectRole role={role} card={card} lang={lang} /></span>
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
          <a key={note.slug} className="recent-note" href={notesUrl + note.slug + '/'}>
            <span className="note-title">{note[lang].title}</span>
            <NoteDate date={note.date} />
            <span className="forward" aria-hidden="true">→</span>
          </a>
        ))}
      </Section>
      <a className="notes-shortcut" href={notesUrl}>
        {t.viewNotes}
        <span aria-hidden="true" className="forward">→</span>
      </a>
    </>
  )
}

type AppProps = { path: string; initialLang: Language; year: number }

export default function App({ path, initialLang, year }: AppProps) {
  const [lang, setLang] = useState(initialLang)
  const t = labels[lang]
  const { isNotes, isTimeline, activeNote, title, description } = pageInfo(path, lang)
  const notesUrl = localizedPath('/notes/', lang)
  const home = isNotes || isTimeline ? localizedPath('/', lang) : ''

  // Old shared links use ?lang=en and initially receive the Korean HTML.
  useLayoutEffect(() => {
    if (new URLSearchParams(window.location.search).get('lang') === 'en') setLang('en')
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [lang, title, description])

  function changeLanguage(event: MouseEvent<HTMLAnchorElement>, next: Language) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    const url = new URL(window.location.href)
    url.pathname = localizedPath(path, next)
    url.searchParams.delete('lang')
    window.history.replaceState(window.history.state, '', url)
    setLang(next)
  }

  return (
    <div id="top" className={isTimeline ? 'page timeline-page' : 'page'}>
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
          <span className="nav-end">
            <a href={home + '#certifications'}>{t.certifications}</a>
            <a href={localizedPath('/timeline/', lang)} aria-current={isTimeline ? 'page' : undefined}>{t.timeline}</a>
            <a href={notesUrl} aria-current={activeNote ? 'location' : isNotes ? 'page' : undefined}>{t.notes}</a>
          </span>
        </nav>
        <div className="language">
          <a href={path} lang="ko" hrefLang="ko" aria-label="한국어" aria-current={lang === 'ko'} onClick={e => changeLanguage(e, 'ko')}>KO</a>
          <span aria-hidden="true">/</span>
          <a href={localizedPath(path, 'en')} lang="en" hrefLang="en" aria-label="English" aria-current={lang === 'en'} onClick={e => changeLanguage(e, 'en')}>EN</a>
        </div>
      </header>

      <main id="main">
        {isTimeline ? (
          <Timeline lang={lang} />
        ) : isNotes ? (
          <Notes lang={lang} notesUrl={notesUrl} activeNote={activeNote} />
        ) : (
          <Profile lang={lang} notesUrl={notesUrl} />
        )}
      </main>

      <footer>
        <span>© {year} Hyunjin Kim</span>
        <a href="#top">{t.top} <Arrow up /></a>
      </footer>
      <Reactions label={t.react} />
    </div>
  )
}
