/* ==========================================================================
   PRANAY V -- SHARED SITE SCRIPT (index.html, experience.html, projects.html,
   certifications.html all load this same file). Every render/init function
   checks for its target element first, so calling all of them on every page
   is always safe -- each page only gets what it actually contains.
   ========================================================================== */

/* ---------- feature flags ---------- */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouchDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches;
const isMobileWidth = () => window.innerWidth < 768;

/* ---------- tiny DOM utilities ---------- */
function qs(sel, ctx) { return (ctx || document).querySelector(sel); }
function qsa(sel, ctx) { return Array.from((ctx || document).querySelectorAll(sel)); }
function el(tag, className) { const e = document.createElement(tag); if (className) e.className = className; return e; }
function safe(fn, label) { try { fn(); } catch (err) { console.error('[portfolio] ' + label + ' failed:', err); } }
const FID = '<span class="fid-mark tl"></span><span class="fid-mark tr"></span><span class="fid-mark bl"></span><span class="fid-mark br"></span>';
function arrowSvg() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m0 0-5-5m5 5-5 5"/></svg>'; }
function linkIcon(type) {
  if (type === 'demo') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 3h6v6M10 14 21 3"/></svg>';
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="m9 18-6-6 6-6M15 6l6 6-6 6"/></svg>';
}
function tierAccent(tier) {
  if (tier.indexOf('Winner') !== -1) return { c: 'var(--via)', bg: 'rgba(var(--via-rgb),0.1)' };
  if (tier.indexOf('Finalist') !== -1) return { c: 'var(--signal)', bg: 'rgba(var(--signal-rgb),0.1)' };
  return { c: 'var(--ink-faint)', bg: 'rgba(255,255,255,0.03)' };
}

