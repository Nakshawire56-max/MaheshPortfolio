// ============================================================
// SITE SETTINGS: edit these values
// ============================================================
const CONFIG = {
  EMAIL: "mahesh.shamal56@gmail.com",            // <-- put your real email here
  LINKEDIN_URL: "https://www.linkedin.com/in/mahesh-shamal/",  // <-- your LinkedIn profile
  YOUTUBE_CHANNEL_URL: "https://youtube.com/@maheshsamal1913", // <-- your channel link

  // Optional: paste a Formspree form URL (https://formspree.io) so messages arrive
  // in your inbox without opening the visitor's email app. Leave "" to use mailto.
  FORM_ENDPOINT: "",

  YOUTUBE_INTRO: "Video lessons for students preparing for the Lok Sewa civil engineering exam in Nepal.",

  // Add videos by pasting the ID from the video link (youtube.com/watch?v=THIS_PART)
  VIDEOS: [
    // { id: "VIDEO_ID_1", title: "Lok Sewa Civil: Surveying Practice Questions" },
    // { id: "VIDEO_ID_2", title: "Lok Sewa Civil: Structural Analysis Lesson" },
  ]
};

// Blueprint / Light Mode Toggle (remembers the visitor's choice)
const themeToggle = document.getElementById("themeToggle");
const themeLabel = document.getElementById("themeLabel");
const htmlEl = document.documentElement;

function applyTheme(mode) {
  htmlEl.setAttribute("data-theme", mode);
  if (themeLabel) themeLabel.textContent = mode === "dark" ? "Light" : "Blueprint";
}

try {
  const saved = localStorage.getItem("theme");
  if (saved === "dark" || saved === "light") applyTheme(saved);
} catch (e) {}

