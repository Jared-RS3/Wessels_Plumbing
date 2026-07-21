import { loadEnv } from 'vite'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { join, dirname } from 'node:path'

/* Build-time SEO.

   The site is client-rendered: index.html ships an empty <div id="root">, and
   App.jsx picks the page off window.location.pathname. That is fine for
   Googlebot, which renders JavaScript, but every other crawler that matters
   here does not — Facebook, WhatsApp, LinkedIn and Twitter read the raw HTML
   and stop. Without this plugin a WhatsApp share of /privacy-policy would
   preview the home page's title and description, because /privacy-policy is
   served by the SPA fallback and its raw bytes are index.html.

   So at build time we:
     1. inject each page's tags into its own HTML file,
     2. write a real dist/privacy-policy/index.html rather than relying on the
        fallback, and
     3. emit robots.txt and sitemap.xml from the same page list.

   Netlify matches static files before redirects, so (2) is served directly and
   the `/*` -> /index.html fallback in netlify.toml never sees the request. */

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

/* JSON-LD sits inside a script tag, where the only sequence that can break out
   is a literal `</script`. Escaping the slash keeps the JSON valid. */
const escJsonLd = (obj) => JSON.stringify(obj).replace(/<\/(script)/gi, '<\\/$1')

/* index.html carries a placeholder comment marking where the generated block
   goes, so the hand-written parts of the head — fonts, icons, viewport — stay
   under the author's control and are never touched. Injecting per page also
   means no page's tags ever have to be stripped back out of another's. */
const SLOT = '<!--seo-->'

function renderHead(tags) {
  const lines = [`<title>${esc(tags.title)}</title>`]

  for (const [k, v] of Object.entries(tags.metaNames))
    lines.push(`<meta name="${k}" content="${esc(v)}">`)
  for (const [k, v] of Object.entries(tags.metaProps))
    lines.push(`<meta property="${k}" content="${esc(v)}">`)
  for (const [k, v] of Object.entries(tags.twitter))
    lines.push(`<meta name="${k}" content="${esc(v)}">`)

  lines.push(`<link rel="canonical" href="${esc(tags.canonical)}">`)
  lines.push(`<script type="application/ld+json" data-seo>${escJsonLd(tags.jsonLd)}</script>`)

  return lines.join('\n')
}

/* Injection is strict: the slot must be there, and the document must not
   already carry a generated block. Appending to </head> as a fallback would
   quietly produce a second <title>, a second canonical and a second JSON-LD
   graph — markup that still renders fine in a browser, so nobody notices,
   while crawlers pick whichever they like. Failing the build is better. */
function injectHead(html, tags, label) {
  if (html.includes('data-seo')) {
    throw new Error(
      `[wessels-seo] ${label}: template already contains generated SEO tags. ` +
        `Build into a clean output directory.`,
    )
  }
  if (!html.includes(SLOT)) {
    throw new Error(
      `[wessels-seo] ${label}: index.html is missing the ${SLOT} placeholder, ` +
        `so there is nowhere to put the SEO tags. Restore it to index.html.`,
    )
  }
  /* Replacement passed as a function so `$` sequences in the generated markup
     stay literal — `priceRange: "$$"` would otherwise be collapsed to a single
     `$` by String.replace's substitution syntax. */
  return html.replace(SLOT, () => renderHead(tags))
}

function sitemap(paths, siteUrl, lastmod) {
  const urls = paths
    .map((p) =>
      [
        '  <url>',
        `    <loc>${esc(p === '/' ? siteUrl + '/' : siteUrl + p)}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        `    <changefreq>${p === '/' ? 'weekly' : 'yearly'}</changefreq>`,
        `    <priority>${p === '/' ? '1.0' : '0.3'}</priority>`,
        '  </url>',
      ].join('\n'),
    )
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
}

function robots(siteUrl) {
  return `# https://www.robotstxt.org/robotstxt.html
User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`
}

export default function seoPlugin() {
  let siteUrl = ''
  let outDir = 'dist'
  let root = process.cwd()
  let seo = null

  /* src/seo.js is plain ESM importing only src/data.js, so Node can load it
     directly — the browser and the build share one definition, unbundled. */
  const loadSeo = async () => (seo ||= await import('./src/seo.js'))

  return {
    name: 'wessels-seo',

    async configResolved(config) {
      root = config.root
      outDir = config.build.outDir || 'dist'
      siteUrl = (await loadSeo()).resolveSiteUrl(loadEnv(config.mode, config.root, 'VITE_'))
    },

    /* Dev: serve robots.txt and sitemap.xml so they can be verified locally
       rather than only after a deploy. */
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = (req.url || '').split('?')[0]
        if (url === '/robots.txt') {
          res.setHeader('Content-Type', 'text/plain; charset=utf-8')
          return res.end(robots(siteUrl))
        }
        if (url === '/sitemap.xml') {
          const { PATHS } = await loadSeo()
          res.setHeader('Content-Type', 'application/xml; charset=utf-8')
          return res.end(sitemap(PATHS, siteUrl, new Date().toISOString().slice(0, 10)))
        }
        next()
      })
    },

    /* In dev the head is filled here, since there is no build step to do it.
       During a build the slot is left alone so closeBundle can fill it per
       page, once Vite has finished rewriting the asset URLs. */
    transformIndexHtml: {
      order: 'post',
      async handler(html, ctx) {
        if (!ctx.server) return html
        return injectHead(html, (await loadSeo()).headTags('/', siteUrl), 'dev server')
      },
    },

    async generateBundle() {
      const { PATHS } = await loadSeo()
      const lastmod = new Date().toISOString().slice(0, 10)
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots(siteUrl) })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: sitemap(PATHS, siteUrl, lastmod),
      })
    },

    /* Runs once dist/index.html is on disk, so every copy we write already
       points at the final hashed bundle. */
    async closeBundle() {
      const { PATHS, headTags } = await loadSeo()
      const dist = join(root, outDir)
      const template = await readFile(join(dist, 'index.html'), 'utf8')

      for (const path of PATHS) {
        const html = injectHead(template, headTags(path, siteUrl), path)
        const file =
          path === '/'
            ? join(dist, 'index.html')
            : join(dist, path.replace(/^\//, ''), 'index.html')
        await mkdir(dirname(file), { recursive: true })
        await writeFile(file, html, 'utf8')
      }
    },
  }
}
