import { newsletter } from './newsletter.js'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  server: { fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.private/**', '**/*.sqlite*'] } },
  plugins: [
    {
      name: 'newsletter',
      configureServer(server) { server.middlewares.use(newsletter()) },
      configurePreviewServer(server) { server.middlewares.use(newsletter()) },
    },
    react(),
    {
      name: 'static-tab-pages',
      enforce: 'post',
      generateBundle(_, bundle) {
        // Static hosts need an entry page for direct visits and refreshes.
        for (const tab of ['about', 'transformations', 'packages', 'contact']) {
          for (const fileName of [tab + '.html', tab + '/index.html']) {
            this.emitFile({
              type: 'asset',
              fileName,
              source: bundle['index.html'].source,
            })
          }
        }
      },
    },
  ],
})