if (themeToggle && themeLabel) {
  themeToggle.addEventListener("click", () => {
    const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
}

// 9 Portfolio & Research Items
const ITEMS = [
  {
    id: "warming-pavilion",
    category: "bim",
    categoryLabel: "BIM & Architecture",
    badge: "Revit • Site Plan & 3D",
    title: "Ski Resort Warming Pavilion & Site Plan",
    meta: "Autodesk Revit • Metric Architectural & Site Model",
    coverImage: "assets/warming-3d.png",
    fitMode: "cover",
    images: [
      { src: "assets/warming-3d.png", alt: "Exterior 3D view of the ski resort warming pavilion in winter snow" },
      { src: "assets/warming-interior.png", alt: "Timber-lined interior lounge and glazing overlooking mountain slopes" },
      { src: "assets/warming-site-plan.png", alt: "Site plan for the warming hut showing building footprint and layout" }
    ],
    summary:
      "Metric Revit architectural model, interior view, and site plan for a cold-climate warming pavilion pairing timber structure, mountain glazing, and winter circulation.",
    points: [
      "Prepared the site plan layout for the warming hut showing building placement and site context.",
      "Balanced large glazed openings and timber framing for daylighting and cold-weather comfort.",
      "Organized circulation, seating, and views across exterior, interior, and site plan views."
    ]
  },
  {
    id: "daycare-facility",
    category: "bim",
    categoryLabel: "BIM & Architecture",
    badge: "Revit • Green Roof & PV",
    title: "Daycare Facility Design & Elevation",
    meta: "Autodesk Revit • Sustainable & Site BIM",
    coverImage: "assets/daycare-3d.png",
    fitMode: "cover",
    images: [
      { src: "assets/daycare-3d.png", alt: "Aerial 3D view of daycare building with green roof and solar panels" },
      { src: "assets/daycare-elevation.png", alt: "Orthographic architectural elevation with gridlines and datum levels" }
    ],
    summary:
      "Revit architectural design and elevation package for a daycare facility featuring a vegetated green roof, rooftop solar panels, and fenced play area.",
    points: [
      "Integrated a green roof and solar array to support sustainability and roof performance.",
      "Laid out outdoor play space, fencing, and site drop-off with clear circulation.",
      "Presented orthographic elevation views with gridlines, levels, and cladding callouts."
    ]
  },
  {
    id: "surveying-civil",
    category: "survey",
    categoryLabel: "Surveying & Civil",
    badge: "RTS, GNSS & Carlson • Since 2020",
    title: "Surveying & Civil Engineering (Nepal & Canada)",
    meta: "Robotic Total Station, GPS GNSS & Carlson Survey",
    coverImage: "assets/oakville-road-survey.jpg",
    fitMode: "contain",
    images: [
      {
        src: "assets/oakville-road-survey.jpg",
        alt: "Carlson Survey road survey drawing for a full-depth road maintenance project"
      },
      {
        src: "assets/survey-site.png",
        alt: "Mahesh Shamal working on site with surveying equipment"
      }
    ],
    summary:
      "Experienced in surveying and civil engineering work since 2020 across Nepal and Canada. In Nepal, worked on numerous trail bridge projects and road surveys—including road alignment surveys, cross-section and longitudinal profile surveys, fly levelling, differential levelling, contouring, and horizontal and vertical curve design surveys—alongside field survey data collection and Carlson Survey drafting for full-depth road maintenance in Oakville.",
    points: [
      "Collected field survey data using a Robotic Total Station and GPS GNSS and drafted survey plans in Carlson Survey for a full-depth road maintenance project in Oakville.",
      "Worked on numerous trail bridge projects and road surveys in Nepal since 2020, covering alignment surveys, cross-sections, longitudinal profiles, fly levelling, differential levelling, contouring, and horizontal and vertical curve design surveys."
    ]
  },
  {
    id: "commercial-renovation",
    category: "mep-env",
    categoryLabel: "MEP & Envelope",
    badge: "1:100 Elevations • 1:10 & A304",
    title: "Commercial Renovation & Envelope Sections",
    meta: "Architectural Drafting • Existing vs. Proposed & 1:10 Details",
    coverImage: "assets/reno-elevation.png",
    fitMode: "contain",
    images: [
      { src: "assets/reno-elevation.png", alt: "East Existing and East Proposed 1:100 building elevations" },
      { src: "assets/wall-detail.png", alt: "Building section details 1/A304 through 4/A304" },
      { src: "assets/wall-detail2.png", alt: "1:10 wall section detail at window sill with flashing and vapor control" }
    ],
    summary:
      "Existing-versus-proposed building elevations alongside section cuts and a 1:10 window sill detail showing envelope flashing and moisture control.",
    points: [
      "Compared existing conditions against proposed facade and stair changes at 1:100 scale.",
      "Detailed wall, foundation, and roof junctions across multiple A304 section cuts.",
      "Showed sloped metal flashing, pre-cast sill, vapor control tie-in, and spray-foam sealing at 1:10."
    ]
  },
  {
    id: "mep-systems",
    category: "mep-env",
    categoryLabel: "MEP & Envelope",
    badge: "HVAC M2.2 • Elec E1 • Sanitary",
    title: "HVAC, Electrical & Sanitary Drawings",
    meta: "Building Services • Ductwork, Lighting & Drainage",
    coverImage: "assets/mep-hvac.png",
    fitMode: "contain",
    images: [
      { src: "assets/mep-hvac.png", alt: "Level 2 HVAC plan M2.2 showing AHU-2, ducts, and diffusers" },
      { src: "assets/mep-electrical.png", alt: "First floor electrical system plan E1 with lighting and circuits" },
      { src: "assets/mep-plumbing.png", alt: "Sanitary drainage isometric showing fixtures, cleanouts, and outlet" }
    ],
    summary:
      "Coordinated building services drawings covering Level 2 HVAC ductwork, first-floor electrical/lighting layouts, and sanitary drainage routing.",
    points: [
      "Mapped supply/return runs, AHU zoning, controls, and diffusers on the Level 2 HVAC plan.",
      "Laid out lighting fixtures, switches, and circuit runs across the first-floor electrical plan.",
      "Traced sanitary branches, cleanouts, floor drains, and outlet tie-ins on an isometric diagram."
    ]
  },
  {
    id: "structural-framing",
    category: "struct-therm",
    categoryLabel: "Structural & Thermal",
    badge: "OBC Framing • Beams & Columns",
    title: "Floor Framing Layout & OBC Notes",
    meta: "Structural Drafting • Wood & Steel Framing",
    coverImage: "assets/struct-framing.jpg",
    fitMode: "contain",
    images: [
      { src: "assets/struct-framing.jpg", alt: "Floor framing plan with joists, beams, steel column, and nailing notes" }
    ],
    summary:
      "Dimensioned floor framing plan detailing joist spacing, double headers/trimmers, steel column support, cross-bridging, and OBC framing notes.",
    points: [
      "Specified joist sizes, spacing, strapping, and stair-opening framing with double trimmers and headers.",
      "Coordinated beam lines and steel column support across stepped floor areas.",
      "Included metric dimensions, fastener/bridging callouts, and OBC framing notes."
    ]
  },
  {
    id: "thermal-building-science",
    category: "struct-therm",
    categoryLabel: "Structural & Thermal",
    badge: "RSI 3.62 / R 20.56 • Thermal Map",
    title: "Wall Assembly R-Value & Thermal Map",
    meta: "Building Science • Component Breakdown & Heat Gradient",
    coverImage: "assets/therm-wall.png",
    fitMode: "contain",
    images: [
      { src: "assets/therm-wall.png", alt: "Brick cavity wall assembly diagram and RSI/R-value component table" },
      { src: "assets/therm-color.png", alt: "Finite-element thermal gradient color map with temperature legend" }
    ],
    summary:
      "Brick and insulated stud wall assembly evaluation pairing RSI/R-value layer calculations with a visual thermal gradient map.",
    points: [
      "Calculated effective thermal resistance (RSI 3.62 / R 20.56) across brick, air space, XPS, OSB, and cavity insulation.",
      "Compared nominal, center-of-cavity, and advanced-framing values across heat-flow paths.",
      "Paired layer-by-layer assembly details with a temperature distribution plot."
    ]
  },
  {
    id: "biochar-concrete-review",
    category: "research",
    categoryLabel: "Research Brief",
    badge: "CCCM • Aug 2026",
    title: "Biochar as a Low-Carbon Cement Additive",
    meta: "Centre for Climate Change Management • Literature Review",
    coverImage: "assets/biochar-chart.png",
    fitMode: "contain",
    images: [
      { src: "assets/biochar-chart.png", alt: "Carbon emissions comparison chart for cement and wood biochar" },
      { src: "assets/biochar-kiln.jpg", alt: "Rotary kiln clinker production process and CO2 emissions breakdown" }
    ],
    summary:
      "Synthesized global research at Mohawk College's CCCM on using pyrolyzed biomass—especially wood biochar—as a supplementary cementitious material and carbon sink in concrete, covering mix performance, durability trade-offs, and Canadian commercialization pathways.",
    points: [
      "Cement accounts for roughly 7%–8% of global CO2 emissions, driven largely by limestone calcination and kiln fuel heat.",
      "Moderate replacement rates (typically 1–3 wt%, up to 5 wt%) can aid internal curing and pore refinement, with studies reporting compressive strength gains up to ~18.95% while higher dosages risk lower workability or strength drop-off.",
      "Connects ready-mix/precast pathways and carbon-removal registries with practical hurdles like feedstock consistency, dispersion, and CSA A23.1 standardization."
    ]
  },
  {
    id: "eu-cbam-report",
    category: "research",
    categoryLabel: "Research Brief",
    badge: "CCCM • Jul 2026",
    title: "EU CBAM Definitive Phase (2026–2034)",
    meta: "Centre for Climate Change Management • Policy & Market Report",
    coverImage: "assets/cbam-trajectory.png",
    fitMode: "contain",
    images: [
      { src: "assets/cbam-trajectory.png", alt: "CBAM phase-in and cost progression trajectory chart from 2026 to 2034" },
      { src: "assets/cbam-sectors.png", alt: "Hexagon diagram of the six CBAM-covered sectors" }
    ],
    summary:
      "Analyzed the EU Carbon Border Adjustment Mechanism's 2026–2034 definitive phase for Mohawk College's CCCM, mapping compliance rules, emissions accounting, and trade implications for Canadian exporters across six high-carbon sectors.",
    points: [
      "As free EU ETS allowances phase down toward 2034, covered imports face certificate liabilities, strict primary-data rules (80/20 rule), and mark-ups on default values.",
      "Covers iron & steel, aluminum, cement, fertilizers, hydrogen, and electricity under defined scope and mass thresholds.",
      "Highlights Canada's clean electricity grid, MRV/GHGRP reporting history, CETA access, and potential deductions under Article 9 for domestic carbon pricing when backed by verified plant data."
    ]
  }
];

const gridEl = document.getElementById("project-grid");
const filterPills = document.querySelectorAll(".filter-pill");
const modalEl = document.getElementById("project-modal");
const modalCloseBtn = document.getElementById("modal-close");
const modalMainImg = document.getElementById("modal-main-image");
const modalThumbs = document.getElementById("modal-thumbnails");
const modalTag = document.getElementById("modal-tag");
const modalTitle = document.getElementById("modal-title");
const modalMeta = document.getElementById("modal-meta");
const modalDescription = document.getElementById("modal-description");
const modalPoints = document.getElementById("modal-points");
const yearEl = document.getElementById("year");

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

let lastFocusedElement = null;

function renderCards(filter = "all") {
  const filtered =
    filter === "all" ? ITEMS : ITEMS.filter((item) => item.category === filter);

  gridEl.innerHTML = filtered
    .map((item) => {
      const fitClass = item.fitMode === "contain" ? "contain-fit" : "";
      const sheetLabel =
        item.images.length > 1 ? `${item.images.length} images` : "1 image";

      return `
        <article class="project-card" tabindex="0" data-id="${item.id}" aria-label="Open ${item.title}">
          <div class="card-image-wrap ${fitClass}">
            <img src="${item.coverImage}" alt="${item.images[0].alt}" loading="lazy" />
            <span class="sheet-badge mono">${item.badge}</span>
          </div>
          <div class="card-body">
            <div class="card-top-row">
              <span class="card-tag">${item.categoryLabel}</span>
              <span class="card-count">${sheetLabel}</span>
            </div>
            <h3 class="card-title">${item.title}</h3>
            <p class="card-summary">${item.summary}</p>
            <span class="card-link">Inspect project &rarr;</span>
          </div>
        </article>
      `;
    })
    .join("");
}

function setActiveThumbnail(item, index) {
  const chosen = item.images[index] || item.images[0];
  modalMainImg.src = chosen.src;
  modalMainImg.alt = chosen.alt;

  const thumbButtons = modalThumbs.querySelectorAll(".thumb-btn");
  thumbButtons.forEach((btn, idx) => {
    btn.classList.toggle("active", idx === index);
  });
}

function openModal(itemId) {
  const item = ITEMS.find((entry) => entry.id === itemId);
  if (!item) return;

  lastFocusedElement = document.activeElement;

  modalTag.textContent = item.categoryLabel;
  modalTitle.textContent = item.title;
  modalMeta.textContent = item.meta;
  modalDescription.textContent = item.summary;

  modalPoints.innerHTML = item.points.map((pt) => `<li>${pt}</li>`).join("");

  modalThumbs.innerHTML = item.images
    .map(
      (img, idx) => `
        <button
          type="button"
          class="thumb-btn ${idx === 0 ? "active" : ""}"
          data-img-index="${idx}"
          aria-label="Show image ${idx + 1}: ${img.alt}"
        >
          <img src="${img.src}" alt="${img.alt}" />
        </button>
      `
    )
    .join("");

  setActiveThumbnail(item, 0);
  modalEl.dataset.currentItemId = item.id;
  modalEl.hidden = false;
  document.body.style.overflow = "hidden";
  modalCloseBtn.focus();
}

function closeModal() {
  modalEl.hidden = true;
  document.body.style.overflow = "";
  delete modalEl.dataset.currentItemId;
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

filterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    filterPills.forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    renderCards(pill.dataset.filter);
  });
});

