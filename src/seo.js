/* ============================================================
   Wessels Plumbing — SEO source of truth
   ------------------------------------------------------------
   Everything a crawler reads lives here: per-page titles and
   descriptions, and the JSON-LD structured data built from the
   same content the page renders (src/data.js), so the markup can
   never drift from what a visitor actually sees.

   This module is imported from two places:
     • the browser, via src/hooks/useSeo.js (runtime <head>), and
     • Node, via vite-plugin-seo.js (sitemap, robots, prerender).
   So it must stay free of anything browser-only — no `document`,
   no bare `import.meta.env` (see resolveSiteUrl below).
   ============================================================ */

import {
  PHONE_DISPLAY,
  PHONE_TEL,
  EMAIL,
  WHATSAPP,
  COMPANY,
  OWNER,
  services,
  areas,
  faqs,
} from './data.js'

/* The live origin, no trailing slash. Override with VITE_SITE_URL when the
   domain changes or for a staging build — every canonical, og:url, sitemap
   entry and JSON-LD @id is derived from this one value. */
export const DEFAULT_SITE_URL = 'https://wesselsplumbing.co.za'

export function resolveSiteUrl(env) {
  const raw = (env && env.VITE_SITE_URL) || DEFAULT_SITE_URL
  return raw.trim().replace(/\/+$/, '')
}

/* In the browser Vite inlines `import.meta.env`; in Node it is undefined, so
   the optional chain falls through to the default. */
export const SITE_URL = resolveSiteUrl(import.meta.env)

/* 1200x630 social card. Regenerate with `npm run og`. */
export const OG_IMAGE = '/og-image.png'
export const OG_IMAGE_W = 1200
export const OG_IMAGE_H = 630

const FOUNDED = '2020'

export const abs = (path, siteUrl = SITE_URL) =>
  path.startsWith('http') ? path : siteUrl + (path.startsWith('/') ? path : '/' + path)

/* ---------- Per-page meta ----------------------------------
   Titles are kept under ~60 characters and descriptions under ~155 so search
   engines show them whole rather than truncating mid-sentence. */
export const PAGES = {
  '/': {
    title: 'Wessels Plumbing | 24/7 Emergency Plumbers, Cape Town',
    description:
      '24/7 emergency plumbers in Cape Town, East London and the Eastern Cape. Burst pipes, blocked drains, geysers and COC certificates. Price agreed upfront.',
    ogType: 'website',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Wessels Plumbing',
    description:
      'How Wessels Plumbing collects, uses and protects the personal information you share through this website, and the rights you have over it under POPIA.',
    ogType: 'article',
  },
}

export const PATHS = Object.keys(PAGES)

export function pageMeta(path, siteUrl = SITE_URL) {
  const key = normalisePath(path)
  const page = PAGES[key] || PAGES['/']
  return {
    ...page,
    path: key,
    canonical: key === '/' ? siteUrl + '/' : siteUrl + key,
    image: abs(OG_IMAGE, siteUrl),
  }
}

export function normalisePath(path) {
  const clean = (path || '/').split('?')[0].split('#')[0].replace(/\/+$/, '')
  return clean === '' ? '/' : clean
}

/* ---------- Structured data --------------------------------
   Schema.org JSON-LD. Google reads this to build the local business panel and
   to understand what the company does and where. Every value is pulled from
   data.js, and anything unknown (registration number, street address) is left
   out entirely rather than guessed — invented markup is worse than none. */

/* The business itself, referenced by @id from the other graphs so search
   engines treat them as one entity rather than three. */
export function businessSchema(siteUrl = SITE_URL) {
  const id = siteUrl + '/#business'

  const node = {
    '@type': ['Plumber', 'LocalBusiness'],
    '@id': id,
    name: COMPANY.tradingName,
    legalName: COMPANY.legalName,
    url: siteUrl + '/',
    telephone: PHONE_TEL.replace('tel:', '').replace(/^0/, '+27'),
    email: EMAIL,
    image: abs(OG_IMAGE, siteUrl),
    logo: abs(OG_IMAGE, siteUrl),
    description: PAGES['/'].description,
    foundingDate: FOUNDED,
    priceRange: '$$',
    currenciesAccepted: 'ZAR',
    /* WhatsApp is the only other profile the business publishes. Add Facebook /
       Google Business Profile URLs here as they come online — sameAs is how
       Google links this markup to those listings. */
    sameAs: [WHATSAPP],
    areaServed: areas
      .filter((a) => a.name !== 'Surrounds')
      .map((a) => ({ '@type': 'Place', name: a.name })),
    /* 24/7, which is the single strongest differentiator this business has. */
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday', 'Tuesday', 'Wednesday', 'Thursday',
          'Friday', 'Saturday', 'Sunday',
        ],
        opens: '00:00',
        closes: '23:59',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Plumbing services',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: s.title,
          description: s.body,
          provider: { '@id': id },
        },
      })),
    },
    potentialAction: {
      '@type': 'ReserveAction',
      target: siteUrl + '/#quote',
      name: 'Request a quote',
    },
  }

  /* ECTA s43 details are optional in data.js. A LocalBusiness only qualifies
     for Google's local rich result once it has a real postal address, so fill
     COMPANY.address in when it is available. */
  if (COMPANY.address) {
    node.address = {
      '@type': 'PostalAddress',
      streetAddress: COMPANY.address,
      addressCountry: 'ZA',
    }
  }
  if (COMPANY.vatNumber) node.vatID = COMPANY.vatNumber
  if (COMPANY.regNumber) node.identifier = COMPANY.regNumber
  if (OWNER.name && !OWNER.name.startsWith('[')) {
    node.founder = { '@type': 'Person', name: OWNER.name, jobTitle: OWNER.title }
  }

  /* Deliberately no aggregateRating / Review markup. The testimonials on this
     site are collected and published by the business itself, and Google does
     not allow self-serving review markup for LocalBusiness — it earns a manual
     action rather than stars. Real stars come from the Google Business Profile. */

  return node
}

