/* ============================================================
   Wessels Plumbing — site content
   All copy/data lifted from the original wessels/site.js so the
   components stay presentational.
   ============================================================ */

export const PHONE_DISPLAY = '074 839 3105'
export const PHONE_TEL = 'tel:0748393105'
export const WHATSAPP = 'https://wa.me/27748393105'

export const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#why', label: 'Why Us' },
  { href: '#projects', label: 'Projects' },
  { href: '#areas', label: 'Areas' },
  { href: '#faq', label: 'FAQ' },
]

export const services = [
  { icon: 'burst', title: 'Burst Pipe Repairs', body: 'Rapid emergency repairs to stop flooding and limit water damage fast.' },
  { icon: 'drain', title: 'Blocked Drains', body: 'High-pressure jetting and rodding to clear stubborn blockages for good.' },
  { icon: 'geyserInstall', title: 'Geyser Installations', body: 'Supply and install of new geysers — electric, solar and heat pump.' },
  { icon: 'geyserRepair', title: 'Geyser Repairs', body: 'Element, thermostat and valve repairs to get hot water flowing again.' },
  { icon: 'bath', title: 'Bathroom Renovations', body: 'Full bathroom plumbing and finishes, project-managed end to end.' },
  { icon: 'kitchen', title: 'Kitchen Renovations', body: 'Sinks, mixers and waste plumbing fitted to a clean, modern standard.' },
  { icon: 'pressure', title: 'Pressure Washing', body: 'Driveways, paving and exteriors cleaned with commercial equipment.' },
  { icon: 'tank', title: 'JoJo Tanks', body: 'Water tank supply, installation and full rainwater harvesting setups.' },
  { icon: 'pump', title: 'Pump Installations', body: 'Booster and pressure pumps installed for reliable, even water flow.' },
  { icon: 'filter', title: 'Water Filtration', body: 'Whole-home filtration and purification for cleaner, safer water.' },
  { icon: 'contract', title: 'Maintenance Contracts', body: 'Scheduled servicing for body corporates, estates and businesses.' },
  { icon: 'emergency', title: 'Emergency Plumbing', body: "24/7 call-outs for the moments that simply can't wait until morning." },
  { icon: 'commercial', title: 'Commercial Plumbing', body: 'Offices, retail and industrial plumbing kept compliant and flowing.' },
  { icon: 'coc', title: 'COC Certificates', body: 'Inspections and valid Certificates of Compliance for sales & insurance.' },
]

export const projects = [
  { tag: 'Geyser', title: 'Geyser Installation', body: '150L geyser supplied, installed and re-piped for a home in East London.', img: '/uploads/6723d05c-2dda-4895-82a7-9903e8dd349e.webp' },
  { tag: 'Geyser', title: 'Geyser Replacement', body: 'Superline dual-element geyser swap-out and full insulation in the Eastern Cape.', img: '/uploads/d2b2c2c2-eb6e-456e-9ede-c2cde9a61f12.webp' },
  { tag: 'Filtration', title: 'Water Purification', body: 'UV steriliser and triple-stage filtration fitted for clean, safe water.', img: '/uploads/f2d8528b-9430-4288-96ec-bc483749c153.webp' },
  { tag: 'Water Storage', title: 'JoJo Tank Setup', body: 'Multi-tank rainwater storage installed off the municipal grid in the Eastern Cape.', img: '/uploads/130385f2-929a-43a5-9f55-54ffc4bb8e3c.webp' },
  { tag: 'Kitchen', title: 'Kitchen Sink & Mixer', body: 'New double-bowl sink and pull-out mixer fitted for a home in East London.', img: '/uploads/83e893e3-07e3-41f6-ab44-c85d3cca70b9.webp' },
  { tag: 'Kitchen', title: 'Kitchen Installation', body: 'Sink, counter plumbing and waste all connected in a new build.', img: '/uploads/92143dc1-99bc-4def-8926-2a5ef560c713.webp' },
  { tag: 'Bathroom', title: 'Toilet Installation', body: 'New close-coupled toilet supplied and installed in the Eastern Cape.', img: '/uploads/69ab6f90-adb5-4736-b589-746714a725dc.webp' },
  { tag: 'Bathroom', title: 'Basin Installation', body: 'Wall-hung basin and trap neatly fitted in a new-build home, East London.', img: '/uploads/e9cd777e-9c4f-47bd-9087-f8cdc871e550.webp' },
]