gridEl.addEventListener("click", (event) => {
  const card = event.target.closest(".project-card");
  if (card) {
    openModal(card.dataset.id);
  }
});

gridEl.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    const card = event.target.closest(".project-card");
    if (card) {
      event.preventDefault();
      openModal(card.dataset.id);
    }
  }
});

modalThumbs.addEventListener("click", (event) => {
  const thumbBtn = event.target.closest(".thumb-btn");
  if (!thumbBtn) return;
  const item = ITEMS.find((entry) => entry.id === modalEl.dataset.currentItemId);
  if (!item) return;
  setActiveThumbnail(item, Number(thumbBtn.dataset.imgIndex));
});

modalCloseBtn.addEventListener("click", closeModal);

modalEl.addEventListener("click", (event) => {
  if (event.target.dataset.closeModal === "true") {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modalEl.hidden) {
    closeModal();
  }
});

renderCards("all");

// ============================================================
// Mobile menu + active link highlight
// ============================================================
const navToggle = document.getElementById("navToggle");
const primaryNav = document.getElementById("primaryNav");

function setMenu(open) {
  primaryNav.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

if (navToggle && primaryNav) {
  navToggle.addEventListener("click", () => setMenu(!primaryNav.classList.contains("open")));
  primaryNav.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });
}

