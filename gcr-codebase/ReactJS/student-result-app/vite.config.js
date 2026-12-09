import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// This project uses the classic React layout: public/index.html + src/index.js.
// Vite normally wants index.html in the project root, so this small plugin
// serves public/index.html in dev and builds it as dist/index.html.
const HTML_ENTRY = path.resolve(import.meta.dirname, 'public/index.html')

function publicIndexHtml() {
  return {
    name: 'public-index-html',
    // run after Vite's own HTML plugin, so the built page exists when we rename it
    enforce: 'post',

    // dev server: answer "/" and "/index.html" with public/index.html
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url.split('?')[0]
        if (url !== '/' && url !== '/index.html') return next()

        try {
          const html = fs.readFileSync(HTML_ENTRY, 'utf-8')
          const transformed = await server.transformIndexHtml(req.url, html)
          res.setHeader('Content-Type', 'text/html')
          res.end(transformed)
        } catch (err) {
          next(err)
        }
      })
    },

    // build: the entry is public/index.html, but it should come out as dist/index.html
    generateBundle(_, bundle) {
      const page = bundle['public/index.html']
      if (page) page.fileName = 'index.html'
    },
  }
}

export default defineConfig({
  plugins: [react(), publicIndexHtml()],
  // public/ only holds index.html here, so don't copy it as a static folder
  publicDir: false,
  server: { port: 5173 },
  build: {
    rollupOptions: {
      input: HTML_ENTRY,
    },
  },
})
