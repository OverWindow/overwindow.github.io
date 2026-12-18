import { labels, notes, type Language } from './content.ts'

export function localizedPath(path: string, lang: Language) {
  return lang === 'en' ? '/en' + path : path
}

export function pageInfo(path: string, lang: Language) {
  const [, section, slug] = path.split('/')
  const isNotes = section === 'notes'
  const activeNote = isNotes ? notes.find(note => note.slug === slug) : undefined
  const name = lang === 'ko' ? '김현진' : 'Hyunjin Kim'
  const otherName = lang === 'ko' ? 'Hyunjin Kim' : '김현진'
  const t = labels[lang]
  const title = isNotes ? (activeNote?.[lang].title ?? t.notes) + ' — ' + name : name + ' — ' + otherName
  const story = activeNote?.[lang]
  const description = story && 'description' in story
    ? story.description
    : story?.paragraphs[0] ?? (isNotes ? t.notesDescription : t.profileDescription)
  return { isNotes, activeNote, title, description }
}