const navLinks = [...document.querySelectorAll(".nav a")];
const spySections = navLinks
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((a) =>
            a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id)
          );
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  spySections.forEach((s) => spy.observe(s));
}

// ============================================================
// Links from settings
// ============================================================
const emailLink = document.getElementById("emailLink");
if (emailLink) emailLink.href = "mailto:" + CONFIG.EMAIL + "?subject=" + encodeURIComponent("Hello Mahesh");

const setHref = (id, url) => {
  const el = document.getElementById(id);
  if (el) el.href = url;
};
setHref("linkedinLink", CONFIG.LINKEDIN_URL);
setHref("youtubeLink", CONFIG.YOUTUBE_CHANNEL_URL);
setHref("ytVisit", CONFIG.YOUTUBE_CHANNEL_URL);
setHref("ytSubscribe", CONFIG.YOUTUBE_CHANNEL_URL + (CONFIG.YOUTUBE_CHANNEL_URL.includes("?") ? "&" : "?") + "sub_confirmation=1");

const copyBtn = document.getElementById("copyEmail");
const copyStatus = document.getElementById("copyStatus");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(CONFIG.EMAIL);
      copyStatus.textContent = "Copied " + CONFIG.EMAIL;
    } catch (e) {
      copyStatus.textContent = "Copy failed. My email is " + CONFIG.EMAIL;
    }
  });
}

// ============================================================
// YouTube videos (thumbnail first, player loads on click)
// ============================================================
const videoGrid = document.getElementById("video-grid");
const ytIntro = document.getElementById("ytIntro");
if (ytIntro) ytIntro.textContent = CONFIG.YOUTUBE_INTRO;

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

if (videoGrid) {
  if (CONFIG.VIDEOS.length === 0) {
    videoGrid.innerHTML =
      '<p class="yt-empty">Watch all lessons on my YouTube channel: <a href="' +
      escapeHtml(CONFIG.YOUTUBE_CHANNEL_URL) +
      '" target="_blank" rel="noopener noreferrer">open the channel</a>.</p>';
  } else {
    videoGrid.innerHTML = CONFIG.VIDEOS.map(
      (v) => `
        <figure class="video-card">
          <button class="video-thumb" type="button" data-video-id="${escapeHtml(v.id)}" aria-label="Play video: ${escapeHtml(v.title)}">
            <img src="https://i.ytimg.com/vi/${encodeURIComponent(v.id)}/hqdefault.jpg" alt="" loading="lazy" />
            <span class="play-icon" aria-hidden="true"></span>
          </button>
          <figcaption>${escapeHtml(v.title)}</figcaption>
        </figure>`
    ).join("");

    videoGrid.addEventListener("click", (e) => {
      const btn = e.target.closest(".video-thumb");
      if (!btn) return;
      const iframe = document.createElement("iframe");
      iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(btn.dataset.videoId) + "?autoplay=1&rel=0";
      iframe.title = btn.getAttribute("aria-label").replace("Play video: ", "");
      iframe.allow = "accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen";
      iframe.allowFullscreen = true;
      btn.replaceWith(iframe);
    });
  }
}

