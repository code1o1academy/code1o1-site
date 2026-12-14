// Writes a static HTML file for every page after `vite build`, so search engines and
// AI assistants can read the site without running JavaScript. The browser then
// attaches React to this HTML as before.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')

const { render, css, COURSES } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href)
const { PAGE_PATHS, headTags, sitemapXml, robotsTxt, llmsTxt } = await import(pathToFileURL(path.join(root, 'src', 'seo.js')).href)

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
// Preload the main body font so text paints in the right face first time.
const fontFile = fs.readdirSync(path.join(dist, 'assets')).find(f => /^instrument-sans-latin-wdth-normal-.*\.woff2$/.test(f))
const fontPreload = fontFile ? `<link rel="preload" href="/assets/${fontFile}" as="font" type="font/woff2" crossorigin>\n    ` : ''
if (!template.includes('<div id="root"></div>') || !template.includes('<title>Code1o1</title>')) {
  throw new Error('prerender: index.html template markers not found')
}

for (const [page, urlPath] of Object.entries(PAGE_PATHS)) {
  const appHtml = render(page)
  const html = template
    .replace('<title>Code1o1</title>', `${fontPreload}${headTags(page, COURSES)}\n    <style id="c101-styles">${css}</style>`)
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
  const outDir = urlPath === '/' ? dist : path.join(dist, urlPath.slice(1))
  fs.mkdirSync(outDir, { recursive: true })
  fs.writeFileSync(path.join(outDir, 'index.html'), html)
  console.log(`prerendered ${urlPath} (${Math.round(html.length / 1024)} kB)`)
}

const today = new Date().toISOString().slice(0, 10)
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemapXml(today))
fs.writeFileSync(path.join(dist, 'robots.txt'), robotsTxt())
fs.writeFileSync(path.join(dist, 'llms.txt'), llmsTxt(COURSES))
console.log('wrote sitemap.xml, robots.txt, llms.txt')