/* ---------- content data -- edit here to update the whole site ---------- */
const RESUME_DATA = {
  education: [
    { degree: "B.E. Electronics and Communication Engineering — VLSI Honours", institution: "Sri Venkateswara College of Engineering, Sriperumbudur, Chennai", years: "2023 – 2027", meta: ["CGPA 9.06 / 10"] },
    { degree: "Higher Secondary — Computer Science", institution: "Sri Chaitanya Techno School, Perumbakkam, Chennai", years: "2021 – 2023", meta: [] }
  ],
  skills: [
    { group: "Languages", items: ["Python", "C", "C++", "Verilog", "SQL", "Embedded C"] },
    { group: "AI & ML", items: ["TinyML", "CNN", "RAG", "Sensor Fusion", "Random Forest", "Ensemble Learning"] },
    { group: "Programming Concepts", items: ["DSA (C++)", "OOP"] },
    { group: "Embedded & Hardware", items: ["Microcontrollers", "FPGA", "Sensors", "Edge AI", "LoRa", "GSM", "GPS", "PCB Design", "I2C", "SPI", "UART"] },
    { group: "Full Stack", items: ["React.js", "Flask", "FastAPI", "Firebase", "SQL", "MongoDB"] },
    { group: "Security & Tools", items: ["AES-256", "MQTT", "Cloud", "Git", "MATLAB"] }
  ],
  experience: [
    { role: "IoT and Software Engineering Intern", company: "Rela Hospitals, Chennai", dates: "Feb 2026 – Apr 2026",
      tags: ["ESP32", "ML Inference Pipeline", "Fingerprint Analysis", "Embedded IoT", "Clinical Dashboard"],
      bullets: [
      "Developed a non-invasive blood group identification system — the first of its kind at the hospital — using fingerprint pattern analysis with a custom ML inference pipeline on embedded IoT hardware, eliminating the need for blood sampling for 500+ daily patients.",
      "Architected the end-to-end data acquisition pipeline: sensor to ESP32 to ML inference to clinical dashboard, achieving identification latency under 5 seconds with 94% classification accuracy."
    ]},
    { role: "Industrial IoT Project Intern", company: "Ashok Leyland, Chennai", dates: "Nov 2025 – Apr 2026",
      tags: ["ESP32", "MQTT", "Fleet Analytics", "Predictive Maintenance", "GPS Tracking"],
      bullets: [
      "Built a fleet-wide forklift monitoring platform tracking battery state-of-health, charge cycles, and real-time GPS location across 30+ forklifts on the factory floor, reducing manual inspection effort by 60%.",
      "Designed the full hardware-software pipeline: ESP32 sensor nodes to MQTT broker to analytics backend to operations dashboard, cutting unplanned downtime by 40%.",
      "Delivered battery degradation analytics with systematized maintenance alerts, extending average battery lifespan by 20%."
    ]},
    { role: "RAG and Application Development Intern", company: "Playful Python, Chennai", dates: "Dec 2024 – Jan 2025",
      tags: ["RAG", "Vector Embeddings", "Semantic Retrieval", "Chunk-Aware Indexing"],
      bullets: [
      "Built a production RAG application using vector embeddings and semantic retrieval pipelines, enabling contextually accurate responses across 1,000+ document knowledge bases.",
      "Increased retrieval precision by 35% through chunk-aware indexing and query rewriting, outperforming keyword-based search on all contextual accuracy benchmarks."
    ]}
  ],
  projects: [
    { title: "AI-Powered Offline Women Safety Wearable", stack: ["TinyML","CNN","LSTM","ESP32","LoRa/GSM/GPS","React.js","Firebase","AES-256"],
      desc: "A fully autonomous, internet-independent threat-detection wearable running three on-device AI models simultaneously, reaching 96% detection accuracy with zero cloud dependency.",
      details: [
        "Engineered a fully autonomous, internet-independent threat detection wearable running three on-device AI models simultaneously — TinyML keyword spotting for distress audio, CNN for gesture recognition, and LSTM for motion anomaly detection — achieving 96% detection accuracy with zero cloud dependency.",
        "Implemented a three-layer offline emergency response system: GSM SMS alerts dispatched instantly to emergency contacts, GPS coordinates broadcast in real time, and a LoRa mesh network guaranteeing signal delivery even when cellular networks are unavailable or jammed.",
        "Integrated AES-256 encrypted tamper-proof evidence recording with computerized FIR generation, reducing victim action during an emergency to zero and ensuring forensic-grade data integrity.",
        "Delivered a React and Firebase caregiver dashboard providing live device location, full alert history, sensor health telemetry, and remote configuration for real-time situational awareness."
      ],
      links: [ { label: "GitHub", href: "https://github.com/PranayViswaraj/Hackerrupt-26", type: "github" } ] },
    { title: "AgroSmart — Intelligent Precision Agriculture Platform", stack: ["React.js","Flask","MongoDB","ESP32","Random Forest","Gradient Boosting","CatBoost","MQTT"],
      desc: "A full-stack AI precision-farming platform that autonomously controls irrigation and forecasts oilseed crop yields at 92% accuracy.",
      details: [
        "Developed a full-stack AI precision farming platform ingesting real-time soil data (NPK, moisture, salinity), weather conditions, and irrigation flow metrics to autonomously control irrigation and forecast oilseed crop yields at 92% prediction accuracy.",
        "Implemented autonomous irrigation control where solenoid valves actuate in real time based on sensor thresholds and ML predictions, reducing water consumption by 30% and eliminating manual intervention.",
        "Deployed a stacked ensemble ML pipeline (Random Forest, Gradient Boosting, CatBoost) for simultaneous yield prediction, pest risk scoring, and crop health classification, surfaced through a live React.js dashboard with Flask REST APIs.",
        "Architected the complete IoT data pipeline: ESP32 sensor nodes to MQTT broker to Flask backend to MongoDB to React dashboard, serving actionable farming decisions in a single unified interface."
      ],
      links: [ { label: "GitHub", href: "https://github.com/PranayViswaraj/SIH_finale25", type: "github" } ] },
    { title: "Hand Gesture to Speech Conversion for the Speech Impaired", stack: ["Verilog HDL","Quartus Prime","Cadence Genus","ModelSim","Altera FPGA"],
      desc: "Real-time hand-gesture-to-speech conversion on an Altera FPGA, synthesized at 200MHz with sub-2ns critical path delay and under 25mW power.",
      details: [
        "Designed and implemented an RTL architecture for real-time hand gesture to speech conversion on an Altera FPGA, interfacing flex sensors and the MPU6050 to capture finger bending and hand motion data.",
        "Designed an FSM-based control unit in Verilog HDL for gesture decoding and speech generation, and verified the RTL using ModelSim with fully functional characteristics.",
        "Synthesized and analysed the design using Cadence Genus, achieving 200 MHz operating frequency, critical path delay under 2 ns, power consumption under 25mW, and optimized area utilization.",
        "Optimized combinational and sequential logic to reduce area and dynamic power while maintaining low-latency real-time gesture processing.",
        "Validated the complete RTL design on an Altera FPGA using Quartus Prime and verified timing, area, and power reports for hardware implementation."
      ],
      links: [ { label: "GitHub", href: "https://github.com/PranayViswaraj", type: "github" } ] }
  ],
  patents: [
    { status: "Filed — Indian Patent Office", title: "Non-Invasive Blood Group Identification via Fingerprint Pattern Analysis", desc: "IoT-enabled ML system for non-invasive blood group detection using fingerprint pattern analysis." },
    { status: "Filed — Indian Patent Office", title: "AgroSmart: AI-Driven IoT Platform for Precision Agriculture", desc: "Ensemble ML and IoT sensor fusion for oilseed yield optimization at 92% prediction accuracy." },
    { status: "Research Paper", title: "SmartWear: IoT-Enabled AI Healthcare System for Women and Geriatric Care", desc: "Wearable sensor platform with cloud ML for continuous vitals monitoring and automated emergency response." }
  ],
  achievements: [
    { name: "HackInfinity 2025", meta: "SSN College of Engineering, Chennai", tier: "Winner" },
    { name: "HackElite 2024", meta: "ECE Dept., SVCE", tier: "Winner" },
    { name: "EliteCom", meta: "National Level", tier: "Winner" },
    { name: "Startup Surge", meta: "National Level", tier: "Winner" },
    { name: "K-Hacks 2025", meta: "CEG, Anna University, Chennai", tier: "Special Track Winner" },
    { name: "Smart India Hackathon 2025", meta: "MIC and AICTE, National Level", tier: "Finalist" },
    { name: "IETE Convention", meta: "National Level", tier: "Finalist" },
    { name: "Makeathon", meta: "ECE Dept., SVCE", tier: "Participant" },
    { name: "Hackerrupt", meta: "CSE Dept., SVCE", tier: "Participant" }
  ],
  leadership: [ "Joint Secretary, ECE Association, SVCE", "Web Development Team, Science Club, SVCE" ],
  certifications: [
    { name: "Oracle Agentic AI Foundations", org: "Oracle (in progress)" },
    { name: "Yuva AI — Applied GenAI, LLMs, AI Agents, RAG, Prompt Engineering", org: "MEITY (in progress)" },
    { name: "Application Driven Electronics and Embedded Technology with IoT", org: "IITM Pravartak" },
    { name: "RAIC — Embedded Systems and Machine Learning", org: "ECE Dept., SVCE" }
  ]
};