// ============================================================
// Contact form
// ============================================================
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(contactForm));
    formStatus.className = "form-status";

    if (data.company) return; // spam trap filled

    if (!data.name.trim() || !data.message.trim() || !/^\S+@\S+\.\S+$/.test(data.email.trim())) {
      formStatus.classList.add("error");
      formStatus.textContent = "Please enter your name, a valid email and a message.";
      return;
    }

    if (CONFIG.FORM_ENDPOINT) {
      formStatus.textContent = "Sending...";
      try {
        const res = await fetch(CONFIG.FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name: data.name, email: data.email, topic: data.topic, message: data.message })
        });
        if (!res.ok) throw new Error("bad response");
        contactForm.reset();
        formStatus.classList.add("success");
        formStatus.textContent = "Message sent. I will reply to " + data.email + " soon.";
      } catch (err) {
        formStatus.classList.add("error");
        formStatus.textContent = "Message not sent. Please email " + CONFIG.EMAIL + " directly.";
      }
      return;
    }

    // No form service set up: open the visitor's email app with the message filled in
    const body = data.message + "\n\n" + data.name + "\n" + data.email;
    window.location.href =
      "mailto:" + CONFIG.EMAIL +
      "?subject=" + encodeURIComponent("[Portfolio] " + data.topic) +
      "&body=" + encodeURIComponent(body);
    formStatus.classList.add("success");
    formStatus.textContent = "Your email app should open with the message ready to send.";
  });
}


// ============================================================
// NEW: "See related projects" links filter the Work section
// ============================================================
document.querySelectorAll("[data-filter-link]").forEach((link) => {
  link.addEventListener("click", () => {
    const pill = document.querySelector('.filter-pill[data-filter="' + link.dataset.filterLink + '"]');
    if (pill) pill.click();
  });
});


