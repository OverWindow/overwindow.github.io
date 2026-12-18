import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { notes } from './src/content.ts'

function escapeHtml(text: string) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'note-pages',
      enforce: 'post',
      generateBundle(_, bundle) {
        // Emit a directory index per post so shared links work on static hosts.
        const page = bundle['notes/index.html']
        if (page?.type !== 'asset') this.error('Missing notes/index.html')
        const html = typeof page.source === 'string' ? page.source : new TextDecoder().decode(page.source)
        for (const { slug, ko } of notes) {
          this.emitFile({
            type: 'asset',
            fileName: `notes/${slug}/index.html`,
            source: html
              .replace(/<title>.*?<\/title>/, () => `<title>${escapeHtml(ko.title)} — 김현진</title>`)
              .replace(/<meta name="description"[^>]*>/, () =>
                `<meta name="description" content="${escapeHtml(ko.paragraphs[0])}" />`),
          })
        }
      },
    },
  ],
  build: {
    rolldownOptions: {
      input: ['./index.html', './notes/index.html'],
    },
  },
})
