import { labels, notes, type Language } from './content.ts'

export function localizedPath(path: string, lang: Language) {
  return lang === 'en' ? '/en' + path : path
}

export function pageInfo(path: string, lang: Language) {
  const [, section, slug] = path.split('/')
  const isNotes = section === 'notes'
  const isTimeline = section === 'timeline'
  const activeNote = isNotes ? notes.find(note => note.slug === slug) : undefined
  const name = lang === 'ko' ? '김현진' : 'Hyunjin Kim'
  const otherName = lang === 'ko' ? 'Hyunjin Kim' : '김현진'
  const t = labels[lang]
  const story = activeNote?.[lang]
  let title = name + ' — ' + otherName
  let description = t.profileDescription
  if (isTimeline) {
    title = t.timeline + ' — ' + name
    description = t.timelineDescription
  } else if (isNotes) {
    title = (story?.title ?? t.notes) + ' — ' + name
    description = story && 'description' in story ? story.description : story?.paragraphs[0] ?? t.notesDescription
  }
  return { isNotes, isTimeline, activeNote, title, description }
}
