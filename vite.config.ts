import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import App from './src/App.tsx'
import { notes } from './src/content.ts'
import { localizedPath, pageInfo } from './src/pages.ts'

function escapeHtml(text: string) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'static-pages',
      apply: 'build',
      enforce: 'post',
      generateBundle(_, bundle) {
        const entry = bundle['index.html']
        if (entry?.type !== 'asset') this.error('Missing index.html')
        const template = typeof entry.source === 'string' ? entry.source : new TextDecoder().decode(entry.source)
        const root = '<div id="root"></div>'
        if (!template.includes(root)) this.error('Missing empty #root in index.html')

        const year = new Date().getFullYear()
        const paths = ['/', '/timeline/', '/notes/', ...notes.map(note => `/notes/${note.slug}/`)]
        for (const lang of ['ko', 'en'] as const) {
          for (const path of paths) {
            const { title, description } = pageInfo(path, lang)
            const body = renderToString(createElement(App, { path, initialLang: lang, year }))
            const source = template
              .replace('<html lang="ko">', `<html lang="${lang}">`)
              .replace(/<title>.*?<\/title>/, () => `<title>${escapeHtml(title)}</title>`)
              .replace(/<meta name="description"[^>]*>/, () => `<meta name="description" content="${escapeHtml(description)}" />`)
              .replace(root, () => `<div id="root" data-year="${year}">${body}</div>`)
            const fileName = localizedPath(path, lang).slice(1) + 'index.html'
            if (fileName === 'index.html') entry.source = source
            else this.emitFile({ type: 'asset', fileName, source })
          }
        }
      },
    },
  ],
})
