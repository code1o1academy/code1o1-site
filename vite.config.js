/* global process */
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { execFileSync } from 'node:child_process'

// After the browser build, also build the server entry and write a static HTML file
// for every page (scripts/prerender.mjs). Running it from here means it happens
// whatever build command the host uses, including a plain `vite build`.
function prerenderPages() {
  let isSsrBuild = false
  return {
    name: 'code1o1-prerender',
    apply: 'build',
    configResolved(config) {
      isSsrBuild = Boolean(config.build.ssr)
    },
    closeBundle() {
      if (isSsrBuild || process.env.CODE1O1_SKIP_PRERENDER) return
      const env = { ...process.env, CODE1O1_SKIP_PRERENDER: '1' }
      execFileSync('npx', ['vite', 'build', '--ssr', 'src/entry-server.jsx', '--outDir', 'dist-ssr', '--emptyOutDir'], { stdio: 'inherit', env })
      execFileSync(process.execPath, ['scripts/prerender.mjs'], { stdio: 'inherit', env })
      execFileSync(process.execPath, ['scripts/indexnow.mjs'], { stdio: 'inherit', env })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), prerenderPages()],
})
