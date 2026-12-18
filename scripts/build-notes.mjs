import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { marked } from 'marked'

// Compile local Markdown once so Vite's config and the browser use the same HTML.
function readNote(file) {
  const tokens = marked.lexer(readFileSync(file, 'utf8'))
  const heading = tokens.shift()
  const intro = tokens.find(token => token.type !== 'space')
  if (heading?.type !== 'heading' || heading.depth !== 1 || intro?.type !== 'paragraph') {
    throw new Error(`${file} must start with an H1 and an introductory paragraph`)
  }
  return { title: heading.text, description: intro.text, html: marked.parser(tokens) }
}

const notes = {}
for (const file of readdirSync('notes')) {
  if (!file.endsWith('.ko.md')) continue
  const slug = file.slice(0, -'.ko.md'.length)
  notes[slug] = { slug, ko: readNote('notes/' + file), en: readNote(`notes/${slug}.en.md`) }
}
writeFileSync('src/notes.generated.json', JSON.stringify(notes, null, 2) + '\n')