/* ---------- render: education / skills (index.html) ---------- */
function renderEducation() {
  const c = qs('#education-list'); if (!c) return;
  RESUME_DATA.education.forEach(item => {
    const card = el('div', 'glass-card fiducial edu-card');
    card.innerHTML = FID + '<div class="edu-year">' + item.years + '</div>' +
      '<div><div class="edu-degree">' + item.degree + '</div><div class="edu-inst">' + item.institution + '</div>' +
      '<div class="edu-meta">' + item.meta.map(m => '<span class="tag tag--signal">' + m + '</span>').join('') + '</div></div>';
    c.appendChild(card);
  });
}
function renderSkills() {
  const c = qs('#skills-groups'); if (!c) return;
  RESUME_DATA.skills.forEach(group => {
    const wrap = el('div', 'skill-group');
    wrap.innerHTML = '<span class="skill-group-label">' + group.group + '</span><div class="skill-tags">' +
      group.items.map(i => '<span class="tag tag--signal">' + i + '</span>').join('') + '</div>';
    c.appendChild(wrap);
  });
}
function renderPatents() {
  const c = qs('#patents-grid'); if (!c) return;
  RESUME_DATA.patents.forEach(p => {
    const card = el('div', 'glass-card fiducial patent-card');
    card.innerHTML = FID +
      '<div class="patent-seal"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3 5 6v5c0 4.5 3 7.7 7 10 4-2.3 7-5.5 7-10V6l-7-3Z"/></svg></div>' +
      '<span class="patent-status">' + p.status + '</span><div class="patent-title">' + p.title + '</div><p class="patent-desc">' + p.desc + '</p>';
    c.appendChild(card);
  });
}

