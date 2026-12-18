import { labels, notes, type Language, type Note } from './content.ts'
import { localizedPath } from './pages.ts'

type NotesProps = { lang: Language; notesUrl: string; activeNote?: Note }

export function NoteDate({ date }: { date: string }) {
  return <time className="date" dateTime={date}>{date.replaceAll('-', '.')}</time>
}

function NoteLinks({ lang, notesUrl, activeNote }: NotesProps) {
  return (
    <div className="notes-list">
      {notes.filter(note => note !== activeNote).map(note => (
        <a key={note.slug} href={notesUrl + note.slug + '/'}>
          <span className="source">{note.project}</span>
          <span className="note-title">{note[lang].title}</span>
          <NoteDate date={note.date} />
          <span aria-hidden="true" className="forward">→</span>
        </a>
      ))}
    </div>
  )
}

export default function Notes({ lang, notesUrl, activeNote }: NotesProps) {
  const t = labels[lang]

  if (activeNote) {
    const story = activeNote[lang]
    return (
      <>
        <article className="note">
          <div className="note-meta">
            <a className="back-link" href={notesUrl}>
              <span aria-hidden="true">←</span> {t.allNotes}
            </a>
            <span className="note-info">
              <span className="source">{activeNote.project}</span>
              <NoteDate date={activeNote.date} />
            </span>
          </div>
          <h1>{story.title}</h1>
          {'html' in story ? (
            <div className="story" dangerouslySetInnerHTML={{ __html: story.html }} />
          ) : (
            <div className="story">
              {story.paragraphs.map(p => <p key={p}>{p}</p>)}
            </div>
          )}
        </article>
        <section aria-labelledby="other-notes">
          <h2 id="other-notes">{t.otherNotes}</h2>
          <NoteLinks lang={lang} notesUrl={notesUrl} activeNote={activeNote} />
        </section>
      </>
    )
  }

  return (
    <>
      <div className="notes-intro">
        <div>
          <a className="back-link" href={localizedPath('/', lang)}>
            <span aria-hidden="true">←</span> {t.profile}
          </a>
          <h1>{t.notes}</h1>
        </div>
        <img className="notes-cat" src="/cat.png" width="1475" height="1067" alt="" />
      </div>
      <NoteLinks lang={lang} notesUrl={notesUrl} />
    </>
  )
}