// ============================================================
// NEW: BLOG
// To publish a new article each month, copy one block inside BLOG_POSTS,
// paste it at the TOP of the list, and change id, date, title, etc.
//   id       : short unique name, no spaces
//   date     : "YYYY-MM-DD"
//   banner   : the banner image path, e.g. "assets/blog-your-title.jpg"
//              (put the image in the assets folder; leave "" for no banner)
//   bannerAlt: one sentence describing the picture
//   content  : the article as HTML. Use <h4> for headings, <h5> for
//              sub-headings, <p> for paragraphs, <ul><li> for lists.
// ============================================================
const BLOG_POSTS = [
  {
    id: "ai-powered-engineering",
    date: "2026-12-03",
    banner: "assets/blog-ai-powered-engineering.jpg",
    bannerAlt: "Engineer holding a tablet showing a holographic building model on a construction site at sunset, with AI chip graphic",
    category: "Civil Engineering • Construction Technology • Artificial Intelligence",
    title: "From Traditional Construction to AI-Powered Engineering: Are We Entering a New Era?",
    excerpt:
      "Discover how artificial intelligence is transforming the construction industry through smarter project management, automated quality inspections, predictive maintenance and improved construction safety.",
    tags: ["AI in Construction", "QA/QC", "Digital Twins", "Safety"],
    content: `
      <h4>1. Introduction</h4>
      <p>The construction industry has always been essential to economic development, shaping the cities, roads, bridges and infrastructure that support modern society. However, despite significant technological advancements in other industries, construction has traditionally relied on conventional methods, manual inspections and experience-based decision-making.</p>
      <p>Today, that is beginning to change.</p>
      <p>Artificial Intelligence (AI) is emerging as one of the most influential technologies in modern engineering. From identifying construction defects to predicting project delays, AI is introducing new ways to improve efficiency, accuracy and decision-making across construction projects.</p>
      <p>But an important question remains: <strong>Are we moving towards a future where artificial intelligence becomes an essential part of everyday engineering?</strong></p>
      <p>The answer may be closer than we think.</p>

      <h4>2. Why Does the Construction Industry Need AI?</h4>
      <p>Construction projects are becoming increasingly complex. Engineers and project managers must coordinate multiple subcontractors, manage tight schedules, control budgets and maintain strict quality and safety standards.</p>
      <p>Traditional construction management often faces several challenges:</p>
      <ul>
        <li><strong>Project delays:</strong> Poor coordination, unexpected site conditions and scheduling conflicts can affect project timelines.</li>
        <li><strong>Cost overruns:</strong> Inaccurate estimates, material wastage and unexpected expenses can increase project costs.</li>
        <li><strong>Quality control issues:</strong> Manual inspections can be time-consuming, and defects may go unnoticed.</li>
        <li><strong>Labour shortages:</strong> A shortage of skilled workers puts additional pressure on construction companies.</li>
        <li><strong>Safety concerns:</strong> Identifying hazards and preventing workplace incidents remain major priorities.</li>
      </ul>
      <p>Artificial intelligence offers an opportunity to address these challenges by analyzing information, recognizing patterns and supporting faster, more informed decisions.</p>

      <h4>3. How Is AI Transforming Construction Engineering?</h4>

      <h5>3.1 AI in Construction Project Management</h5>
      <p>One of the most promising applications of AI is construction project management.</p>
      <p>Project managers regularly deal with schedules, budgets, material procurement and workforce coordination. AI-powered systems can analyze project information to identify potential scheduling conflicts, forecast delays and highlight areas that require attention.</p>
      <p>For example, imagine a construction project where several subcontractors are scheduled to work in the same area. An AI-assisted scheduling system could analyze dependencies and identify potential coordination conflicts before they affect the construction schedule.</p>
      <p>This allows project teams to take preventive action rather than constantly reacting to problems.</p>

      <h5>3.2 AI in Quality Assurance and Quality Control (QA/QC)</h5>
      <p>Quality assurance and quality control are critical components of every construction project.</p>
      <p>Traditional inspection processes often involve engineers manually reviewing drawings, inspecting completed work, recording deficiencies and following up on corrective actions.</p>
      <p>AI can support these processes in several ways.</p>
      <p>Computer vision technology can analyze construction site photographs and identify visible issues, such as:</p>
      <ul>
        <li>Concrete surface cracks.</li>
        <li>Incomplete installations.</li>
        <li>Visible finishing defects.</li>
        <li>Missing construction components.</li>
        <li>Potential deviations from expected site conditions.</li>
      </ul>
      <p>For example, an engineer could capture photographs of a completed installation and use an AI-assisted inspection system to flag areas that may require further examination.</p>
      <p>However, AI-generated findings should not automatically be considered confirmed deficiencies. Qualified engineers and inspectors must verify the results against project drawings, specifications, applicable codes and contractual requirements.</p>
      <p class="pullquote">AI should support professional judgment, not replace it.</p>

      <h5>3.3 AI in Construction Safety</h5>
      <p>Construction sites involve numerous hazards, including working at heights, moving equipment, electrical risks and hazardous working environments.</p>
      <p>AI-powered computer vision systems can analyze camera footage to identify potential safety concerns.</p>
      <p>Depending on the system and its configuration, these technologies can help detect:</p>
      <ul>
        <li>Missing personal protective equipment (PPE).</li>
        <li>Unauthorized access to restricted areas.</li>
        <li>Unsafe proximity to moving equipment.</li>
        <li>Potentially hazardous site activities.</li>
      </ul>
      <p>This creates opportunities for earlier hazard identification and more proactive safety management.</p>
      <p>Nevertheless, technology alone cannot guarantee workplace safety. Proper training, supervision and established safety procedures remain essential.</p>

      <h5>3.4 AI in Cost Estimation and Material Management</h5>
      <p>Accurate cost estimation is fundamental to successful construction projects.</p>
      <p>AI can analyze historical project information, material prices, quantities and productivity data to support more informed cost estimates.</p>
      <p>It can also help project teams forecast material requirements and identify potential procurement issues.</p>
      <p>For instance, an AI-assisted system could analyze previous concrete consumption, project quantities and construction progress to estimate future material requirements.</p>
      <p>This may help reduce unnecessary purchasing, material wastage and avoidable project expenses.</p>

      <h4>4. Digital Twins and the Future of Smart Construction</h4>
      <p>Another important development connected to AI is Digital Twin technology.</p>
      <p>A digital twin is a virtual representation of a physical asset, such as a building, bridge or infrastructure system.</p>
      <p>When connected to real-time information from sensors and other data sources, a digital twin can help engineers monitor the condition and performance of physical infrastructure.</p>
      <p>For example, sensors installed in a bridge may collect information about vibration, temperature and structural movement. Engineers can use this information to understand changes in structural behaviour and identify conditions that require investigation.</p>
      <p>When combined with AI, digital twins can also support predictive maintenance and infrastructure management.</p>
      <p>This represents a significant shift from simply maintaining infrastructure after problems occur to identifying potential issues earlier.</p>

      <h4>5. Will AI Replace Construction Engineers?</h4>
      <p>One of the biggest concerns surrounding artificial intelligence is whether it will eventually replace engineering professionals.</p>
      <p>Although AI can automate certain repetitive tasks and assist with technical analysis, construction engineering requires much more than processing information.</p>
      <p>Engineers must understand site conditions, interpret technical requirements, evaluate risks, communicate with stakeholders and make decisions that carry professional and contractual responsibilities.</p>
      <p>AI may help engineers work more efficiently, but it cannot independently assume all these responsibilities.</p>
      <p>The future is more likely to involve collaboration between engineering professionals and intelligent technologies.</p>
      <p>Engineers who understand how to use AI effectively may gain an advantage over those who rely exclusively on traditional working methods.</p>

      <h4>6. Challenges and Limitations of AI in Construction</h4>
      <p>Despite its potential, implementing AI across the construction industry is not without challenges.</p>
      <p><strong>Data quality:</strong> AI systems depend on reliable information. Inaccurate or incomplete project data can produce misleading results.</p>
      <p><strong>Implementation costs:</strong> Advanced software, hardware, training and integration may create financial barriers, particularly for smaller contractors.</p>
      <p><strong>Data privacy and cybersecurity:</strong> Construction companies must protect sensitive project information, drawings, financial records and client data.</p>
      <p><strong>Technical knowledge:</strong> Employees need appropriate training to understand and use AI-powered systems effectively.</p>
      <p><strong>Human accountability:</strong> Engineering decisions must remain subject to appropriate professional review, verification and responsibility.</p>
      <p>Understanding these limitations is essential before introducing AI into real-world construction operations.</p>

      <h4>7. What Does the Future Hold for AI-Powered Engineering?</h4>
      <p>The construction industry is entering a period of technological transformation.</p>
      <p>As AI, Building Information Modelling (BIM), robotics, drones, digital twins and advanced data analytics continue to develop, construction professionals will have access to increasingly sophisticated tools.</p>
      <p>Future construction projects may involve more automated inspections, intelligent scheduling systems, predictive maintenance and data-driven quality management.</p>
      <p>However, successful transformation will depend not only on adopting new technologies but also on developing the skills, processes and organizational culture needed to use them effectively.</p>
      <p>The companies that combine engineering expertise with technological innovation will be better positioned to adapt to the changing industry.</p>

      <h4>8. Conclusion</h4>
      <p>Artificial intelligence is not simply another technological trend. It represents an opportunity to rethink how construction projects are designed, managed, inspected and maintained.</p>
      <p>From improving project scheduling to supporting quality inspections and strengthening safety management, AI has the potential to address several long-standing challenges within the construction industry.</p>
      <p>However, technology should never replace engineering judgment, professional accountability or practical site experience.</p>
      <p>The real opportunity lies in combining human expertise with intelligent systems to build projects that are safer, more efficient, more sustainable and better managed.</p>
      <p class="pullquote">The future of construction engineering will not necessarily be built by AI alone. It will be built by engineers who know how to use AI.</p>
      <p><strong>Final Thought:</strong> The question is no longer whether technology will influence construction engineering. The real question is how prepared today's engineering professionals are to embrace that transformation.</p>
    `
  }
];