/* ---------- render: dashboard tiles (index.html) ---------- */
function renderDashboard() {
  const grid = qs('#dashboard-grid'); if (!grid) return;
  const certCount = RESUME_DATA.achievements.length + RESUME_DATA.certifications.length;
  const tiles = [
    { nav: 'experience.html', count: RESUME_DATA.experience.length, title: 'Experience', desc: 'Internships across healthcare, industrial IoT & applied AI.',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="7" width="18" height="13" rx="2"/><path stroke-linecap="round" d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18"/></svg>' },
    { nav: 'projects.html', count: RESUME_DATA.projects.length, title: 'Projects', desc: 'From FPGA gesture recognition to full-stack AI platforms.',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="7" y="7" width="10" height="10" rx="1"/><rect x="10" y="10" width="4" height="4"/><path stroke-linecap="round" d="M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3"/></svg>' },
    { nav: 'certifications.html', count: certCount, title: 'Certifications', desc: 'National hackathon wins, leadership roles & ongoing coursework.',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path stroke-linecap="round" d="M7 6H4a1 1 0 0 0-1 1c0 2.5 1.5 4 4 4.3M17 6h3a1 1 0 0 1 1 1c0 2.5-1.5 4-4 4.3"/></svg>' }
  ];
  tiles.forEach(t => {
    const tile = el('button', 'glass-card fiducial dashboard-tile is-clickable');
    tile.type = 'button';
    tile.setAttribute('aria-label', 'Open ' + t.title + ' page');
    tile.innerHTML = FID +
      '<span class="dashboard-tile-icon">' + t.icon + '</span>' +
      '<div class="dashboard-tile-count"><span data-count-to="' + t.count + '">0</span></div>' +
      '<div class="dashboard-tile-title">' + t.title + '</div>' +
      '<p class="dashboard-tile-desc">' + t.desc + '</p>' +
      '<span class="click-hint">Open ' + t.title.toLowerCase() + ' ' + arrowSvg() + '</span>';
    tile.addEventListener('click', () => navigateWithTransition(t.nav));
    grid.appendChild(tile);
  });
  if (window.VanillaTilt) { try { VanillaTilt.init(qsa('.dashboard-tile'), { max: 9, speed: 400, glare: true, 'max-glare': 0.18, scale: 1.025 }); } catch (e) {} }
}

/* ---------- render: experience timeline (experience.html) ---------- */
function renderExperience() {
  const c = qs('#experience-timeline'); if (!c) return;
  RESUME_DATA.experience.forEach(job => {
    const item = el('div', 'timeline-item');
    item.innerHTML = '<span class="timeline-dot" aria-hidden="true"></span>' +
      '<div class="glass-card fiducial timeline-card">' + FID +
      '<div class="timeline-head"><div><div class="timeline-role">' + job.role + '</div><div class="timeline-company">' + job.company + '</div></div>' +
      '<div class="timeline-dates">' + job.dates + '</div></div>' +
      '<ul class="timeline-bullets">' + job.bullets.map(b => '<li>' + b + '</li>').join('') + '</ul>' +
      '<div class="timeline-tags">' + job.tags.map(t => '<span class="tag tag--signal">' + t + '</span>').join('') + '</div></div>';
    c.appendChild(item);
  });
}

/* ---------- render: projects (projects.html) ---------- */
function renderProjects() {
  const c = qs('#projects-stack'); if (!c) return;
  RESUME_DATA.projects.forEach(p => {
    const card = el('article', 'glass-card fiducial project-card');
    card.innerHTML = FID +
      '<div class="project-top">' +
        '<div><div class="project-title">' + p.title + '</div><p class="project-desc">' + p.desc + '</p></div>' +
        '<div class="project-visual"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="7" y="7" width="10" height="10" rx="1"/><rect x="10" y="10" width="4" height="4"/><path stroke-linecap="round" d="M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3"/></svg></div>' +
      '</div>' +
      '<div class="project-stack">' + p.stack.map(s => '<span class="tag tag--power">' + s + '</span>').join('') + '</div>' +
      '<ul class="project-bullets">' + p.details.map(b => '<li>' + b + '</li>').join('') + '</ul>' +
      '<div class="project-links">' + p.links.map(l => '<a href="' + l.href + '" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">' + linkIcon(l.type) + l.label + '</a>').join('') + '</div>';
    c.appendChild(card);
  });
  if (window.VanillaTilt) { try { VanillaTilt.init(qsa('.project-card'), { max: 4, speed: 400, glare: true, 'max-glare': 0.1, scale: 1.01 }); } catch (e) {} }
}

/* ---------- render: achievements + certifications (certifications.html) ---------- */
function renderCertPageStats() {
  const c = qs('#cert-stats-row'); if (!c) return;
  const wins = RESUME_DATA.achievements.filter(a => a.tier.indexOf('Winner') !== -1).length;
  const stats = [
    { count: RESUME_DATA.achievements.length, label: 'Competitions' },
    { count: wins, label: 'Wins' },
    { count: RESUME_DATA.certifications.length, label: 'Certifications' },
    { count: RESUME_DATA.leadership.length, label: 'Leadership Roles' }
  ];
  stats.forEach(s => {
    const block = el('div', 'glass-card fiducial stat-block');
    block.innerHTML = FID + '<div class="stat-value"><span data-count-to="' + s.count + '">0</span></div><div class="stat-label">' + s.label + '</div>';
    c.appendChild(block);
  });
}
function renderAchievements() {
  const c = qs('#achievements-grid'); if (!c) return;
  RESUME_DATA.achievements.forEach(a => {
    const accent = tierAccent(a.tier);
    const badge = el('div', 'glass-card fiducial achievement-badge');
    badge.innerHTML = FID +
      '<span class="badge-icon" style="color:' + accent.c + ';background:' + accent.bg + ';"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path stroke-linecap="round" d="M7 6H4a1 1 0 0 0-1 1c0 2.5 1.5 4 4 4.3M17 6h3a1 1 0 0 1 1 1c0 2.5-1.5 4-4 4.3"/></svg></span>' +
      '<span><div class="badge-name">' + a.name + '</div><div class="badge-meta">' + a.tier + ' \u00b7 ' + a.meta + '</div></span>';
    c.appendChild(badge);
  });
  RESUME_DATA.leadership.forEach(l => {
    const badge = el('div', 'glass-card fiducial achievement-badge');
    badge.innerHTML = FID +
      '<span class="badge-icon" style="color:var(--power);background:rgba(var(--power-rgb),0.1);"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path stroke-linecap="round" d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg></span>' +
      '<span><div class="badge-name">' + l + '</div><div class="badge-meta">Leadership</div></span>';
    c.appendChild(badge);
  });
}
function renderCertifications() {
  const c = qs('#certifications-list'); if (!c) return;
  RESUME_DATA.certifications.forEach(cert => {
    const row = el('div', 'cert-row');
    row.innerHTML = '<span class="cert-name">' + cert.name + '</span><span class="cert-org">' + cert.org + '</span>';
    c.appendChild(row);
  });
}

/* ---------- page-wipe transition (site-wide navigation) ---------- */
function initPageTransition() {
  const overlay = qs('#page-transition');
  if (!overlay) return;
  if (prefersReducedMotion) { overlay.remove(); return; }
  requestAnimationFrame(() => {
    overlay.classList.add('is-transitioning');
    requestAnimationFrame(() => overlay.classList.add('is-open'));
  });
}
function navigateWithTransition(href) {
  const overlay = qs('#page-transition');
  if (!overlay || prefersReducedMotion) { window.location.href = href; return; }
  overlay.classList.add('is-transitioning');
  overlay.classList.remove('is-open');
  setTimeout(() => { window.location.href = href; }, 480);
}
function initCrossPageLinks() {
  qsa('a[href]').forEach(a => {
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || /^(https?:|mailto:|tel:)/.test(href) || a.hasAttribute('target')) return;
    a.addEventListener('click', e => { e.preventDefault(); navigateWithTransition(href); });
  });
}

/* ---------- loader ---------- */
function hideLoader() {
  const loader = qs('#loader');
  if (!loader || loader.dataset.hidden) return;
  loader.dataset.hidden = 'true';
  loader.classList.add('is-hidden');
  setTimeout(() => loader.remove(), 700);
}
function initLoaderMessages() {
  const msgs = ['booting_systems', 'loading_modules', 'compiling_page.exe', 'ready'];
  const target = qs('#loader-msg');
  if (!target || prefersReducedMotion) return;
  let i = 0;
  const iv = setInterval(() => { i++; if (i >= msgs.length) { clearInterval(iv); return; } target.textContent = msgs[i]; }, 400);
}

/* ---------- custom cursor ---------- */
function initCursor() {
  if (isTouchDevice || prefersReducedMotion) return;
  document.body.classList.add('has-custom-cursor');
  const dot = qs('#cursor-dot'), ring = qs('#cursor-ring');
  if (!dot || !ring) return;
  let mx = window.innerWidth / 2, my = window.innerHeight / 2, rx = mx, ry = my;
  window.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = 'translate(' + mx + 'px,' + my + 'px) translate(-50%,-50%)';
  });
  (function loop() {
    rx += (mx - rx) * 0.15; ry += (my - ry) * 0.15;
    ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px) translate(-50%,-50%)';
    requestAnimationFrame(loop);
  })();
  document.addEventListener('mouseover', e => {
    const t = e.target.closest ? e.target.closest('a, button, input, textarea, .tag, [role="button"]') : null;
    ring.classList.toggle('is-active', !!t);
  });
}

