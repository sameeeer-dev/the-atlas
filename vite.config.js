
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/the-atlas/',

  server: {
    proxy: {
      '/worldbank': {
        target: 'https://api.worldbank.org',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/worldbank/, '')
      }
    }
  }
})