const blogListEl = document.getElementById("blog-list");
const blogModal = document.getElementById("blog-modal");
const blogCloseBtn = document.getElementById("blog-close");
let blogLastFocus = null;

function postReadMinutes(post) {
  const words = post.content.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

function postMonthYear(post) {
  return new Date(post.date + "T00:00:00").toLocaleDateString("en-CA", { month: "long", year: "numeric" });
}

function renderBlog() {
  if (!blogListEl) return;
  const posts = [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date));

  if (posts.length === 0) {
    blogListEl.innerHTML = '<p class="blog-empty">The first article is coming soon.</p>';
    return;
  }

  blogListEl.innerHTML = posts
    .map(
      (post) => `
      <article class="blog-card ${post.banner ? "has-banner" : ""}" tabindex="0" data-post-id="${post.id}" aria-label="Read article: ${post.title}">
        ${post.banner ? `<div class="blog-thumb"><img src="${post.banner}" alt="${post.bannerAlt || ""}" loading="lazy" /></div>` : ""}
        <div class="blog-body">
          <p class="blog-meta mono">
            <span class="blog-date">${postMonthYear(post)}</span>
            <span class="blog-read">${postReadMinutes(post)} min read</span>
          </p>
          <h3>${post.title}</h3>
          <p class="blog-excerpt">${post.excerpt}</p>
          <ul class="blog-tags">${post.tags.map((t) => `<li>${t}</li>`).join("")}</ul>
          <span class="blog-more">Read article &rarr;</span>
        </div>
      </article>`
    )
    .join("");
}

function openPost(id) {
  const post = BLOG_POSTS.find((p) => p.id === id);
  if (!post) return;
  blogLastFocus = document.activeElement;

  const bannerEl = document.getElementById("blog-modal-banner");
  if (post.banner) {
    bannerEl.src = post.banner;
    bannerEl.alt = post.bannerAlt || "";
    bannerEl.hidden = false;
  } else {
    bannerEl.hidden = true;
    bannerEl.removeAttribute("src");
  }

  document.getElementById("blog-modal-cat").textContent = post.category;
  document.getElementById("blog-modal-title").textContent = post.title;
  document.getElementById("blog-modal-meta").textContent =
    "By Mahesh Shamal • " + postMonthYear(post) + " • " + postReadMinutes(post) + " min read";
  document.getElementById("blog-modal-body").innerHTML = post.content;

  blogModal.hidden = false;
  blogModal.querySelector(".modal-panel").scrollTop = 0;
  document.body.style.overflow = "hidden";
  blogCloseBtn.focus();
}

function closePost() {
  blogModal.hidden = true;
  document.body.style.overflow = "";
  if (blogLastFocus && typeof blogLastFocus.focus === "function") blogLastFocus.focus();
}

