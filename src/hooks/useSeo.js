import { useEffect } from 'react'
import { headTags } from '../seo.js'

/* Applies the <head> for a given path at runtime.

   index.html and the prerendered /privacy-policy/index.html already ship the
   correct tags for crawlers that do not run JavaScript, so this hook is not
   what makes the site indexable — it keeps the head correct for anything that
   changes it after load (a client-side route, a share button reading og:url)
   and guarantees the two sources can never disagree, because both are built
   from headTags() in src/seo.js.

   Every tag is looked up before it is created, so running this over markup
   that already contains the tags updates them in place instead of producing a
   second copy that scrapers would then have to choose between. */

function upsert(selector, create, apply) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = create()
    document.head.appendChild(el)
  }
  apply(el)
  return el
}

function setMeta(attr, key, content) {
  if (content == null || content === '') return
  upsert(
    `meta[${attr}="${key}"]`,
    () => {
      const el = document.createElement('meta')
      el.setAttribute(attr, key)
      return el
    },
    (el) => el.setAttribute('content', content),
  )
}

export function applySeo(path) {
  const tags = headTags(path)

  document.title = tags.title
  document.documentElement.lang = 'en-ZA'

  for (const [k, v] of Object.entries(tags.metaNames)) setMeta('name', k, v)
  for (const [k, v] of Object.entries(tags.metaProps)) setMeta('property', k, v)
  /* Twitter's crawler accepts either attribute; `name` is what it documents. */
  for (const [k, v] of Object.entries(tags.twitter)) setMeta('name', k, v)

  upsert(
    'link[rel="canonical"]',
    () => {
      const el = document.createElement('link')
      el.rel = 'canonical'
      return el
    },
    (el) => el.setAttribute('href', tags.canonical),
  )

  upsert(
    'script[type="application/ld+json"][data-seo]',
    () => {
      const el = document.createElement('script')
      el.type = 'application/ld+json'
      el.setAttribute('data-seo', '')
      return el
    },
    (el) => {
      const next = JSON.stringify(tags.jsonLd)
      // Rewriting identical JSON would make some crawlers re-parse for nothing.
      if (el.textContent !== next) el.textContent = next
    },
  )
}

export function useSeo(path) {
  useEffect(() => {
    applySeo(path)
  }, [path])
}