export const testimonials = [
  { stars: 5, quote: 'Our geyser burst at 11pm and Wessels had someone here within the hour. Professional, tidy and fairly priced. Lifesavers.', name: 'Annelize van Wyk', role: 'Homeowner · Cape Town' },
  { stars: 5, quote: 'Swapped out our old geyser and sorted the COC for the sale, all in a day. Neat work and no surprises on the price.', name: 'Sipho Mthembu', role: 'Seller · East London' },
  { stars: 5, quote: 'We use Wessels for all our rental properties. Reliable, contactable and the workmanship is consistently excellent.', name: 'Rachel Adams', role: 'Property Manager · Cape Town' },
  { stars: 5, quote: 'Installed a JoJo tank and pump setup for us during load-shedding season. Neat work and great advice throughout.', name: 'Pieter Botha', role: 'Homeowner · Eastern Cape' },
  { stars: 5, quote: 'Blocked drains sorted in under an hour with no mess left behind. Friendly team and clear pricing upfront.', name: 'Nadia Isaacs', role: 'Homeowner · East London' },
  { stars: 5, quote: 'Handled a full bathroom renovation for us — on time, on budget and beautifully finished. Couldn\'t be happier.', name: 'James Carolissen', role: 'Homeowner · Eastern Cape' },
]

export const areas = [
  { name: 'Cape Town', note: 'City Bowl & greater metro' },
  { name: 'Eastern Cape', note: 'Province-wide call-outs' },
  { name: 'East London', note: '& Buffalo City' },
  { name: 'Gonubie', note: '& surrounds' },
  { name: 'Beacon Bay', note: '& surrounds' },
  { name: "King William's Town", note: '& Bhisho' },
  { name: 'Mdantsane', note: '& surrounds' },
  { name: 'Surrounds', note: "Don't see your area? Ask us" },
]

export const faqs = [
  { q: 'Do you offer 24/7 emergency services?', a: "Yes. Our emergency team is on standby 24 hours a day, 7 days a week, including weekends and public holidays. For burst pipes, flooding or no water, call 074 839 3105 and we'll dispatch the nearest available plumber." },
  { q: 'Can you issue COC (Certificate of Compliance) certificates?', a: 'Absolutely. Our PIRB-registered plumbers inspect your plumbing and issue valid Plumbing Certificates of Compliance — essential for property sales, transfers and insurance claims.' },
  { q: 'How is your pricing structured?', a: 'We provide clear, written quotes upfront before any work begins. There are no hidden call-out fees or surprise charges — you approve the price first, then we get to work.' },
  { q: 'How quickly can a plumber get to me?', a: 'For standard bookings we usually offer same-day or next-day slots. Genuine emergencies are prioritised and we aim to be on-site as fast as possible, traffic depending.' },
  { q: 'Do you handle geyser and tank installations?', a: 'Yes — we supply and install electric, solar and heat-pump geysers, as well as JoJo tanks, booster pumps and full rainwater harvesting systems.' },
  { q: 'Is your workmanship guaranteed?', a: "Every job is backed by a workmanship guarantee and we only use quality, SABS-approved materials. If something isn't right, we'll come back and make it right." },
  { q: 'Do you work with businesses and body corporates?', a: 'We do. We offer commercial plumbing, scheduled maintenance contracts and compliance servicing for offices, retail, estates and industrial sites.' },
  { q: 'Which areas do you cover?', a: "We service Cape Town, the Eastern Cape and East London, along with the surrounding towns. Not sure if you're covered? Just ask — we travel to the job." },
]

export const whyItems = [
  { icon: 'bolt', title: 'Same-Day Response', body: 'Call before noon and we aim to be there the same day — 24/7 for true emergencies.' },
  // { icon: 'shieldCheck', title: 'Registered Plumbers', body: 'PIRB & IOPSA-registered tradesmen who can issue valid Certificates of Compliance.' },
  { icon: 'shield', title: 'Workmanship Guaranteed', body: "Every job is backed in writing. If it's not right, we come back and sort it." },
  { icon: 'dollar', title: 'Price Agreed Upfront', body: 'A written quote before we start. No call-out surprises, no mystery charges.' },
]

export const steps = [
  { num: '01', icon: 'phone', title: 'Call or WhatsApp', body: 'Phone us or send a WhatsApp. A plumber picks up and talks you through it — not a call centre.' },
  { num: '02', icon: 'truck', title: 'We Dispatch', body: 'The nearest van rolls out — same day for most jobs — stocked with the parts to fix it on the spot.' },
  { num: '03', icon: 'shieldCheck', title: 'Fixed & Guaranteed', body: 'We fix it properly, agree the price upfront, clean up after ourselves and issue your COC where needed.' },
]

export const serviceOptions = [
  'Emergency / Burst Pipe',
  'Blocked Drain',
  'Geyser Install or Repair',
  'Bathroom / Kitchen Reno',
  'COC Certificate',
  'Something else',
]

export const footerServices = [
  'Emergency Plumbing',
  'Burst Pipe Repairs',
  'Geyser Installations',
  'Water Filtration',
  'Drain Cleaning',
  'COC Certificates',
]

export const footerCompany = [
  { href: '#why', label: 'Why Choose Us' },
  { href: '#projects', label: 'Our Projects' },
  { href: '#areas', label: 'Service Areas' },
  { href: '#faq', label: 'FAQ' },
  { href: '#quote', label: 'Get A Quote' },
]
