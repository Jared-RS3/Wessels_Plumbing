/* ============================================================
   Wessels Plumbing — interactions & content
   ============================================================ */
/* Wessels Plumbing app */
(function () {
  "use strict";

  /* ---------- Icon set (line icons) ---------- */
  const I = {
    burst: '<path d="M12 2v6"/><path d="M5 8h14a2 2 0 0 1 2 2v2a4 4 0 0 1-4 4h-1"/><path d="M16 16v3a3 3 0 0 1-6 0v-1"/><path d="M5 8v3a4 4 0 0 0 4 4h1"/>',
    drain: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M6 6l12 12M18 6 6 18"/>',
    geyserInstall: '<rect x="6" y="2" width="12" height="20" rx="3"/><circle cx="12" cy="9" r="2.4"/><path d="M9 16h6"/>',
    geyserRepair: '<path d="M14.7 6.3a4 4 0 0 0 5 5l-7.9 7.9a2.1 2.1 0 0 1-3-3l7.9-7.9a4 4 0 0 0-2 2Z"/><path d="m9 9-3 3"/>',
    bath: '<path d="M4 12V6a2 2 0 0 1 2-2 2 2 0 0 1 2 2"/><path d="M2 12h20v3a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4Z"/><path d="M6 19v2M18 19v2"/>',
    kitchen: '<path d="M9 3v6M6 3v6a3 3 0 0 0 3 3v9M15 3c-1.5 0-2 2-2 4s.5 4 2 4v9"/>',
    pressure: '<circle cx="7" cy="17" r="3"/><path d="M10 14 21 3"/><path d="M16 3h5v5"/>',
    tank: '<rect x="5" y="3" width="14" height="18" rx="4"/><path d="M5 8h14"/><path d="M9 14h6"/>',
    pump: '<circle cx="12" cy="13" r="6"/><path d="M12 7V3M9 3h6"/><path d="m16.5 9 2.5-2.5"/>',
    filter: '<path d="M3 4h18l-7 8v7l-4 2v-9L3 4Z"/>',
    contract: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><polyline points="14 2 14 8 20 8"/><path d="M9 13l2 2 4-4"/>',
    emergency: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/>',
    commercial: '<path d="M3 21h18M5 21V7l7-4 7 4v14"/><path d="M9 21v-6h6v6"/><path d="M9 11h.01M15 11h.01"/>',
    coc: '<circle cx="12" cy="9" r="6"/><path d="M9 9l2 2 4-4"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    arrow: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
  };
  const svc = (p) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>';

  /* ---------- Services ---------- */
  const services = [
    ["burst", "Burst Pipe Repairs", "Rapid emergency repairs to stop flooding and limit water damage fast."],
    ["drain", "Blocked Drains", "High-pressure jetting and rodding to clear stubborn blockages for good."],
    ["geyserInstall", "Geyser Installations", "Supply and install of new geysers — electric, solar and heat pump."],
    ["geyserRepair", "Geyser Repairs", "Element, thermostat and valve repairs to get hot water flowing again."],
    ["bath", "Bathroom Renovations", "Full bathroom plumbing and finishes, project-managed end to end."],
    ["kitchen", "Kitchen Renovations", "Sinks, mixers and waste plumbing fitted to a clean, modern standard."],
    ["pressure", "Pressure Washing", "Driveways, paving and exteriors cleaned with commercial equipment."],
    ["tank", "JoJo Tanks", "Water tank supply, installation and full rainwater harvesting setups."],
    ["pump", "Pump Installations", "Booster and pressure pumps installed for reliable, even water flow."],
    ["filter", "Water Filtration", "Whole-home filtration and purification for cleaner, safer water."],
    ["contract", "Maintenance Contracts", "Scheduled servicing for body corporates, estates and businesses."],
    ["emergency", "Emergency Plumbing", "24/7 call-outs for the moments that simply can't wait until morning."],
    ["commercial", "Commercial Plumbing", "Offices, retail and industrial plumbing kept compliant and flowing."],
    ["coc", "COC Certificates", "Inspections and valid Certificates of Compliance for sales & insurance."],
  ];

  /* ---------- Projects (real jobs) ---------- */
  const projects = [
    ["Geyser", "Geyser Installation", "150L geyser supplied, installed and re-piped for a home in East London.", "/uploads/6723d05c-2dda-4895-82a7-9903e8dd349e.webp"],
    ["Geyser", "Geyser Replacement", "Superline dual-element geyser swap-out and full insulation in the Eastern Cape.", "/uploads/d2b2c2c2-eb6e-456e-9ede-c2cde9a61f12.webp"],
    ["Filtration", "Water Purification", "UV steriliser and triple-stage filtration fitted for clean, safe water.", "/uploads/f2d8528b-9430-4288-96ec-bc483749c153.webp"],
    ["Water Storage", "JoJo Tank Setup", "Multi-tank rainwater storage installed off the municipal grid in the Eastern Cape.", "/uploads/130385f2-929a-43a5-9f55-54ffc4bb8e3c.webp"],
    ["Kitchen", "Kitchen Sink & Mixer", "New double-bowl sink and pull-out mixer fitted for a home in East London.", "/uploads/83e893e3-07e3-41f6-ab44-c85d3cca70b9.webp"],
    ["Kitchen", "Kitchen Installation", "Sink, counter plumbing and waste all connected in a new build.", "/uploads/92143dc1-99bc-4def-8926-2a5ef560c713.webp"],
    ["Bathroom", "Toilet Installation", "New close-coupled toilet supplied and installed in the Eastern Cape.", "/uploads/69ab6f90-adb5-4736-b589-746714a725dc.webp"],
    ["Bathroom", "Basin Installation", "Wall-hung basin and trap neatly fitted in a new-build home, East London.", "/uploads/e9cd777e-9c4f-47bd-9087-f8cdc871e550.webp"],
  ];

  /* ---------- Testimonials ---------- */
  const testimonials = [
    [5, "Our geyser burst at 11pm and Wessels had someone here within the hour. Professional, tidy and fairly priced. Lifesavers.", "Annelize van Wyk", "Homeowner · Cape Town"],
    [5, "Swapped out our old geyser and sorted the COC for the sale, all in a day. Neat work and no surprises on the price.", "Sipho Mthembu", "Seller · East London"],
    [5, "We use Wessels for all our rental properties. Reliable, contactable and the workmanship is consistently excellent.", "Rachel Adams", "Property Manager · Cape Town"],
    [5, "Installed a JoJo tank and pump setup for us during load-shedding season. Neat work and great advice throughout.", "Pieter Botha", "Homeowner · Eastern Cape"],
    [5, "Blocked drains sorted in under an hour with no mess left behind. Friendly team and clear pricing upfront.", "Nadia Isaacs", "Homeowner · East London"],
    [5, "Handled a full bathroom renovation for us — on time, on budget and beautifully finished. Couldn't be happier.", "James Carolissen", "Homeowner · Eastern Cape"],
  ];

  /* ---------- Service areas ---------- */
  const areas = [
    ["Cape Town", "City Bowl & greater metro"],
    ["Eastern Cape", "Province-wide call-outs"],
    ["East London", "& Buffalo City"],
    ["Gonubie", "& surrounds"],
    ["Beacon Bay", "& surrounds"],
    ["King William's Town", "& Bhisho"],
    ["Mdantsane", "& surrounds"],
    ["Surrounds", "Don't see your area? Ask us"],
  ];

  /* ---------- FAQ ---------- */
  const faqs = [
    ["Do you offer 24/7 emergency services?", "Yes. Our emergency team is on standby 24 hours a day, 7 days a week, including weekends and public holidays. For burst pipes, flooding or no water, call 074 839 3105 and we'll dispatch the nearest available plumber."],
    ["Can you issue COC (Certificate of Compliance) certificates?", "Absolutely. Our PIRB-registered plumbers inspect your plumbing and issue valid Plumbing Certificates of Compliance — essential for property sales, transfers and insurance claims."],
    ["How is your pricing structured?", "We provide clear, written quotes upfront before any work begins. There are no hidden call-out fees or surprise charges — you approve the price first, then we get to work."],
    ["How quickly can a plumber get to me?", "For standard bookings we usually offer same-day or next-day slots. Genuine emergencies are prioritised and we aim to be on-site as fast as possible, traffic depending."],
    ["Do you handle geyser and tank installations?", "Yes — we supply and install electric, solar and heat-pump geysers, as well as JoJo tanks, booster pumps and full rainwater harvesting systems."],
    ["Is your workmanship guaranteed?", "Every job is backed by a workmanship guarantee and we only use quality, SABS-approved materials. If something isn't right, we'll come back and make it right."],
    ["Do you work with businesses and body corporates?", "We do. We offer commercial plumbing, scheduled maintenance contracts and compliance servicing for offices, retail, estates and industrial sites."],
    ["Which areas do you cover?", "We service Cape Town, the Eastern Cape and East London, along with the surrounding towns. Not sure if you're covered? Just ask — we travel to the job."],
  ];

  /* ---------- Render ---------- */
  function el(html) { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; }

  const sGrid = document.getElementById("servicesGrid");
  services.forEach((s, i) => {
    const card = el(
      '<article class="svc-card reveal" data-delay="' + ((i % 3) + 1) + '">' +
        '<div class="svc-ic">' + svc(I[s[0]]) + '</div>' +
        '<h3>' + s[1] + '</h3><p>' + s[2] + '</p>' +
        '<a href="#quote" class="svc-more">Learn More ' + svc(I.arrow) + '</a>' +
      '</article>');
    sGrid.appendChild(card);
  });

  const pGrid = document.getElementById("projGrid");
  projects.forEach((p, i) => {
    pGrid.appendChild(el(
      '<article class="proj reveal" data-delay="' + ((i % 2) + 1) + '">' +
        '<image-slot id="proj-' + (i + 1) + '" src="' + p[3] + '" fit="cover" placeholder="Project photo"></image-slot>' +
        '<div class="proj__overlay">' +
          '<span class="proj__tag">' + p[0] + '</span>' +
          '<h3>' + p[1] + '</h3><p>' + p[2] + '</p>' +
        '</div>' +
      '</article>'));
  });

  const tGrid = document.getElementById("testiGrid");
  testimonials.forEach((t, i) => {
    const initials = t[2].split(" ").map(w => w[0]).slice(0, 2).join("");
    let stars = ""; for (let s = 0; s < t[0]; s++) stars += '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.9 21l1.2-6.8-5-4.9 6.9-1L12 2Z"/></svg>';
    tGrid.appendChild(el(
      '<article class="testi reveal" data-delay="' + ((i % 3) + 1) + '">' +
        '<div class="testi__stars">' + stars + '</div>' +
        '<p class="testi__quote">' + t[1] + '</p>' +
        '<div class="testi__who"><span class="testi__avatar">' + initials + '</span>' +
          '<span><b>' + t[2] + '</b><span>' + t[3] + '</span></span></div>' +
      '</article>'));
  });

  const aGrid = document.getElementById("areasGrid");
  areas.forEach((a, i) => {
    aGrid.appendChild(el(
      '<div class="area reveal" data-delay="' + ((i % 4) + 1) + '">' +
        '<span class="area__pin">' + svc(I.pin) + '</span>' +
        '<span><b>' + a[0] + '</b><span>' + a[1] + '</span></span>' +
      '</div>'));
  });

  const fWrap = document.getElementById("faqWrap");
  faqs.forEach((f, i) => {
    const item = el(
      '<div class="faq reveal">' +
        '<button class="faq__q" aria-expanded="false"><span>' + f[0] + '</span>' +
          '<span class="faq__icon">' + svc(I.plus) + '</span></button>' +
        '<div class="faq__a"><div class="faq__a-inner">' + f[1] + '</div></div>' +
      '</div>');
    const btn = item.querySelector(".faq__q");
    const ans = item.querySelector(".faq__a");
    btn.addEventListener("click", () => {
      const open = item.classList.contains("open");
      fWrap.querySelectorAll(".faq.open").forEach(o => {
        o.classList.remove("open");
        o.querySelector(".faq__a").style.maxHeight = null;
        o.querySelector(".faq__q").setAttribute("aria-expanded", "false");
      });
      if (!open) {
        item.classList.add("open");
        ans.style.maxHeight = ans.scrollHeight + "px";
        btn.setAttribute("aria-expanded", "true");
      }
    });
    fWrap.appendChild(item);
  });

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
  document.querySelectorAll(".reveal:not(.in)").forEach(r => io.observe(r));

  /* ---------- Nav scroll state ---------- */
  const nav = document.getElementById("nav");
  const onScroll = () => { nav.classList.toggle("scrolled", window.scrollY > 40); };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  const burger = document.getElementById("burger");
  const menu = document.getElementById("mobileMenu");
  const toggleMenu = (force) => {
    const open = force !== undefined ? force : !menu.classList.contains("open");
    menu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  };
  burger.addEventListener("click", () => toggleMenu());
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => toggleMenu(false)));

  /* ---------- Hero parallax ---------- */
  const heroBg = document.getElementById("heroBg");
  let ticking = false;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (heroBg && !reduceMotion) {
    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, window.innerHeight);
        heroBg.style.transform = "translate3d(0," + (y * 0.18) + "px,0) scale(1.06)";
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---------- Quote form ---------- */
  const form = document.getElementById("quoteForm");
  const toast = document.getElementById("toast");
  const toastMsg = document.getElementById("toastMsg");
  let toastTimer;
  function showToast(msg) {
    toastMsg.textContent = msg;
    toast.style.opacity = "1";
    toast.style.translate = "-50% 0";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.style.opacity = "0"; toast.style.translate = "-50% 120px"; }, 4600);
  }
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = (data.get("name") || "").toString().trim();
      showToast((name ? "Thanks " + name + "! " : "Thanks! ") + "We'll call you back shortly.");
      form.reset();
    });
  }
})();