export function websiteSchema(siteUrl = SITE_URL) {
  return {
    '@type': 'WebSite',
    '@id': siteUrl + '/#website',
    url: siteUrl + '/',
    name: COMPANY.tradingName,
    inLanguage: 'en-ZA',
    publisher: { '@id': siteUrl + '/#business' },
  }
}

export function webPageSchema(path, siteUrl = SITE_URL) {
  const meta = pageMeta(path, siteUrl)
  return {
    '@type': 'WebPage',
    '@id': meta.canonical + '#webpage',
    url: meta.canonical,
    name: meta.title,
    description: meta.description,
    inLanguage: 'en-ZA',
    isPartOf: { '@id': siteUrl + '/#website' },
    about: { '@id': siteUrl + '/#business' },
    primaryImageOfPage: meta.image,
  }
}

/* Still valid structured data, though note Google now only renders FAQ rich
   results for government and health sites. It costs nothing, keeps the answers
   machine-readable for other engines and assistants, and is trivially correct
   because it is generated from the FAQ the page already renders. */
export function faqSchema() {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

export function breadcrumbSchema(path, siteUrl = SITE_URL) {
  const meta = pageMeta(path, siteUrl)
  if (meta.path === '/') return null
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl + '/' },
      { '@type': 'ListItem', position: 2, name: meta.title.split(' | ')[0], item: meta.canonical },
    ],
  }
}

/* One @graph per page keeps every node in a single script tag, which is what
   Google recommends and makes the cross-references above resolvable. */
export function schemaFor(path, siteUrl = SITE_URL) {
  const key = normalisePath(path)
  const graph = [
    businessSchema(siteUrl),
    websiteSchema(siteUrl),
    webPageSchema(key, siteUrl),
  ]
  if (key === '/') graph.push(faqSchema())
  const crumbs = breadcrumbSchema(key, siteUrl)
  if (crumbs) graph.push(crumbs)

  return { '@context': 'https://schema.org', '@graph': graph }
}

/* ---------- Head tag list ----------------------------------
   Returned as plain data so the runtime hook and the build-time prerenderer
   emit byte-identical tags from one definition. */
export function headTags(path, siteUrl = SITE_URL) {
  const m = pageMeta(path, siteUrl)

  return {
    title: m.title,
    canonical: m.canonical,
    metaNames: {
      description: m.description,
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      author: COMPANY.legalName,
      'theme-color': '#0383f4',
      'format-detection': 'telephone=yes',
      /* Not a ranking signal anywhere, but some local directories and
         aggregators still scrape geo meta for South African listings. */
      'geo.region': 'ZA',
      'geo.placename': 'Cape Town, East London, Eastern Cape',
    },
    metaProps: {
      'og:type': m.ogType,
      'og:site_name': COMPANY.tradingName,
      'og:locale': 'en_ZA',
      'og:title': m.title,
      'og:description': m.description,
      'og:url': m.canonical,
      'og:image': m.image,
      'og:image:width': String(OG_IMAGE_W),
      'og:image:height': String(OG_IMAGE_H),
      'og:image:alt': `${COMPANY.tradingName} — 24/7 emergency plumbers`,
    },
    twitter: {
      'twitter:card': 'summary_large_image',
      'twitter:title': m.title,
      'twitter:description': m.description,
      'twitter:image': m.image,
      'twitter:image:alt': `${COMPANY.tradingName} — 24/7 emergency plumbers`,
    },
    jsonLd: schemaFor(path, siteUrl),
    phone: PHONE_DISPLAY,
  }
}
