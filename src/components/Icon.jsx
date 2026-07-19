/* ============================================================
   Icon — single source of truth for every inline SVG on the site.
   `name` picks the path set; extra props (className, strokeWidth,
   width, height…) pass straight through to the <svg>.
   ============================================================ */

// Line icons (fill:none, stroke:currentColor) used across services,
// steps, why-us, footer contact, etc.
const LINE = {
  burst: <><path d="M12 2v6" /><path d="M5 8h14a2 2 0 0 1 2 2v2a4 4 0 0 1-4 4h-1" /><path d="M16 16v3a3 3 0 0 1-6 0v-1" /><path d="M5 8v3a4 4 0 0 0 4 4h1" /></>,
  drain: <><circle cx="12" cy="12" r="9" /><path d="M12 3v18M3 12h18M6 6l12 12M18 6 6 18" /></>,
  geyserInstall: <><rect x="6" y="2" width="12" height="20" rx="3" /><circle cx="12" cy="9" r="2.4" /><path d="M9 16h6" /></>,
  geyserRepair: <><path d="M14.7 6.3a4 4 0 0 0 5 5l-7.9 7.9a2.1 2.1 0 0 1-3-3l7.9-7.9a4 4 0 0 0-2 2Z" /><path d="m9 9-3 3" /></>,
  bath: <><path d="M4 12V6a2 2 0 0 1 2-2 2 2 0 0 1 2 2" /><path d="M2 12h20v3a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4Z" /><path d="M6 19v2M18 19v2" /></>,
  kitchen: <><path d="M9 3v6M6 3v6a3 3 0 0 0 3 3v9M15 3c-1.5 0-2 2-2 4s.5 4 2 4v9" /></>,
  pressure: <><circle cx="7" cy="17" r="3" /><path d="M10 14 21 3" /><path d="M16 3h5v5" /></>,
  tank: <><rect x="5" y="3" width="14" height="18" rx="4" /><path d="M5 8h14" /><path d="M9 14h6" /></>,
  pump: <><circle cx="12" cy="13" r="6" /><path d="M12 7V3M9 3h6" /><path d="m16.5 9 2.5-2.5" /></>,
  filter: <><path d="M3 4h18l-7 8v7l-4 2v-9L3 4Z" /></>,
  contract: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><polyline points="14 2 14 8 20 8" /><path d="M9 13l2 2 4-4" /></>,
  emergency: <><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" /></>,
  commercial: <><path d="M3 21h18M5 21V7l7-4 7 4v14" /><path d="M9 21v-6h6v6" /><path d="M9 11h.01M15 11h.01" /></>,
  coc: <><circle cx="12" cy="9" r="6" /><path d="M9 9l2 2 4-4" /><path d="M8.5 14 7 22l5-3 5 3-1.5-8" /></>,
  pin: <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z" /><circle cx="12" cy="10" r="3" /></>,
  plus: <><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></>,
  arrow: <><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></>,
  phone: <><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" /></>,
  check: <><polyline points="20 6 9 17 4 12" /></>,
  bolt: <><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></>,
  shieldCheck: <><path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></>,
  shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /></>,
  dollar: <><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></>,
  truck: <><path d="M1 3h15v13H1z" /><path d="M16 8h4l3 3v5h-7V8z" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></>,
  drop: <><path d="M12 2.5c-3.5 4.2-6 7.5-6 11a6 6 0 0 0 12 0c0-3.5-2.5-6.8-6-11Z" /></>,
  mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 5L2 7" /></>,
  clock: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>,
}

// Solid fill icons (stars, social brand marks).
const SOLID = {
  star: <path d="M12 2l3 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.9 21l1.2-6.8-5-4.9 6.9-1L12 2Z" />,
  facebookRound: <path d="M24 12a12 12 0 1 0-13.875 11.854v-8.385H7.078V12h3.047V9.356c0-3.007 1.792-4.668 4.533-4.668 1.312 0 2.686.234 2.686.234v2.953H15.83c-1.49 0-1.955.925-1.955 1.874V12h3.328l-.532 3.469h-2.796v8.385A12.002 12.002 0 0 0 24 12Z" />,
  facebook: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z" />,
  whatsapp: <path d="M12 2a10 10 0 0 0-8.5 15.3L2 22l4.8-1.5A10 10 0 1 0 12 2Zm5.1 14.1c-.2.6-1.2 1.1-1.7 1.2-.5.1-1 .1-1.7-.1-.4-.1-.9-.3-1.5-.6-2.7-1.2-4.4-3.9-4.6-4.1-.1-.2-1-1.4-1-2.6s.6-1.8.9-2.1c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .5l-.4.6c-.1.2-.3.3-.1.6.1.2.6 1 1.3 1.6.9.8 1.6 1 1.8 1.1.2.1.4.1.5-.1l.6-.7c.2-.2.3-.2.5-.1l1.8.9c.2.1.4.2.4.3.1.1.1.5-.1 1Z" />,
}

// Instagram mixes a stroked frame with a filled dot, so it's spelled out.
function Instagram(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default function Icon({ name, ...props }) {
  if (name === 'instagram') return <Instagram {...props} />

  if (SOLID[name]) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        {SOLID[name]}
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {LINE[name]}
    </svg>
  )
}
