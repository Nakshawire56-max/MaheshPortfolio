// ============================================================
// SITE SETTINGS: edit these values
// ============================================================
const CONFIG = {
  EMAIL: "mahesh.shamal56@gmail.com",
  LINKEDIN_URL: "https://www.linkedin.com/in/mahesh-shamal/",
  YOUTUBE_CHANNEL_URL: "https://youtube.com/@maheshsamal1913",

  // Optional: paste a Formspree form URL (https://formspree.io) so messages arrive
  // in your inbox without opening the visitor's email app. Leave "" to use mailto.
  FORM_ENDPOINT: "",

    YOUTUBE_INTRO: "Video lessons for students preparing for the Lok Sewa civil engineering exam in Nepal.",

  // Add each lesson: paste the ID from the video link (youtube.com/watch?v=THIS_PART)
  VIDEOS: [
    // { id: "VIDEO_ID_1", title: "Lok Sewa Civil: Surveying Practice Questions" },
    // { id: "VIDEO_ID_2", title: "Lok Sewa Civil: Structural Analysis Lesson" },
    // { id: "VIDEO_ID_3", title: "Lok Sewa Civil: Past Paper Discussion" },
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
// NEW: Mobile menu + active link highlight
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
// NEW: Links from settings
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
// NEW: YouTube videos (thumbnail first, player loads on click)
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
      '<p class="yt-empty">Watch all lessons on my YouTube channel: <a href="' +      escapeHtml(CONFIG.YOUTUBE_CHANNEL_URL) +
      '" target="_blank" rel="noopener noreferrer">visit the channel on YouTube</a>.</p>';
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
// NEW: Contact form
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