/* ---------- navbar + mobile menu ---------- */
function initNavbar() {
  const navbar = qs('#navbar'); if (!navbar) return;
  window.addEventListener('scroll', () => { navbar.classList.toggle('is-scrolled', window.scrollY > 40); }, { passive: true });
  const toggle = qs('#nav-toggle'), menu = qs('#mobile-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      menu.setAttribute('aria-hidden', String(!isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
  }
}

/* ---------- scroll progress ---------- */
function initProgressBar() {
  const bar = qs('#progress-bar'); if (!bar) return;
  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
  }, { passive: true });
}

/* ---------- back to top ---------- */
function initBackToTop() {
  const btn = qs('#back-to-top'); if (!btn) return;
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' }));
}

/* ---------- hero tagline typing (index.html) ---------- */
function initTypedRoles() {
  const target = qs('#typed-roles'); if (!target) return;
  const roles = ['Embedded Systems Engineer', 'AI/ML Developer', 'IoT Solutions Architect', 'Full-Stack Builder'];
  if (prefersReducedMotion || typeof Typed === 'undefined') { target.textContent = roles[0]; return; }
  new Typed('#typed-roles', { strings: roles, typeSpeed: 45, backSpeed: 25, backDelay: 1400, loop: true, cursorChar: '_' });
}

