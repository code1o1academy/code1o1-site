// Tells Bing and the other IndexNow search engines (ChatGPT search draws on Bing) that the site's pages
// have changed. Runs after each production build on Vercel; never fails the build.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const KEY = '413c86e3e0d162746a63aa32e6c99258'
const HOST = 'www.code1o1.com'
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

if (process.env.VERCEL_ENV !== 'production') {
  console.log('indexnow: skipped (not a production build)')
  process.exit(0)
}

try {
  const sitemap = fs.readFileSync(path.join(root, 'dist', 'sitemap.xml'), 'utf8')
  const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1])
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
    signal: AbortSignal.timeout(15000),
  })
  console.log(`indexnow: submitted ${urlList.length} URLs, HTTP ${res.status}`)
} catch (err) {
  console.log('indexnow: not submitted (' + err.message + ')')
}