if (blogListEl && blogModal) {
  renderBlog();

  blogListEl.addEventListener("click", (e) => {
    const card = e.target.closest(".blog-card");
    if (card) openPost(card.dataset.postId);
  });
  blogListEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const card = e.target.closest(".blog-card");
      if (card) {
        e.preventDefault();
        openPost(card.dataset.postId);
      }
    }
  });

  blogCloseBtn.addEventListener("click", closePost);
  blogModal.addEventListener("click", (e) => {
    if (e.target.closest("[data-close-blog]")) closePost();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !blogModal.hidden) closePost();
  });
}


// ============================================================
// NEW: NAKSHAWIRE PROJECT SETTINGS
// projectLink : paste your project link here when you have one
//               (website, GitHub, Google Drive demo, etc.). Leave "" to hide
//               the "Visit Project" button.
// screenshots : the pictures shown on the right of the NakshaWire section.
//   src     : image path in the assets folder
//   alt     : short description for screen readers
//   label   : small tag on the picture, e.g. "Concept design" or "Current build"
//   caption : one line shown under the picture
//   Click a picture on the site to enlarge it.
// ============================================================
const NAKSHAWIRE = {
  projectLink: "",
  screenshots: [
    {
      src: "assets/nakshawire-dashboard-concept.jpg",
      alt: "NakshaWire concept dashboard showing project summary cards, a project overview chart, a deficiency summary and recent projects",
      label: "Concept design",
      caption: "Conceptual dashboard design. Figures, names and projects shown are sample data for illustration, not real usage."
    },
    // Add your original dashboard here when ready, for example:
    // {
    //   src: "assets/nakshawire-current-dashboard.png",
    //   alt: "NakshaWire dashboard in the current build",
    //   label: "Current build",
    //   caption: "Screenshot from the app currently in development."
    // },
  ]
};

document.documentElement.classList.add("js");

(function initNakshaWire() {
  const exploreBtn = document.getElementById("nwExplore");
  const linkBtn = document.getElementById("nwProjectLink");

  if (NAKSHAWIRE.projectLink) {
    if (exploreBtn) {
      exploreBtn.href = NAKSHAWIRE.projectLink;
      exploreBtn.target = "_blank";
      exploreBtn.rel = "noopener noreferrer";
    }
    if (linkBtn) {
      linkBtn.href = NAKSHAWIRE.projectLink;
      linkBtn.hidden = false;
    }
  }

  // Show real screenshots (with a label and caption) instead of the drawn illustration
  const visual = document.getElementById("nw-visual");
  const shots = NAKSHAWIRE.screenshots;
  if (visual && shots.length > 0) {
    const esc = (s) => String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const thumbs = shots.length > 1
      ? '<div class="nw-shots-thumbs">' +
        shots.map((s, i) =>
          '<button type="button" class="' + (i === 0 ? "on" : "") + '" data-i="' + i + '" aria-label="Show: ' + esc(s.label || "screenshot " + (i + 1)) + '">' +
          '<img src="' + esc(s.src) + '" alt="" loading="lazy" /></button>'
        ).join("") + "</div>"
      : "";

    visual.classList.add("has-shots");
    visual.innerHTML =
      '<div class="nw-shot">' +
        '<button type="button" class="nw-shot-open" aria-label="Enlarge screenshot">' +
          '<img class="nw-shots-main" alt="" />' +
        "</button>" +
        '<span class="nw-shot-label"></span>' +
      "</div>" + thumbs + '<p class="nw-caption"></p>';

    const mainImg = visual.querySelector(".nw-shots-main");
    const labelEl = visual.querySelector(".nw-shot-label");
    const capEl = visual.querySelector(".nw-caption");
    let current = 0;

    const show = (i) => {
      current = i;
      const s = shots[i];
      mainImg.src = s.src;
      mainImg.alt = s.alt || "NakshaWire screenshot";
      labelEl.textContent = s.label || "";
      labelEl.hidden = !s.label;
      capEl.textContent = s.caption || "";
      visual.querySelectorAll("button[data-i]").forEach((x) => x.classList.toggle("on", Number(x.dataset.i) === i));
    };
    show(0);

    // Simple click-to-enlarge viewer
    const box = document.createElement("div");
    box.className = "nw-lightbox";
    box.hidden = true;
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Enlarged screenshot");
    box.innerHTML = '<button type="button" class="nw-lightbox-close" aria-label="Close">&times;</button><img alt="" />';
    document.body.appendChild(box);
    const boxImg = box.querySelector("img");
    let opener = null;

    const openBox = () => {
      opener = document.activeElement;
      boxImg.src = shots[current].src;
      boxImg.alt = shots[current].alt || "";
      box.hidden = false;
      document.body.style.overflow = "hidden";
      box.querySelector("button").focus();
    };
    const closeBox = () => {
      box.hidden = true;
      document.body.style.overflow = "";
      if (opener && opener.focus) opener.focus();
    };

    visual.addEventListener("click", (e) => {
      const t = e.target.closest("button[data-i]");
      if (t) { show(Number(t.dataset.i)); return; }
      if (e.target.closest(".nw-shot-open")) openBox();
    });
    box.addEventListener("click", closeBox);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !box.hidden) closeBox(); });
  }

  // Gentle scroll-in animation
  const items = document.querySelectorAll(".nw-reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("is-visible"));
  }
})();