/* ---------- contact form (index.html) ---------- */
function initContactForm() {
  const form = qs('#contact-form'); if (!form) return;
  const status = qs('#form-status');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = qs('#cf-name').value.trim(), email = qs('#cf-email').value.trim(), message = qs('#cf-message').value.trim();
    if (!name || !email || !message) { status.textContent = 'Please fill in every field.'; status.classList.remove('is-success'); return; }
    const subject = encodeURIComponent('Portfolio contact from ' + name);
    const body = encodeURIComponent(message + '\n\n- ' + name + ' (' + email + ')');
    window.location.href = 'mailto:vpranay2005@gmail.com?subject=' + subject + '&body=' + body;
    status.textContent = 'Opening your email client...';
    status.classList.add('is-success');
    /* To wire this to a real backend instead of mailto:, replace this handler's
       body with a fetch() POST to Formspree / EmailJS -- see notes after the code. */
  });
}

/* ---------- GSAP scroll reveal + stat counters + page-header entrance ---------- */
function initScrollReveal() {
  const targets = qsa('[data-reveal]');
  if (!window.gsap || !window.ScrollTrigger || prefersReducedMotion) {
    targets.forEach(t => { t.style.opacity = '1'; t.style.transform = 'none'; });
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  targets.forEach(target => {
    gsap.to(target, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: target, start: 'top 85%' } });
  });
  ['#education-list', '#skills-groups', '#experience-timeline', '#projects-stack', '#patents-grid', '#achievements-grid', '#dashboard-grid'].forEach(sel => {
    const container = qs(sel);
    if (!container || !container.children.length) return;
    gsap.from(container.children, { opacity: 0, y: 20, duration: 0.7, stagger: 0.12, ease: 'power2.out', scrollTrigger: { trigger: container, start: 'top 85%' } });
  });
  const header = qs('.page-header');
  if (header) {
    gsap.from(['.back-home-link', '.page-kicker', '.page-title', '.page-lead'], { opacity: 0, y: 20, duration: 0.8, stagger: 0.12, ease: 'power3.out', delay: 0.5 });
  }
}
function initStatCounters() {
  qsa('[data-count-to]').forEach(span => {
    const target = parseFloat(span.dataset.countTo);
    if (prefersReducedMotion || !window.gsap || !window.ScrollTrigger) { span.textContent = target; return; }
    const counter = { val: 0 };
    ScrollTrigger.create({ trigger: span, start: 'top 90%', once: true, onEnter: () => {
      gsap.to(counter, { val: target, duration: 1.6, ease: 'power2.out', onUpdate: () => { span.textContent = Math.floor(counter.val); } });
    }});
  });
}

