import { useState } from 'react'
import { labels, type Language } from './content.ts'
import { Link } from './Links.tsx'
import { localizedPath } from './pages.ts'
import ProjectRole from './ProjectRole.tsx'
import { timelineByYear, type Category, type Entry } from './timelineData.ts'

const filters = ['all', 'project', 'activity', 'award', 'certificate'] as const
const copy = {
  ko: {
    filter: '기록 유형', all: '전체', project: '프로젝트', activity: '활동', award: '수상', certificate: '자격·수료',
    newest: '최신순', oldest: '오래된순', expired: '만료',
  },
  en: {
    filter: 'Filter by category', all: 'All', project: 'Projects', activity: 'Activities', award: 'Awards', certificate: 'Certificates',
    newest: 'Newest first', oldest: 'Oldest first', expired: 'Expired',
  },
}
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function CategoryIcon({ category }: { category: Category }) {
  const paths = {
    project: 'M3 6a2 2 0 0 1 2-2h5l2.5 3H19a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z',
    activity: 'M5 21V4c5-4 9 4 15 0v10c-6 4-10-4-15 0',
    award: 'M7 3h10v6a5 5 0 0 1-10 0ZM7 5H3v2a5 5 0 0 0 5 5m9-7h4v2a5 5 0 0 1-5 5m-4 2v6m-4 1h8',
    certificate: 'M18 9a6 6 0 1 1-12 0 6 6 0 0 1 12 0ZM8.5 14 7 22l5-3 5 3-1.5-8',
  }
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[category]} />
    </svg>
  )
}

function EventRow({ event, lang }: { event: Entry; lang: Language }) {
  const { date, end, title, detail, role, card, url, category, expired } = event
  const month = Number(date.slice(5))
  return (
    <li className={expired ? 'expired' : undefined}>
      <time dateTime={date.replace('.', '-')}>{lang === 'ko' ? month + '월' : months[month - 1]}</time>
      <div className="timeline-text">
        <h3>{url ? <Link href={url}>{title[lang]}</Link> : title[lang]}</h3>
        <p>
          {role && <><ProjectRole role={role} card={card} lang={lang} /> · </>}
          {detail[lang]}
          {end && <> · {date} — {end === 'present' ? labels[lang].now : end}</>}
          {expired && ' · ' + copy[lang].expired}
        </p>
      </div>
      <span className="timeline-category"><CategoryIcon category={category} />{copy[lang][category]}</span>
    </li>
  )
}

export default function Timeline({ lang }: { lang: Language }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>('all')
  const [oldestFirst, setOldestFirst] = useState(false)
  const t = labels[lang]
  const c = copy[lang]
  const years = timelineByYear(filter, oldestFirst)

  return (
    <>
      <div className="notes-intro timeline-intro">
        <div>
          <a className="back-link" href={localizedPath('/', lang)}>
            <span aria-hidden="true">←</span> {t.profile}
          </a>
          <h1>{t.timeline}</h1>
        </div>
        <img src="/alarm-clock.svg" width="212" height="164" alt="" />
      </div>

      <div className="timeline-controls">
        <div role="group" aria-label={c.filter} className="timeline-filters">
          {filters.map(key => (
            <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}>
              {c[key]}
            </button>
          ))}
        </div>
        <button type="button" className="timeline-sort" onClick={() => setOldestFirst(!oldestFirst)}>
          <svg width="17" height="17" viewBox="0 0 18 18" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={oldestFirst ? 'M4 15V3m-3 3 3-3 3 3M9 4h3M9 9h5M9 14h7' : 'M4 3v12m-3-3 3 3 3-3M9 4h7M9 9h5M9 14h3'} />
          </svg>
          {oldestFirst ? c.oldest : c.newest}
        </button>
      </div>

      <div className="timeline">
        {Array.from(years, ([year, events]) => (
          <section className="timeline-year" key={year} aria-labelledby={'year-' + year}>
            <h2 id={'year-' + year}>{year}</h2>
            <ol>
              {events.map(event => <EventRow key={event.date + event.title.en} event={event} lang={lang} />)}
            </ol>
          </section>
        ))}
      </div>
    </>
  )
}
