import { labels, notes, type Language, type Note } from './content'
import Print from './Print'

type NotesProps = { lang: Language; query: string; activeNote?: Note }

function NoteLinks({ lang, query, activeNote }: NotesProps) {
  return (
    <div className="notes-list">
      {notes.filter(note => note !== activeNote).map(note => (
        <a key={note.slug} href={'/notes/' + note.slug + '/' + query}>
          <span className="source">{note.project}</span>
          <span>{note[lang].title}</span>
          <span aria-hidden="true" className="forward">→</span>
        </a>
      ))}
    </div>
  )
}

export default function Notes({ lang, query, activeNote }: NotesProps) {
  const t = labels[lang]

  if (activeNote) {
    const { title, paragraphs } = activeNote[lang]
    return (
      <>
        <article className="note">
          <div className="note-meta">
            <a className="back-link" href={'/notes/' + query}>
              <span aria-hidden="true">←</span> {t.allNotes}
            </a>
            <span className="source">{activeNote.project}</span>
          </div>
          <h1>{title}</h1>
          <div className="story">
            {paragraphs.map(p => <p key={p}>{p}</p>)}
          </div>
        </article>
        <section aria-labelledby="other-notes">
          <h2 id="other-notes">{t.otherNotes}</h2>
          <NoteLinks lang={lang} query={query} activeNote={activeNote} />
        </section>
      </>
    )
  }

  return (
    <>
      <div className="notes-intro">
        <div>
          <a className="back-link" href={'/' + query}>
            <span aria-hidden="true">←</span> {t.profile}
          </a>
          <h1>{t.notes}</h1>
        </div>
        <Print />
      </div>
      <NoteLinks lang={lang} query={query} />
    </>
  )
}