/* ---------- Three.js hero scene (index.html only -- no-ops elsewhere) ----------
   A loose lattice of glowing nodes connected by faint circuit traces, with
   brighter "signal pulses" travelling along those traces. Loaded via dynamic
   import so a CDN hiccup here can never break the rest of the page. */
async function initHeroScene() {
  const canvas = qs('#hero-canvas');
  if (!canvas) return;
  if (prefersReducedMotion) { canvas.style.display = 'none'; return; }

  let THREE;
  try { THREE = await import('three'); }
  catch (err) { console.warn('[portfolio] Three.js failed to load; falling back to static background.', err); canvas.style.display = 'none'; return; }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 18);
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const mobile = isMobileWidth();
  const nodeCount = mobile ? 45 : 130;
  const spread = 16;
  const positions = [];
  for (let i = 0; i < nodeCount; i++) positions.push((Math.random() - 0.5) * spread * 1.8, (Math.random() - 0.5) * spread, (Math.random() - 0.5) * 10);
  const nodeGeo = new THREE.BufferGeometry();
  nodeGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  const nodeMat = new THREE.PointsMaterial({ color: 0x00e5ff, size: 0.09, transparent: true, opacity: 0.85, sizeAttenuation: true });
  const nodes = new THREE.Points(nodeGeo, nodeMat);

  const traceThreshold = mobile ? 3.2 : 3.8;
  const tracePositions = [];
  for (let i = 0; i < nodeCount; i++) {
    for (let j = i + 1; j < nodeCount; j++) {
      const dx = positions[i*3] - positions[j*3], dy = positions[i*3+1] - positions[j*3+1], dz = positions[i*3+2] - positions[j*3+2];
      if (Math.sqrt(dx*dx + dy*dy + dz*dz) < traceThreshold) {
        tracePositions.push(positions[i*3], positions[i*3+1], positions[i*3+2], positions[j*3], positions[j*3+1], positions[j*3+2]);
      }
    }
  }
  const traceGeo = new THREE.BufferGeometry();
  traceGeo.setAttribute('position', new THREE.Float32BufferAttribute(tracePositions, 3));
  const traceMat = new THREE.LineBasicMaterial({ color: 0x7b61ff, transparent: true, opacity: 0.18 });
  const traces = new THREE.LineSegments(traceGeo, traceMat);

  const segmentCount = Math.floor(tracePositions.length / 6);
  const pulseCount = mobile ? 6 : 16;
  const pulseGeo = new THREE.BufferGeometry();
  pulseGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pulseCount * 3), 3));
  const pulseMat = new THREE.PointsMaterial({ color: 0x39ff88, size: 0.16, transparent: true, opacity: 0.95 });
  const pulses = new THREE.Points(pulseGeo, pulseMat);
  const pulseState = Array.from({ length: pulseCount }, () => ({ seg: Math.floor(Math.random() * Math.max(segmentCount, 1)), t: Math.random() }));

  const group = new THREE.Group();
  group.add(nodes, traces, pulses);
  scene.add(group);

  let mouseX = 0, mouseY = 0;
  const onMouseMove = e => { mouseX = (e.clientX / window.innerWidth) - 0.5; mouseY = (e.clientY / window.innerHeight) - 0.5; };
  window.addEventListener('mousemove', onMouseMove);
  const onResize = () => {
    const w = window.innerWidth, h = window.innerHeight;
    camera.aspect = w / h; camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  };
  window.addEventListener('resize', onResize);

  const clock = new THREE.Clock();
  let rafId = null;
  function tick() {
    const dt = Math.min(clock.getDelta(), 0.05);
    group.rotation.y += 0.0007 + (mouseX * 0.4 - group.rotation.y) * 0.02;
    group.rotation.x += (-mouseY * 0.25 - group.rotation.x) * 0.02;
    if (segmentCount > 0) {
      const posAttr = pulseGeo.attributes.position;
      pulseState.forEach((p, i) => {
        p.t += dt * 0.35;
        if (p.t > 1) { p.t = 0; p.seg = Math.floor(Math.random() * segmentCount); }
        const a = p.seg * 6;
        posAttr.array[i*3]   = tracePositions[a]   + (tracePositions[a+3] - tracePositions[a])   * p.t;
        posAttr.array[i*3+1] = tracePositions[a+1] + (tracePositions[a+4] - tracePositions[a+1]) * p.t;
        posAttr.array[i*3+2] = tracePositions[a+2] + (tracePositions[a+5] - tracePositions[a+2]) * p.t;
      });
      posAttr.needsUpdate = true;
    }
    renderer.render(scene, camera);
    rafId = requestAnimationFrame(tick);
  }
  function startLoop() { if (rafId === null) rafId = requestAnimationFrame(tick); }
  function stopLoop() { if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; } }
  startLoop();

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting && !document.hidden) startLoop(); else stopLoop(); });
  }, { threshold: 0 });
  io.observe(canvas);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopLoop();
    else { const r = canvas.getBoundingClientRect(); if (r.bottom > 0 && r.top < window.innerHeight) startLoop(); }
  });
}

