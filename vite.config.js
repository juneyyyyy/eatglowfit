import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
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
