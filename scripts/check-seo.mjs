#!/usr/bin/env node
/* Validates what the build actually put on disk. Run with `npm run seo:check`
   after `npm run build` — it is the cheap version of pasting the deployed URL
   into Google's Rich Results Test and Facebook's sharing debugger, and it
   catches the failures that are invisible in a browser: a second <title> that
   only crawlers trip over, a canonical pointing at the wrong host, an og:image
   that 404s once it is deployed.

   No dependencies — plain Node against dist/. */

import { readFile, stat } from 'node:fs/promises'
import { join } from 'node:path'

const DIST = join(process.cwd(), 'dist')
const problems = []
const notes = []

const fail = (msg) => problems.push(msg)
const ok = (msg) => notes.push(msg)

const exists = async (p) => {
  try {
    return (await stat(join(DIST, p))).isFile()
  } catch {
    return false
  }
}

const count = (html, re) => (html.match(re) || []).length
const attr = (html, re) => (html.match(re) || [])[1]

async function checkPage(file, path) {
  let html
  try {
    html = await readFile(join(DIST, file), 'utf8')
  } catch {
    return fail(`${path}: ${file} was not built`)
  }

  const titles = count(html, /<title>/g)
  if (titles !== 1) fail(`${path}: expected 1 <title>, found ${titles}`)

  const canonicals = count(html, /rel="canonical"/g)
  if (canonicals !== 1) fail(`${path}: expected 1 canonical, found ${canonicals}`)

  const title = attr(html, /<title>([^<]*)<\/title>/)
  if (title && title.length > 65) fail(`${path}: title is ${title.length} chars (aim for <= 60)`)

  const desc = attr(html, /<meta name="description" content="([^"]*)"/)
  if (!desc) fail(`${path}: no meta description`)
  else if (desc.length > 160) fail(`${path}: description is ${desc.length} chars (aim for <= 155)`)

  for (const tag of ['og:title', 'og:description', 'og:image', 'og:url', 'og:type']) {
    if (!html.includes(`property="${tag}"`)) fail(`${path}: missing ${tag}`)
  }
  if (!html.includes('name="twitter:card"')) fail(`${path}: missing twitter:card`)

  const canonical = attr(html, /rel="canonical" href="([^"]*)"/)
  const ogUrl = attr(html, /property="og:url" content="([^"]*)"/)
  if (canonical && ogUrl && canonical !== ogUrl) {
    fail(`${path}: canonical (${canonical}) and og:url (${ogUrl}) disagree`)
  }
  if (canonical && !canonical.startsWith('http')) {
    fail(`${path}: canonical is not absolute (${canonical})`)
  }

  /* Social crawlers will not resolve a relative og:image, and a missing file
     means a blank grey card on every share. */
  const ogImage = attr(html, /property="og:image" content="([^"]*)"/)
  if (ogImage) {
    if (!ogImage.startsWith('http')) fail(`${path}: og:image must be an absolute URL`)
    const local = ogImage.replace(/^https?:\/\/[^/]+/, '')
    if (!(await exists(local))) fail(`${path}: og:image ${local} is not in dist/`)
  }

  const blocks = count(html, /application\/ld\+json/g)
  if (blocks !== 1) fail(`${path}: expected 1 JSON-LD block, found ${blocks}`)
  const raw = attr(html, /<script type="application\/ld\+json" data-seo>([\s\S]*?)<\/script>/)
  if (!raw) return fail(`${path}: no JSON-LD found`)
  try {
    const data = JSON.parse(raw)
    const types = (data['@graph'] || []).map((n) => String(n['@type']))
    ok(`${path}: ${title}`)
    ok(`${path}: schema ${types.join(', ')}`)

    const biz = (data['@graph'] || []).find((n) => String(n['@type']).includes('LocalBusiness'))
    if (biz && !biz.address) {
      // Not fatal: the markup is valid without it, but the rich result is not.
      ok(`${path}: LocalBusiness has no postal address — set COMPANY.address in src/data.js to qualify for Google's local rich result`)
    }
  } catch (e) {
    fail(`${path}: JSON-LD does not parse (${e.message})`)
  }
}

async function main() {
  await checkPage('index.html', '/')
  await checkPage('privacy-policy/index.html', '/privacy-policy')

  for (const f of ['robots.txt', 'sitemap.xml', 'favicon.svg', 'og-image.png', 'site.webmanifest', 'apple-touch-icon.png']) {
    if (!(await exists(f))) fail(`dist/${f} is missing`)
  }

  /* Every URL the sitemap advertises must be a file we actually built,
     otherwise Search Console reports them as errors after the first crawl. */
  try {
    const xml = await readFile(join(DIST, 'sitemap.xml'), 'utf8')
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
    for (const loc of locs) {
      const p = new URL(loc).pathname
      const file = p === '/' ? 'index.html' : join(p.replace(/^\//, ''), 'index.html')
      if (!(await exists(file))) fail(`sitemap lists ${p} but dist/${file} does not exist`)
    }
    ok(`sitemap lists ${locs.length} URL(s), all present in dist/`)

    const robots = await readFile(join(DIST, 'robots.txt'), 'utf8')
    if (!robots.includes('Sitemap:')) fail('robots.txt does not point at the sitemap')
    if (/^Disallow: \/$/m.test(robots)) fail('robots.txt disallows the whole site')
  } catch (e) {
    fail(`sitemap/robots check failed: ${e.message}`)
  }

  for (const n of notes) console.log('  ' + n)
  if (problems.length) {
    console.error('\nSEO check failed:')
    for (const p of problems) console.error('  ✗ ' + p)
    process.exit(1)
  }
  console.log('\nSEO check passed.')
}

main()