/* ---------- init orchestration (runs on every page) ---------- */
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = qs('#footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  if (prefersReducedMotion) document.body.classList.add('reduced-motion');

  safe(initPageTransition, 'initPageTransition');
  safe(initLoaderMessages, 'initLoaderMessages');

  safe(renderEducation, 'renderEducation');
  safe(renderSkills, 'renderSkills');
  safe(renderPatents, 'renderPatents');
  safe(renderDashboard, 'renderDashboard');
  safe(renderExperience, 'renderExperience');
  safe(renderProjects, 'renderProjects');
  safe(renderCertPageStats, 'renderCertPageStats');
  safe(renderAchievements, 'renderAchievements');
  safe(renderCertifications, 'renderCertifications');

  safe(initCrossPageLinks, 'initCrossPageLinks');
  safe(initCursor, 'initCursor');
  safe(initNavbar, 'initNavbar');
  safe(initProgressBar, 'initProgressBar');
  safe(initBackToTop, 'initBackToTop');
  safe(initTypedRoles, 'initTypedRoles');
  safe(initContactForm, 'initContactForm');
  safe(initScrollReveal, 'initScrollReveal');
  safe(initStatCounters, 'initStatCounters');
  initHeroScene();
});

const MIN_LOADER_MS = 1000;
const loaderStart = Date.now();
window.addEventListener('load', () => setTimeout(hideLoader, Math.max(0, MIN_LOADER_MS - (Date.now() - loaderStart))));
setTimeout(hideLoader, 6000);
