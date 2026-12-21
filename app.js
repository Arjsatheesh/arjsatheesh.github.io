const DATA = {
  projects: {
    kicker: "Selected Work",
    title: "Featured Projects",
    items: [
      {
        t: "RoadGuard Pro",
        i: "🚨",
        s: "24/7 Roadside Assistance · Live Site",
        banner: "linear-gradient(135deg, rgba(152, 28, 130, 0.52) 0%, rgba(237, 109, 101, 0.35) 55%, rgba(16, 16, 16, 0.85) 100%)",
        live: true,
        tags: [
          "Next.js 15",
          "TypeScript",
          "Tailwind CSS",
          "Leaflet Maps",
          "AI Triage",
        ],
        d: [
          "24/7 roadside assistance across India and Kerala with a 3-step SOS dispatch flow, vehicle-adjusted INR pricing, and live OpenStreetMap fleet tracking.",
          "Includes AI Breakdown Diagnosis (Gemini + built-in triage engine), Multi-Vehicle Garage, shareable Family Safety live tracking links, OTP login, plus Provider & Admin consoles.",
        ],
        links: [
          ["Live Demo ↗", "https://roadguard-pro.vercel.app/"],
          ["GitHub Code", "https://github.com/Arjsatheesh/roadguard-pro"],
        ],
        arch: [
          {
            layer: "Client",
            title: "3-Step SOS Capture",
            summary: "GPS location, issue category & vehicle type",
            detail: "Collects live coordinates, vehicle class, and breakdown symptoms across desktop and mobile with OTP verification and Multi-Vehicle Garage presets.",
            note: "Fault tolerance: works offline-friendly on weak highway data via compact payloads.",
          },
          {
            layer: "AI Engine",
            title: "Gemini + Triage Fallback",
            summary: "Severity scoring & instant self-checks",
            detail: "Routes symptoms through Gemini API for structured breakdown triage while keeping a deterministic rule engine ready if LLM calls rate-limit or fail.",
            note: "Zero single point of failure: built-in triage guarantees response continuity.",
          },
          {
            layer: "Dispatch",
            title: "Vehicle-Adjusted Pricing",
            summary: "Dynamic INR estimate & Provider match",
            detail: "Computes transparent tow/repair rates from distance and vehicle weight class, then pushes job alerts to Provider and Admin dashboards.",
            note: "Role separation: isolated Driver, Provider, and Admin views.",
          },
          {
            layer: "Maps / Safety",
            title: "Leaflet Live Fleet Link",
            summary: "OpenStreetMap tracking & family share",
            detail: "Renders responder route updates on Leaflet tiles without proprietary map lock-in and generates shareable Family Safety tracking links.",
            note: "Live tracking link updates ETA cleanly without exposing driver credentials.",
          },
        ],
      },
      {
        t: "TrackDirect",
        i: "📦",
        s: "Official Courier Tracking Directory · Live Site",
        banner: "linear-gradient(135deg, rgba(210, 255, 38, 0.42) 0%, rgba(22, 163, 74, 0.28) 55%, rgba(13, 14, 12, 0.92) 100%)",
        live: true,
        tags: [
          "Next.js 16",
          "TypeScript",
          "Tailwind CSS",
          "28 Carriers",
          "Vercel",
        ],
        d: [
          "Single-directory courier tracker across 28 global and regional carriers (UPS, FedEx, DHL, USPS, India Post, DTDC, Blue Dart, Royal Mail) that routes straight to verified official portals.",
          "Features instant tracking-format auto-detection, dedicated /couriers/[id] static pages, clipboard copy assist for CAPTCHA-gated portals, and local browser lookup history.",
        ],
        links: [
          ["Live Site ↗", "https://trackdirect.vercel.app/"],
          ["GitHub Code", "https://github.com/Arjsatheesh/trackdirect"],
        ],
        arch: [
          {
            layer: "Client",
            title: "Accessible Tracking Workbench",
            summary: "Auto-normalization, kinetic UI & local history",
            detail: "Normalizes pasted tracking codes, syncs ARIA validation after user interaction, and stores recent lookups privately in versioned browser localStorage.",
            note: "Zero server tracking or third-party ad scraping.",
          },
          {
            layer: "Detection",
            title: "Carrier Pattern Engine",
            summary: "Confidence-ranked regex matching across 28 carriers",
            detail: "Recognizes UPS 1Z codes, UPU S10 international formats (IN, GB, US, DE, AU), FedEx/DHL digit lengths, and regional courier prefixes in real time.",
            note: "Surfaces clickable candidate chips when formats overlap.",
          },
          {
            layer: "Routing",
            title: "Official Portal & Clipboard Assist",
            summary: "Direct deep-links + CAPTCHA portal fallback",
            detail: "Pre-fills official carrier tracking URLs where supported and automatically copies tracking numbers to the clipboard for portals like India Post, Blue Dart, and DTDC.",
            note: "Protects users from lookalike tracking phishing sites.",
          },
          {
            layer: "Deployment",
            title: "Next.js 16 Static + Vercel CI",
            summary: "33 pre-rendered routes & GitHub auto-deploy",
            detail: "Pre-renders the main directory plus 28 dedicated /couriers/[id] pages at build time with instant production rollouts on push to main.",
            note: "Zero external font or runtime database dependencies.",
          },
        ],
      },
      {
        t: "TechFix Assistant",
        i: "🛠️",
        s: "AI IT Helpdesk · HelpDesk XP",
        banner: "linear-gradient(135deg, rgba(0, 231, 133, 0.42) 0%, rgba(225, 29, 56, 0.34) 55%, rgba(16, 16, 16, 0.88) 100%)",
        live: true,
        tags: [
          "React",
          "TypeScript",
          "Cloudflare Workers",
          "Gemini API",
        ],
        d: [
          "Level-1 IT helpdesk AI wrapped in a nostalgic Windows XP-inspired desktop experience (boot screen, clickable desktop icons, Start menu, Recycle Bin easter egg, and dual Light Luna / Dark Crimson themes).",
          "Built around a Cloudflare Worker proxy that keeps the Gemini API key secret, enforces CORS, caps history and message length, detects/redacts pasted credentials, and generates structured IT ticket summaries.",
        ],
        links: [
          ["Live Site ↗", "https://arjsatheesh.github.io/techfix-assistant/"],
          ["GitHub Code", "https://github.com/Arjsatheesh/techfix-assistant"],
        ],
        arch: [
          {
            layer: "Interface",
            title: "HelpDesk XP Desktop & UI",
            summary: "Boot screen, desktop icons & retro chrome",
            detail: "Greets visitors with an XP-inspired boot screen (Press Enter or Skip), clickable desktop icons (HelpDesk, Quick Fix.exe, IT Notes.txt, Recycle Bin), a Ctrl+K quick-command popup, and full Light Luna / Dark Crimson themes.",
            note: "Original CSS/SVG vector artwork — fast static load with zero copyrighted assets.",
          },
          {
            layer: "Edge Proxy",
            title: "Cloudflare Worker Gateway",
            summary: "Hidden API key, CORS & rate guardrails",
            detail: "Validates origins against an allowlist, blocks client-injected system roles, caps context to the last 10 messages (1,000 chars max), redacts accidental password/key pastes, and applies per-IP daily limits.",
            note: "11/11 unit-tested guardrails via node --test.",
          },
          {
            layer: "AI Engine",
            title: "Gemini Level-1 Troubleshooting",
            summary: "Clarify first → numbered steps → escalate",
            detail: "System prompt encodes real Level-1 IT methodology (cable/Wi-Fi → DHCP → DNS → router) with plain-language answers, one-click Copy buttons on diagnostic commands, and automatic category tagging.",
            note: "Runs fast (~1–1.5s) on gemini-3.5-flash-lite with an automatic Demo Mode fallback.",
          },
          {
            layer: "Escalation",
            title: "Structured IT Ticket Modal",
            summary: "Ready-to-paste Jira / ServiceNow summary",
            detail: "Summarizes the conversation via /api/ticket into Category, Priority, Title, Issue Summary, Device/OS, Steps Tried, and Reason for Escalation with Copy and Download .txt actions.",
            note: "Never includes secrets — replaces detected credentials with [REDACTED].",
          },
        ],
      },
      {
        t: "Reelmood",
        i: "🎬",
        s: "Mood-Based Movie Discovery · Live Site",
        banner: "linear-gradient(135deg, rgba(255, 93, 32, 0.48) 0%, rgba(176, 121, 0, 0.38) 55%, rgba(16, 16, 16, 0.85) 100%)",
        live: true,
        tags: [
          "JavaScript",
          "TMDB API",
          "Cloudflare Workers",
          "Unit Tests",
        ],
        d: [
          "One-tap 5-question mood, genre, language, and runtime matcher across English, Hindi, Malayalam, and Tamil cinema with streaming availability in UAE, India, US, and UK.",
          "Secured behind a Cloudflare Worker proxy so API keys never leak to the client, with cast filmographies, watchlist/diary tracking, and unit-tested matching logic.",
        ],
        links: [
          ["Live Site ↗", "https://arjsatheesh.github.io/reelmood/"],
          ["GitHub Code", "https://github.com/Arjsatheesh/reelmood"],
        ],
        arch: [
          {
            layer: "Frontend",
            title: "5-Question Mood Engine",
            summary: "Mood, vibe, language & runtime filters",
            detail: "Translates quick mood selections into weighted TMDB genre/keyword/vote-count queries covering EN, HI, ML, and TA releases.",
            note: "Unit-tested matching weights prevent empty result dead-ends.",
          },
          {
            layer: "Edge Proxy",
            title: "Cloudflare Worker Gateway",
            summary: "Zero exposed API keys & CORS control",
            detail: "All TMDB endpoints route through a serverless Cloudflare Worker that injects private Bearer credentials on the edge before forwarding requests.",
            note: "Security: TMDB API token never leaves Cloudflare secrets.",
          },
          {
            layer: "Data API",
            title: "TMDB Catalog & Providers",
            summary: "UAE, IN, US & UK watch availability",
            detail: "Enriches each title with trailers, cast filmographies, and regional OTT streaming badges tailored to UAE, India, US, and UK.",
            note: "Multi-region provider lookup per selected user region.",
          },
          {
            layer: "Browser State",
            title: "Watchlist & Film Diary",
            summary: "Instant local persistence & seen tracking",
            detail: "Stores saved watchlist picks, watched history, and mood preferences in local storage so repeat visits feel immediate with zero sign-up friction.",
            note: "Zero backend database overhead for instant static GitHub Pages loads.",
          },
        ],
      },
      {
        t: "Grade Vision AI",
        i: "🧠",
        s: "Automated Exam Evaluation · ML & NLP",
        banner: "linear-gradient(135deg, rgba(91, 108, 255, 0.48) 0%, rgba(152, 28, 130, 0.36) 55%, rgba(16, 16, 16, 0.85) 100%)",
        live: false,
        tags: ["Python", "OCR", "NLP", "Semantic Scoring"],
        d: [
          "Automated descriptive answer-sheet evaluation system that extracts handwritten/printed responses via OCR and scores conceptual similarity using NLP.",
          "Built to reduce manual grading bottlenecks while giving structured feedback on key points covered.",
        ],
        links: [
          ["GitHub Code", "https://github.com/Arjsatheesh/Grade-Vision-AI"],
        ],
        arch: [
          {
            layer: "Ingest",
            title: "Answer Sheet Preprocessing",
            summary: "Contrast normalization & skew cleanup",
            detail: "Prepares scanned printed or handwritten student sheets by normalizing lighting, cropping answer regions, and reducing scan noise.",
            note: "Improves character recognition accuracy on uneven mobile scans.",
          },
          {
            layer: "OCR",
            title: "Text & Line Extraction",
            summary: "Image-to-text transcription pipeline",
            detail: "Extracts structured plain text strings per question slot and normalizes spelling/punctuation noise before semantic comparison.",
            note: "Decoupled OCR stage enables swapping recognition backends cleanly.",
          },
          {
            layer: "NLP Model",
            title: "Semantic Rubric Scoring",
            summary: "Concept similarity vs answer key",
            detail: "Compares student meaning against model reference answers using NLP embeddings rather than brittle exact-keyword matching.",
            note: "Rewards paraphrased understanding instead of rote memorization.",
          },
          {
            layer: "Output",
            title: "Structured Score Report",
            summary: "Marks awarded + missed key concepts",
            detail: "Produces a per-question mark tally along with highlighted rubric points hit or missed so reviewers can audit quickly.",
            note: "Built to slash manual exam grading turnaround.",
          },
        ],
      },
      {
        t: "Blind Walking Stick",
        i: "🦯",
        s: "Assistive IoT Hardware · Arduino",
        banner: "linear-gradient(135deg, rgba(16, 185, 129, 0.42) 0%, rgba(91, 108, 255, 0.32) 55%, rgba(16, 16, 16, 0.85) 100%)",
        live: false,
        tags: ["Arduino Nano", "C++", "Ultrasonic Sensors", "Embedded"],
        d: [
          "Obstacle-detection walking aid for visually impaired users powered by ultrasonic distance sensing and real-time audio alerts.",
          "Authored the embedded C++ control loop and threshold calibration on Arduino Nano.",
        ],
        links: [],
        arch: [
          {
            layer: "Sensor",
            title: "HC-SR04 Ultrasonic Ping",
            summary: "Continuous echo time-of-flight scan",
            detail: "Emits 40kHz ultrasonic bursts ahead of the user and measures microsecond echo round-trip duration to calculate obstacle distance.",
            note: "Hardware polling runs in tight sub-100ms intervals for live response.",
          },
          {
            layer: "MCU",
            title: "Arduino Nano C++ Filter",
            summary: "Noise smoothing & threshold gating",
            detail: "Applies median/moving spike rejection to eliminate stray floor reflections before classifying obstacle proximity tiers.",
            note: "Prevents false alarms from uneven ground textures.",
          },
          {
            layer: "Logic",
            title: "Proximity Zone Mapping",
            summary: "Safe / Caution / Immediate-Stop bands",
            detail: "Maps filtered centimeter distance cleanly into stepped urgency bands so users perceive how close obstacles are without looking.",
            note: "Tunable thresholds for indoor corridors vs outdoor paths.",
          },
          {
            layer: "Actuator",
            title: "Cadence Buzzer Feedback",
            summary: "Frequency-modulated audio alerts",
            detail: "Drives piezo buzzer pulse intervals that speed up dynamically as distance narrows, preserving situational awareness.",
            note: "Low-power GPIO output built for battery endurance.",
          },
        ],
      },
    ],
  },
  experience: {
    kicker: "Career & Academics",
    title: "Experience & Education",
    items: [
      {
        t: "DTDC Express",
        i: "📦",
        s: "Associate Operations & IT Support · 2025–2026",
        tags: ["Workstation & Network Troubleshooting", "Excel", "Dispatch"],
        d: [
          "Diagnosed and resolved hardware, OS, printer, and LAN/internet issues on branch workstations to keep daily dispatch running with minimal downtime.",
          "Managed inbound/outbound parcel workflows, stock audits, and inventory reconciliation using Excel and internal tracking software.",
          "Coordinated last-mile courier schedules and resolved shipment delays and exceptions promptly.",
        ],
      },
      {
        t: "Teklearn",
        i: "💻",
        s: "Frontend Developer Intern",
        tags: ["Angular", "TypeScript", "Responsive UI"],
        d: [
          "Built responsive web interfaces and reusable UI components with Angular alongside a small product engineering team.",
          "Collaborated on layout consistency, form states, and cross-device responsiveness.",
        ],
      },
      {
        t: "B.Tech in Computer Science & Engineering",
        i: "🎓",
        s: "APJ Abdul Kalam Technological University · 2022–2025",
        tags: ["Software Engineering", "Databases", "Network Security"],
        d: [
          "Completed B.Tech CSE at Musaliar College of Engineering, Kerala, covering OOP, data structures, relational databases, operating systems, and network security.",
        ],
      },
      {
        t: "Diploma in Computer Hardware Engineering",
        i: "🔧",
        s: "SBTE Kerala · 2020–2022",
        tags: ["Hardware Diagnostics", "Component Repair", "OS Deployment"],
        d: [
          "Hands-on training in PC hardware diagnostics, component-level troubleshooting, system architecture, and Windows/Linux OS deployment.",
        ],
      },
    ],
  },
  skills: {
    kicker: "Capabilities",
    title: "IT Support & Engineering Skills",
    items: [
      {
        t: "Hardware & Peripherals",
        i: "🖥️",
        s: "Diagnostics & repair",
        tags: ["PC Faults", "Printers", "OS Deployment"],
        d: "Fault isolation across desktops, laptops, label/thermal printers, and peripheral drivers.",
      },
      {
        t: "Networking",
        i: "🌐",
        s: "TCP/IP · LAN/WAN",
        tags: ["TCP/IP", "DNS / DHCP", "Routing"],
        d: "Tracing connectivity drops from physical cabling and NIC settings to DHCP leases and DNS.",
      },
      {
        t: "Windows & Microsoft 365",
        i: "🪟",
        s: "Workplace administration",
        tags: ["Windows 10/11", "M365", "Outlook"],
        d: "Setting up user profiles, Outlook/M365 workflows, permissions, and everyday endpoint support.",
      },
      {
        t: "Remote User Support",
        i: "🧑‍💻",
        s: "Plain-language fixes",
        tags: ["Remote Desktop", "Ticketing", "Triage"],
        d: "Guiding non-technical staff calmly over remote desktop and documenting repeatable solutions.",
      },
      {
        t: "Web & Scripting",
        i: "⌨️",
        s: "TS · JS · Python · SQL",
        tags: ["Next.js", "TypeScript", "Python", "Git"],
        d: "Building full-stack tools, automating workflows, and debugging API/database integrations.",
      },
      {
        t: "Security & Reporting",
        i: "🔐",
        s: "Assurance & Excel",
        tags: ["Network Security", "Excel", "Audits"],
        d: "Cybersecurity fundamentals backed by Coursera certification, plus VLOOKUP/Pivot audit reporting.",
      },
    ],
  },
  logistics: {
    kicker: "Operations",
    title: "Logistics & Warehouse Operations",
    items: [
      {
        t: "Inventory Control",
        i: "📦",
        s: "Audits & reconciliation",
        tags: ["Stock Audits", "Reconciliation", "Excel"],
        d: "Daily stock counts, discrepancy reconciliation, and clean digital inventory records.",
      },
      {
        t: "Inbound & Outbound",
        i: "🚚",
        s: "Dispatch & receiving",
        tags: ["Receiving", "Manifests", "Accuracy"],
        d: "High-accuracy branch receiving, sorting, and outbound parcel dispatch under tight cutoffs.",
      },
      {
        t: "Last-Mile & Vendors",
        i: "🛵",
        s: "Schedules & exceptions",
        tags: ["Courier Routes", "WMS", "SLA Recovery"],
        d: "Coordinating driver schedules, tracking exceptions, and keeping branch WMS/label systems online.",
      },
    ],
  },
  certs: {
    kicker: "Credentials",
    title: "Certifications & Workshops",
    items: [
      {
        t: "Cyber Security & Its Ten Domains",
        i: "🛡️",
        s: "Coursera",
        tags: ["Security"],
        d: "Core network defense, risk management, and information assurance principles.",
      },
      {
        t: "Python Fundamentals",
        i: "🐍",
        s: "Great Learning Academy",
        tags: ["Python"],
        d: "Programming foundations, data structures, and automation scripting.",
      },
      {
        t: "Introduction to Deep Learning",
        i: "🤖",
        s: "Infosys Springboard",
        tags: ["AI / ML"],
        d: "Neural network fundamentals and practical model evaluation.",
      },
      {
        t: "AI & ML Workshop",
        i: "🔬",
        s: "IISc Bangalore",
        tags: ["Workshop"],
        d: "Hands-on machine learning workshop at the Indian Institute of Science.",
      },
      {
        t: "Prompt Engineering",
        i: "✨",
        s: "One Million Prompters · Dubai",
        tags: ["Generative AI"],
        d: "Structured prompting and AI workflow design under the Dubai Future Foundation initiative.",
      },
      {
        t: "Web Development Workshop",
        i: "🌍",
        s: "Srishti Campus",
        tags: ["Web Dev"],
        d: "Frontend architecture and responsive web application fundamentals.",
      },
    ],
  },
};

const ORDER = {
  tech: ["projects", "experience", "skills", "certs", "logistics"],
  log: ["logistics", "experience", "projects", "skills", "certs"],
  all: ["projects", "experience", "skills", "logistics", "certs"],
};

const HERO_COPY = {
  tech: {
    role: "IT Support, Networking & Full-Stack Builder",
    desc: "B.Tech CSE & Hardware Diploma graduate with hands-on branch IT operations at DTDC Express. I trace issues from physical cabling and DHCP to production TypeScript apps — available immediately in the UAE.",
  },
  log: {
    role: "Logistics Operations & Branch IT Specialist",
    desc: "One year running high-accuracy inbound/outbound dispatch, parcel tracking, stock reconciliation, and Excel audit reporting at DTDC Express — backed by strong WMS & IT troubleshooting skills.",
  },
  all: {
    role: "IT Support · Networking · Logistics · Full-Stack",
    desc: "Based in Sharjah, UAE and ready immediately. Explore my live production web apps, branch IT & logistics experience, and technical certifications below.",
  },
};

const KEY = { tech: "it", log: "logistics", all: "all" };
const REV = { it: "tech", logistics: "log", all: "all" };
const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const mainEl = document.getElementById("main-content");
const dlg = document.getElementById("dlg");
const mobileBackdrop = document.getElementById("mobile-drawer-backdrop");
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileDrawerClose = document.getElementById("mobile-drawer-close");
let cur = "tech";
let termRunId = 0;

function renderSectionHeader(kicker, title, count) {
  return `
    <div class="section-heading-block">
      <div class="section-head-row">
        <div>
          <div class="section-kicker">${kicker}</div>
          <h2>${title}</h2>
        </div>
        <span class="section-count">${String(count).padStart(2, "0")} items</span>
      </div>
      <svg class="tapered-underline" width="280" height="2" viewBox="0 0 280 2" fill="none" aria-hidden="true">
        <line x1="0" y1="1" x2="232" y2="1" stroke="white" stroke-width="2" stroke-linecap="round"/>
        <line x1="238" y1="1" x2="259" y2="1" stroke="white" stroke-width="2" stroke-linecap="round"/>
        <line x1="264" y1="1" x2="273" y2="1" stroke="white" stroke-width="2" stroke-linecap="round"/>
        <line x1="277" y1="1" x2="280" y2="1" stroke="white" stroke-width="2" stroke-linecap="round"/>
      </svg>
    </div>`;
}

function openProjectArch(item) {
  const nodes = item.arch || [];
  let activeTab = "arch";
  let activeStep = 0;

  const linksHtml = item.links.length
    ? `<div class="links" style="margin-top:16px">${item.links
        .map((l) => `<a href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a>`)
        .join("")}</div>`
    : "";

  showModal(
    `${item.i} ${item.t}`,
    `<div class="prof-tabs" role="tablist" aria-label="Project details">
      <button class="prof-tab" type="button" role="tab" data-pjtab="arch" aria-selected="true">Architecture Flow</button>
      <button class="prof-tab" type="button" role="tab" data-pjtab="overview" aria-selected="false">Overview &amp; Stack</button>
    </div>
    <div class="arch-wrap" data-pjpanel="arch">
      <div class="arch-flow" role="group" aria-label="Interactive system flow">
        ${nodes
          .map(
            (n, idx) => `
          <button class="arch-node" type="button" data-arch-idx="${idx}" aria-pressed="${idx === 0}">
            <div class="arch-node-top">
              <span class="arch-step">Step ${idx + 1}</span>
              <span class="arch-layer">${n.layer}</span>
            </div>
            <div class="arch-node-title">${n.title}</div>
            <div class="arch-node-sub">${n.summary}</div>
          </button>`
          )
          .join("")}
      </div>
      <div class="arch-detail" data-arch-detail></div>
    </div>
    <div data-pjpanel="overview" hidden>
      <p style="color:var(--acc);font-weight:500">${item.s}</p>
      <ul class="project-points" style="margin:0 0 14px;padding-left:18px;display:grid;gap:8px">
        ${item.d.map((line) => `<li>${line}</li>`).join("")}
      </ul>
      <h4>Tech Stack</h4>
      <ul class="chips">${item.tags.map((tag) => `<li>${tag}</li>`).join("")}</ul>
      ${linksHtml}
    </div>`,
    false
  );

  const dbEl = document.getElementById("db");
  const detailEl = dbEl.querySelector("[data-arch-detail]");

  const renderStep = () => {
    const node = nodes[activeStep];
    if (!node || !detailEl) return;
    dbEl.querySelectorAll("[data-arch-idx]").forEach((btn) => {
      btn.setAttribute("aria-pressed", Number(btn.dataset.archIdx) === activeStep ? "true" : "false");
    });
    detailEl.innerHTML = `
      <div class="arch-detail-head">
        <h4 class="arch-detail-title">${activeStep + 1}. ${node.title} (${node.layer})</h4>
        <button class="arch-next-btn" type="button" data-arch-next>Step Next →</button>
      </div>
      <p>${node.detail}</p>
      <div class="arch-note">${node.note}</div>`;
    const nextBtn = detailEl.querySelector("[data-arch-next]");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        activeStep = (activeStep + 1) % nodes.length;
        renderStep();
      });
    }
  };
  renderStep();

  dbEl.querySelectorAll("[data-arch-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeStep = Number(btn.dataset.archIdx);
      renderStep();
    });
  });

  dbEl.querySelectorAll("[data-pjtab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeTab = tab.dataset.pjtab;
      dbEl.querySelectorAll("[data-pjtab]").forEach((t) =>
        t.setAttribute("aria-selected", t.dataset.pjtab === activeTab ? "true" : "false")
      );
      dbEl.querySelectorAll("[data-pjpanel]").forEach((p) => {
        p.hidden = p.dataset.pjpanel !== activeTab;
      });
    });
  });
}

function renderProjectsSection(sec) {
  const block = DATA.projects;
  const wrap = document.createElement("section");
  wrap.className = "section";
  wrap.id = "r-projects";
  wrap.innerHTML = `
    <div class="container">
      ${renderSectionHeader(block.kicker, block.title, block.items.length)}
      <div class="projects-grid"></div>
    </div>`;
  const grid = wrap.querySelector(".projects-grid");
  block.items.forEach((it) => {
    const card = document.createElement("article");
    card.className = "project-card";
    const badgeHtml = it.live
      ? `<span class="project-badge"><span class="project-live-dot"></span>Live App</span>`
      : `<span class="project-badge">Engineering Project</span>`;
    const linksHtml = it.links
      .map(
        (l) =>
          `<a class="btn-glass btn-glass-sm" href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a>`
      )
      .join("");
    card.innerHTML = `
      <div class="project-banner" data-open-arch style="background:${it.banner}" title="Inspect interactive architecture flow">
        <div class="project-banner-top">
          ${badgeHtml}
          <span style="font-size:28px;line-height:1">${it.i}</span>
        </div>
        <div class="project-title-row">
          <h3>${it.t}</h3>
          <span>${it.s.split("·")[0].trim()}</span>
        </div>
      </div>
      <div class="project-body">
        <ul class="project-points">${it.d.map((line) => `<li>${line}</li>`).join("")}</ul>
        <ul class="tags">${it.tags.map((tag) => `<li>${tag}</li>`).join("")}</ul>
        <div class="project-actions">
          ${linksHtml}
          <button class="btn-glass btn-glass-sm" type="button" data-open-arch>Architecture ⚡</button>
        </div>
      </div>`;
    card.querySelectorAll("[data-open-arch]").forEach((trigger) => {
      trigger.addEventListener("click", () => openProjectArch(it));
    });
    grid.appendChild(card);
  });
  sec.appendChild(wrap);
}

function renderExperienceSection(sec) {
  const block = DATA.experience;
  const wrap = document.createElement("section");
  wrap.className = "section";
  wrap.id = "r-experience";
  wrap.innerHTML = `
    <div class="container">
      ${renderSectionHeader(block.kicker, block.title, block.items.length)}
      <div class="exp-grid"></div>
    </div>`;
  const grid = wrap.querySelector(".exp-grid");
  block.items.forEach((it) => {
    const panel = document.createElement("article");
    panel.className = "panel";
    panel.innerHTML = `
      <div class="panel-head">
        <div>
          <h3>${it.t}</h3>
          <p class="panel-sub">${it.s}</p>
        </div>
        <span class="panel-icon">${it.i}</span>
      </div>
      <ul class="bullets">${it.d.map((line) => `<li>${line}</li>`).join("")}</ul>
      <ul class="tags">${it.tags.map((tag) => `<li>${tag}</li>`).join("")}</ul>`;
    grid.appendChild(panel);
  });
  sec.appendChild(wrap);
}

function renderBentoSection(sec, key) {
  const block = DATA[key];
  const wrap = document.createElement("section");
  wrap.className = "section";
  wrap.id = "r-" + key;
  wrap.innerHTML = `
    <div class="container">
      ${renderSectionHeader(block.kicker, block.title, block.items.length)}
      <div class="bento-grid"></div>
    </div>`;
  const grid = wrap.querySelector(".bento-grid");
  block.items.forEach((it) => {
    const card = document.createElement("article");
    card.className = "bento-card";
    card.innerHTML = `
      <div class="bento-top">
        <div class="bento-ic">${it.i}</div>
        <div>
          <h3>${it.t}</h3>
          <div class="bento-sub">${it.s}</div>
        </div>
      </div>
      <p>${it.d}</p>
      <ul class="tags">${it.tags.map((tag) => `<li>${tag}</li>`).join("")}</ul>`;
    grid.appendChild(card);
  });
  sec.appendChild(wrap);
}

function build(persona, opts = {}) {
  cur = HERO_COPY[persona] ? persona : "tech";
  document.body.dataset.p = cur;
  document.getElementById("hero-role").textContent = HERO_COPY[cur].role;
  document.getElementById("greet").textContent = HERO_COPY[cur].desc;
  document.querySelectorAll("#seg button, #seg-mobile button").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.p === cur));
  });

  mainEl.innerHTML = "";
  ORDER[cur].forEach((key) => {
    if (key === "projects") renderProjectsSection(mainEl);
    else if (key === "experience") renderExperienceSection(mainEl);
    else renderBentoSection(mainEl, key);
  });

  if (typeof setupScrollReveal === "function") setupScrollReveal();
  if (typeof runTerm === "function" && !opts.keepTerm) runTerm();
}

let scrollRevObs = null;
function setupScrollReveal() {
  if (scrollRevObs) {
    scrollRevObs.disconnect();
    scrollRevObs = null;
  }
  const targets = document.querySelectorAll(
    ".kpi-strip, .section-heading-block, .project-card, .panel, .bento-card, .footer-panel"
  );
  if (RM || !("IntersectionObserver" in window)) {
    targets.forEach((el) => {
      el.classList.remove("sr", "is-in");
      el.style.removeProperty("--sr-d");
    });
    return;
  }

  // Assign gentle per-grid stagger delays without breaking later snappy hover transforms
  document.querySelectorAll(".projects-grid, .exp-grid, .bento-grid").forEach((grid) => {
    [...grid.children].forEach((card, idx) => {
      card.style.setProperty("--sr-d", `${Math.min(idx, 4) * 70}ms`);
    });
  });

  const revealEl = (el) => {
    const delayMs = parseInt(el.style.getPropertyValue("--sr-d") || "0", 10) || 0;
    el.classList.add("is-in");
    setTimeout(() => {
      if (el.isConnected) {
        el.classList.remove("sr", "is-in");
        el.style.removeProperty("--sr-d");
      }
    }, 650 + delayMs);
  };

  scrollRevObs = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target;
        scrollRevObs.unobserve(el);
        revealEl(el);
      }
    },
    { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
  );

  const vh = window.innerHeight || 900;
  targets.forEach((el) => {
    if (el.dataset.srDone === "1") return;
    const rect = el.getBoundingClientRect();
    el.style.transition = "none";
    el.classList.add("sr");
    void el.offsetHeight;
    el.style.transition = "";
    el.dataset.srDone = "1";
    // If already above or well inside initial viewport, animate smoothly right away
    if (rect.top < vh * 0.92) {
      requestAnimationFrame(() => requestAnimationFrame(() => revealEl(el)));
    } else {
      scrollRevObs.observe(el);
    }
  });
}

document.querySelectorAll("#seg button, #seg-mobile button").forEach((btn) => {
  btn.addEventListener("click", () => {
    const next = btn.dataset.p;
    build(next);
    history.replaceState(null, "", "#" + KEY[next]);
  });
});

window.addEventListener("hashchange", () => {
  const mapped = REV[location.hash.slice(1)];
  if (mapped && mapped !== cur) build(mapped);
});

window.openMobileMenu = function openMobileMenu() {
  if (!mobileBackdrop || !mobileMenuBtn) return;
  mobileBackdrop.hidden = false;
  mobileMenuBtn.setAttribute("aria-expanded", "true");
};

window.closeMobileMenu = function closeMobileMenu() {
  if (!mobileBackdrop || !mobileMenuBtn) return;
  mobileBackdrop.hidden = true;
  mobileMenuBtn.setAttribute("aria-expanded", "false");
};

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener("click", window.openMobileMenu);
}
if (mobileDrawerClose) {
  mobileDrawerClose.addEventListener("click", window.closeMobileMenu);
}
if (mobileBackdrop) {
  mobileBackdrop.addEventListener("click", (e) => {
    if (e.target === mobileBackdrop) window.closeMobileMenu();
  });
  mobileBackdrop.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", window.closeMobileMenu);
  });
}

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && mobileBackdrop && !mobileBackdrop.hidden) {
    window.closeMobileMenu();
  }
});

function showModal(title, html, withAvatar = false) {
  document.getElementById("dt").textContent = title;
  const av = document.getElementById("dh-av");
  if (withAvatar && window.ARJUN_CART) {
    av.src = window.ARJUN_CART;
    av.hidden = false;
  } else {
    av.hidden = true;
  }
  document.getElementById("db").innerHTML = html;
  if (!dlg.open) dlg.showModal();
}

/* ---------- SPEC-EXACT OFFLINE QR CODE SVG GENERATOR (ISO 18004 V3-M / V4-L) ---------- */
function buildQrSvg(text) {
  const bytes = new TextEncoder().encode(text);
  // Pick Version 3-M (cap 42B, 29x29) or Version 4-L (cap 78B, 33x33)
  const spec =
    bytes.length <= 42
      ? { ver: 3, size: 29, totalCw: 70, dataCw: 44, ecCw: 26, ecBits: 0b00, align: [6, 22] }
      : { ver: 4, size: 33, totalCw: 100, dataCw: 80, ecCw: 20, ecBits: 0b01, align: [6, 26] };

  // Data bit stream (Byte mode 0100 + 8-bit length + UTF-8 bytes + terminator + pad bytes)
  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
  };
  pushBits(0b0100, 4);
  pushBits(bytes.length, 8);
  for (const b of bytes) pushBits(b, 8);
  const maxBits = spec.dataCw * 8;
  pushBits(0, Math.min(4, maxBits - bits.length));
  while (bits.length % 8 !== 0) bits.push(0);
  const pads = [0xec, 0x11];
  for (let p = 0; bits.length < maxBits; p++) pushBits(pads[p & 1], 8);

  const data = [];
  for (let i = 0; i < bits.length; i += 8) {
    let cw = 0;
    for (let b = 0; b < 8; b++) cw = (cw << 1) | bits[i + b];
    data.push(cw);
  }

  // GF(256) arithmetic (primitive 0x11d) + Reed-Solomon EC codewords
  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  for (let i = 0, x = 1; i < 255; i++) {
    EXP[i] = x;
    EXP[i + 255] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  const gfMul = (a, b) => (a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]]);
  let gen = [1];
  for (let i = 0; i < spec.ecCw; i++) {
    const next = new Array(gen.length + 1).fill(0);
    const root = EXP[i];
    for (let j = 0; j < gen.length; j++) {
      next[j] ^= gen[j];
      next[j + 1] ^= gfMul(gen[j], root);
    }
    gen = next;
  }
  const rem = new Array(spec.ecCw).fill(0);
  for (const cw of data) {
    const factor = cw ^ rem[0];
    rem.shift();
    rem.push(0);
    if (factor !== 0) {
      for (let i = 0; i < spec.ecCw; i++) rem[i] ^= gfMul(gen[i + 1], factor);
    }
  }
  const codewords = data.concat(rem);

  const N = spec.size;
  const grid = Array.from({ length: N }, () => new Int8Array(N).fill(-1));
  const isFn = Array.from({ length: N }, () => new Uint8Array(N));

  const setFn = (r, c, v) => {
    if (r >= 0 && r < N && c >= 0 && c < N) {
      grid[r][c] = v ? 1 : 0;
      isFn[r][c] = 1;
    }
  };

  // Finder + separators
  const drawFinder = (r0, c0) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const inBox = r >= 0 && r <= 6 && c >= 0 && c <= 6;
        const border = r === 0 || r === 6 || c === 0 || c === 6;
        const center = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        setFn(r0 + r, c0 + c, inBox && (border || center));
      }
    }
  };
  drawFinder(0, 0);
  drawFinder(0, N - 7);
  drawFinder(N - 7, 0);

  // Alignment pattern (center at [N-7, N-7] = (22,22) or (26,26))
  const ac = spec.align[1];
  for (let dr = -2; dr <= 2; dr++) {
    for (let dc = -2; dc <= 2; dc++) {
      const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
      setFn(ac + dr, ac + dc, dark);
    }
  }

  // Timing strips + dark module
  for (let i = 8; i < N - 8; i++) {
    setFn(6, i, (i & 1) === 0);
    setFn(i, 6, (i & 1) === 0);
  }
  setFn(N - 8, 8, 1);

  // Reserve format info cells cleanly before data placement
  for (let i = 0; i < 9; i++) {
    if (i !== 6) {
      isFn[8][i] = 1;
      isFn[i][8] = 1;
    }
  }
  for (let i = 0; i < 8; i++) isFn[8][N - 8 + i] = 1;
  for (let i = 0; i < 7; i++) isFn[N - 7 + i][8] = 1;

  // Zigzag upward/downward bit placement
  const allBits = [];
  for (const cw of codewords) {
    for (let b = 7; b >= 0; b--) allBits.push((cw >> b) & 1);
  }
  let bitIdx = 0;
  let dir = -1;
  for (let col = N - 1; col > 0; col -= 2) {
    if (col === 6) col--;
    for (let step = 0; step < N; step++) {
      const r = dir === -1 ? N - 1 - step : step;
      for (const c of [col, col - 1]) {
        if (!isFn[r][c]) {
          grid[r][c] = bitIdx < allBits.length ? allBits[bitIdx++] : 0;
        }
      }
    }
    dir *= -1;
  }

  const maskFns = [
    (r, c) => (r + c) % 2 === 0,
    (r) => r % 2 === 0,
    (_, c) => c % 3 === 0,
    (r, c) => (r + c) % 3 === 0,
    (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
    (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
    (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
    (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
  ];

  const writeFormat = (mGrid, maskId) => {
    const data5 = (spec.ecBits << 3) | maskId;
    let rem15 = data5 << 10;
    const g15 = 0x537;
    for (let i = 14; i >= 10; i--) {
      if ((rem15 >> i) & 1) rem15 ^= g15 << (i - 10);
    }
    const fmt = ((data5 << 10) | rem15) ^ 0x5412;
    const coords1 = [
      [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
      [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8],
    ];
    for (let i = 0; i < 15; i++) {
      const bit = (fmt >> (14 - i)) & 1;
      const [r1, c1] = coords1[i];
      mGrid[r1][c1] = bit;
      if (i < 7) mGrid[N - 1 - i][8] = bit;
      else mGrid[8][N - 15 + i] = bit;
    }
  };

  let bestMask = 0;
  let bestPenalty = Infinity;
  let bestGrid = null;

  for (let m = 0; m < 8; m++) {
    const mg = grid.map((row, r) =>
      row.map((val, c) => (isFn[r][c] ? val : val ^ (maskFns[m](r, c) ? 1 : 0)))
    );
    writeFormat(mg, m);

    // Penalty rule 1 (runs) + 3 (1:1:3:1:1 finder-like) + 4 (balance)
    let pen = 0;
    let darkCount = 0;
    for (let r = 0; r < N; r++) {
      let run = 1;
      for (let c = 0; c < N; c++) {
        if (mg[r][c]) darkCount++;
        if (c > 0 && mg[r][c] === mg[r][c - 1]) {
          if (++run === 5) pen += 3;
          else if (run > 5) pen += 1;
        } else run = 1;
      }
    }
    for (let c = 0; c < N; c++) {
      let run = 1;
      for (let r = 1; r < N; r++) {
        if (mg[r][c] === mg[r - 1][c]) {
          if (++run === 5) pen += 3;
          else if (run > 5) pen += 1;
        } else run = 1;
      }
    }
    for (let r = 0; r < N - 1; r++) {
      for (let c = 0; c < N - 1; c++) {
        const v = mg[r][c];
        if (v === mg[r][c + 1] && v === mg[r + 1][c] && v === mg[r + 1][c + 1]) pen += 3;
      }
    }
    const pct = (darkCount * 100) / (N * N);
    pen += Math.floor(Math.abs(pct - 50) / 5) * 10;

    if (pen < bestPenalty) {
      bestPenalty = pen;
      bestMask = m;
      bestGrid = mg;
    }
  }

  let rects = "";
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      if (bestGrid[r][c]) rects += `<rect x="${c}" y="${r}" width="1" height="1"/>`;
    }
  }
  const safeLabel = String(text).replace(/[&<>"']/g, "");
  return `<svg viewBox="-2 -2 ${N + 4} ${N + 4}" shape-rendering="crispEdges" role="img" aria-label="QR code for ${safeLabel}"><rect x="-2" y="-2" width="${N + 4}" height="${N + 4}" fill="#ffffff"/><g fill="#111115">${rects}</g></svg>`;
}

const VCARD_ROUTES = {
  all: { label: "Main", url: "https://arjsatheesh.github.io/", role: "IT Support & Logistics Operations" },
  tech: { label: "IT Support", url: "https://arjsatheesh.github.io/#it", role: "IT Support & Network Specialist" },
  log: { label: "Logistics", url: "https://arjsatheesh.github.io/#logistics", role: "Logistics & Warehouse Operations" },
};

function copyText(text, btn, baseLabel) {
  const finish = () => {
    if (!btn) return;
    btn.textContent = "Copied ✓";
    setTimeout(() => {
      if (btn.isConnected) btn.textContent = baseLabel;
    }, 1500);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(finish, () => finish());
  } else {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch {}
    ta.remove();
    finish();
  }
}

function downloadVcf() {
  const vcf = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Satheesh;Arjun;;;",
    "FN:Arjun Satheesh",
    "TITLE:IT Support & Logistics Operations Specialist",
    "EMAIL;TYPE=INTERNET:arjunkrishnagudy1@gmail.com",
    "ADR;TYPE=HOME:;;Sharjah;;;UAE",
    "URL:https://arjsatheesh.github.io/",
    "X-SOCIALPROFILE;TYPE=linkedin:https://www.linkedin.com/in/arjunn-satheesh",
    "X-SOCIALPROFILE;TYPE=github:https://github.com/Arjsatheesh",
    "NOTE:B.Tech CSE | Hardware Engg. Diploma | 1+ yr DTDC Operations | Available immediately in UAE",
    "END:VCARD",
  ].join("\r\n");
  const blob = new Blob([vcf], { type: "text/vcard;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "Arjun_Satheesh.vcf";
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 400);
}

window.openProfile = function openProfile(initialTab = "about") {
  let activeTab = initialTab === "card" ? "card" : "about";
  let routeKey = cur === "log" ? "log" : cur === "tech" ? "tech" : "all";

  showModal(
    "Arjun Satheesh",
    `<div class="prof-tabs" role="tablist" aria-label="Profile views">
      <button class="prof-tab" type="button" role="tab" data-ptab="about" aria-selected="${activeTab === "about"}">Overview</button>
      <button class="prof-tab" type="button" role="tab" data-ptab="card" aria-selected="${activeTab === "card"}">QR Business Card</button>
    </div>
    <div data-panel="about"${activeTab === "about" ? "" : " hidden"}>
      <dl class="kv">
        <dt>Based in</dt><dd>Sharjah, UAE</dd>
        <dt>Nationality</dt><dd>Indian</dd>
        <dt>Languages</dt><dd>Malayalam (native), English (fluent), Hindi &amp; Tamil (intermediate)</dd>
        <dt>Education</dt><dd>B.Tech CSE · Diploma in Computer Hardware Engineering</dd>
        <dt>Target Roles</dt><dd>IT Support, Network Technician, Logistics &amp; Operations (UAE)</dd>
        <dt>Availability</dt><dd>Immediate</dd>
      </dl>
      <h4>Outside Work</h4>
      <ul class="chips"><li>🎬 Cinema (Letterboxd)</li><li>🏋️ Gym</li><li>🛠️ Building web apps</li></ul>
      <h4>Connect</h4>
      <div class="links">
        <a href="https://www.linkedin.com/in/arjunn-satheesh" target="_blank" rel="noopener">LinkedIn</a>
        <a href="https://github.com/Arjsatheesh" target="_blank" rel="noopener">GitHub</a>
        <a href="https://www.instagram.com/6junn_" target="_blank" rel="noopener">Instagram</a>
        <a href="https://boxd.it/68aYL" target="_blank" rel="noopener">Letterboxd</a>
        <a href="mailto:arjunkrishnagudy1@gmail.com">Email</a>
        <button type="button" onclick="openVerify()">WhatsApp</button>
      </div>
    </div>
    <div class="vcard" data-panel="card"${activeTab === "card" ? "" : " hidden"}>
      <div class="vcard-hero">
        <div class="vcard-qr-box" data-qr-box></div>
        <div class="vcard-meta">
          <span class="vcard-role-kicker">UAE Interview Digital Card</span>
          <h4 class="vcard-name">Arjun Satheesh</h4>
          <p class="vcard-sub" data-vc-role></p>
          <div class="vcard-url-chip" data-vc-url></div>
          <div class="vcard-routes" role="group" aria-label="Target QR route">
            ${Object.entries(VCARD_ROUTES)
              .map(
                ([k, v]) =>
                  `<button class="vcard-route-btn" type="button" data-route="${k}" aria-pressed="${k === routeKey}">${v.label}</button>`
              )
              .join("")}
          </div>
        </div>
      </div>
      <div class="vcard-actions">
        <button class="vcard-btn is-primary" type="button" data-vc-action="vcf">Save Contact (.vcf)</button>
        <button class="vcard-btn" type="button" data-vc-action="link">Copy Portfolio Link</button>
        <button class="vcard-btn" type="button" data-vc-action="email">Copy Email</button>
        <button class="vcard-btn" type="button" data-vc-action="linkedin">Copy LinkedIn</button>
      </div>
    </div>`,
    true
  );

  const dbEl = document.getElementById("db");
  const renderCard = () => {
    const info = VCARD_ROUTES[routeKey] || VCARD_ROUTES.all;
    const qrBox = dbEl.querySelector("[data-qr-box]");
    const urlEl = dbEl.querySelector("[data-vc-url]");
    const roleEl = dbEl.querySelector("[data-vc-role]");
    if (qrBox) qrBox.innerHTML = buildQrSvg(info.url);
    if (urlEl) urlEl.textContent = info.url;
    if (roleEl) roleEl.textContent = `${info.role} · Sharjah, UAE`;
    dbEl.querySelectorAll("[data-route]").forEach((b) => {
      b.setAttribute("aria-pressed", b.dataset.route === routeKey ? "true" : "false");
    });
  };
  renderCard();

  dbEl.querySelectorAll("[data-ptab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeTab = tab.dataset.ptab;
      dbEl.querySelectorAll("[data-ptab]").forEach((t) =>
        t.setAttribute("aria-selected", t.dataset.ptab === activeTab ? "true" : "false")
      );
      dbEl.querySelectorAll("[data-panel]").forEach((p) => {
        p.hidden = p.dataset.panel !== activeTab;
      });
    });
  });

  dbEl.querySelectorAll("[data-route]").forEach((btn) => {
    btn.addEventListener("click", () => {
      routeKey = btn.dataset.route;
      renderCard();
    });
  });

  dbEl.querySelectorAll("[data-vc-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const act = btn.dataset.vcAction;
      if (act === "vcf") downloadVcf();
      else if (act === "link") copyText((VCARD_ROUTES[routeKey] || VCARD_ROUTES.all).url, btn, "Copy Portfolio Link");
      else if (act === "email") copyText("arjunkrishnagudy1@gmail.com", btn, "Copy Email");
      else if (act === "linkedin") copyText("https://www.linkedin.com/in/arjunn-satheesh", btn, "Copy LinkedIn");
    });
  });
};

window.openCV = function openCV() {
  const all = [
    ["IT Support CV", "Arjun_Satheesh_It.pdf"],
    ["Logistics CV", "Arjun_Satheesh_Log.pdf"],
    ["Administrative CV", "Arjun_Satheesh_CV_.pdf"],
  ];
  const list =
    cur === "log"
      ? all.filter((x) => x[0] === "Logistics CV" || x[0] === "Administrative CV")
      : all;
  showModal(
    "Download CV",
    `<p>Choose the CV tailored to your open role:</p>
    <div class="links">${list
      .map((x) => `<a href="${x[1]}" download>${x[0]} ⬇</a>`)
      .join("")}</div>`,
    false
  );
};

const WA_B64 = "OTE5OTQ2OTU3MjI0";
window.openVerify = function openVerify() {
  window.open("https://wa.me/" + atob(WA_B64), "_blank", "noopener");
};

document.getElementById("myprof").addEventListener("click", () => window.openProfile("card"));
document.getElementById("more-btn").addEventListener("click", () => window.openProfile("about"));
dlg.addEventListener("click", (e) => {
  if (e.target === dlg) dlg.close();
});

// Hydrate photo and cartoon avatar
if (window.ARJUN_PHOTO) {
  document.querySelectorAll("img[data-me]").forEach((img) => {
    img.src = window.ARJUN_PHOTO;
  });
}
if (window.ARJUN_CART) {
  document.querySelectorAll("img[data-cart]").forEach((img) => {
    img.src = window.ARJUN_CART;
  });
}

// Animated stat counters (updates both foreground and glow layers)
document.querySelectorAll(".stats-grid .stat-number-stack").forEach((stack) => {
  const mainNum = stack.querySelector(".stat-main");
  const glowNum = stack.querySelector(".stat-glow");
  if (!mainNum) return;
  const n = +mainNum.dataset.n;
  const suffix = mainNum.dataset.s || "";
  const io = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    io.disconnect();
    if (RM) {
      mainNum.textContent = n + suffix;
      if (glowNum) glowNum.textContent = n + suffix;
      return;
    }
    let start;
    const step = (ts) => {
      start = start || ts;
      const pct = Math.min((ts - start) / 1000, 1);
      const val = Math.round(n * pct) + suffix;
      mainNum.textContent = val;
      if (glowNum) glowNum.textContent = val;
      if (pct < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
  io.observe(stack);
});

// Live Operations Terminal (switches script per IT / Logistics / All theme)
const TERM_SCRIPTS = {
  tech: {
    title: "help-desk-triage.sh",
    lines: [
      ["$ open ticket #1042", "w"],
      ['"Workstation cannot reach internal WMS"', ""],
      ["$ ipconfig", ""],
      ["IPv4 Address . . . . : 169.254.12.8", "w"],
      ["Status: APIPA fallback — no DHCP lease", ""],
      ["$ ipconfig /release && ipconfig /renew", ""],
      ["IPv4 Address . . . . : 192.168.1.42", "ok"],
      ["$ ping 8.8.8.8  →  4/4 packets (14 ms)", "ok"],
      ["$ nslookup portal.dtdc.local  →  resolved", "ok"],
      ["✔ Ticket #1042 closed: Switch port & DHCP restored", "ok"],
    ],
  },
  log: {
    title: "dispatch-manifest-sync.sh",
    lines: [
      ["$ manifest --branch DTDC-OPS --shift AM", "w"],
      ['"Inbound & outbound bay sync initialized"', ""],
      ["$ audit-stock --reconcile", ""],
      ["Scanned units: 418 · Shortages: 0", "ok"],
      ["$ wms-label --check-printers", ""],
      ["Thermal Zebra & laser queues: ONLINE", "ok"],
      ["$ route-dispatch --hub SHJ-DXB --cutoff 18:00", "w"],
      ["SLA exceptions resolved: 3/3 rerouted", "ok"],
      ["$ export-excel --pivot daily-reconciliation.xlsx", ""],
      ["✔ Dispatch closed: 99.6% scan accuracy verified", "ok"],
    ],
  },
  all: {
    title: "ops-and-stack.sh",
    lines: [
      ["$ status --portfolio --region UAE", "w"],
      ["Role: IT Support · Logistics Ops · Full-Stack", ""],
      ["$ check-branch --network --wms", ""],
      ["LAN / DHCP / Label Printers: HEALTHY", "ok"],
      ["$ check-deployments --production", ""],
      ["roadguard-pro.vercel.app  →  HTTP 200", "ok"],
      ["trackdirect.vercel.app    →  HTTP 200", "ok"],
      ["arjsatheesh.github.io/techfix-assistant → HTTP 200", "ok"],
      ["arjsatheesh.github.io/reelmood  →  HTTP 200", "ok"],
      ["✔ Available immediately in Sharjah & Dubai, UAE", "ok"],
    ],
  },
};

const termShell = document.getElementById("term-shell");
const termBody = document.getElementById("term-body");
const termEl = document.getElementById("term");
const termTitleEl = document.getElementById("term-title");
const termForm = document.getElementById("term-form");
const termInput = document.getElementById("term-input");
const cmdHistory = [];
let cmdHistIdx = -1;
let userShellActive = false;

function appendTermLine(text, cls) {
  const span = document.createElement("span");
  if (cls) span.className = cls;
  span.textContent = text;
  termEl.appendChild(span);
  termEl.appendChild(document.createTextNode("\n"));
  if (termBody) termBody.scrollTop = termBody.scrollHeight;
}

function enterInteractiveShell() {
  if (userShellActive) return;
  userShellActive = true;
  ++termRunId; // Stop auto-typing demo immediately so user owns the shell
  if (termShell) termShell.classList.add("is-interactive");
}

function execTermCommand(raw) {
  const input = raw.trim();
  if (!input) return;
  enterInteractiveShell();
  cmdHistory.unshift(input);
  cmdHistIdx = -1;
  appendTermLine(`$ ${input}`, "cmd");

  const parts = input.split(/\s+/);
  const cmd = parts[0].toLowerCase();
  const arg = (parts[1] || "").toLowerCase();

  if (cmd === "help" || cmd === "?") {
    appendTermLine("Available commands:", "ok");
    appendTermLine("  whoami          Role, location & UAE availability");
    appendTermLine("  skills          IT support, networking & ops stack");
    appendTermLine("  projects [1-5]  List projects or open details modal");
    appendTermLine("  experience      DTDC Express & Teklearn highlights");
    appendTermLine("  mode it|log|all Switch theme & live background");
    appendTermLine("  stack / dispatch Run container crane & truck yard");
    appendTermLine("  ping [host]     Simulated LAN / branch telemetry");
    appendTermLine("  qr / card       Open QR Digital Business Card");
    appendTermLine("  win7 / os       Launch ArjunOS 7 Ultimate desktop");
    appendTermLine("  cv / contact    Open CV downloads or print contacts");
    appendTermLine("  clear           Clear terminal output");
    return;
  }

  if (cmd === "clear" || cmd === "cls") {
    termEl.textContent = "";
    return;
  }

  if (cmd === "whoami") {
    appendTermLine("Arjun Satheesh · Sharjah, UAE (Available immediately)", "ok");
    appendTermLine("B.Tech CSE · Hardware Engg. Diploma · 1+ yr DTDC Express");
    appendTermLine("IT Support, Networking (TCP/IP/DHCP/DNS) & Logistics Ops");
    return;
  }

  if (cmd === "skills") {
    appendTermLine("[IT]  Windows/Linux, Active Directory, M365, TCP/IP, Printers", "ok");
    appendTermLine("[OPS] Inbound/Outbound Dispatch, Stock Audits, WMS, Excel", "ok");
    appendTermLine("[DEV] JavaScript, Angular, Next.js, Node/Workers, Python", "w");
    return;
  }

  if (cmd === "experience" || cmd === "exp") {
    appendTermLine("1. DTDC Express (2025-2026) — Associate Ops & IT Support", "ok");
    appendTermLine("   Workstation/printer recovery, LAN uptime & dispatch SLAs.");
    appendTermLine("2. Teklearn — Frontend Developer Intern", "w");
    appendTermLine("   Responsive Angular UI components & client-side workflows.");
    return;
  }

  if (cmd === "projects" || cmd === "ls") {
    const items = DATA.projects.items;
    if (arg && /^[1-5]$/.test(arg)) {
      const target = items[Number(arg) - 1];
      if (target) {
        openProjectArch(target);
        appendTermLine(`Opened architecture flow: ${target.t}`, "ok");
        return;
      }
    }
    items.forEach((p, idx) => {
      appendTermLine(`  ${idx + 1}. ${p.t} — ${p.s}`);
    });
    appendTermLine("Tip: run projects 1 .. projects 6 to inspect flow.", "w");
    return;
  }

  if (cmd === "mode" || cmd === "it" || cmd === "log" || cmd === "logistics" || cmd === "all") {
    const rawTarget = cmd === "mode" ? arg : cmd;
    const map = { it: "tech", tech: "tech", log: "log", logistics: "log", all: "all" };
    const next = map[rawTarget];
    if (!next) {
      appendTermLine("Usage: mode it | mode log | mode all", "err");
      return;
    }
    build(next, { keepTerm: true });
    appendTermLine(`Switched portfolio mode -> ${next.toUpperCase()}`, "ok");
    return;
  }

  if (cmd === "stack" || cmd === "dispatch") {
    if (cur !== "log") build("log", { keepTerm: true });
    setTimeout(() => {
      const btnId = cmd === "stack" ? "lg-add-btn" : "lg-dispatch-btn";
      const btn = document.getElementById(btnId);
      if (btn) btn.click();
    }, 60);
    appendTermLine(
      cmd === "stack"
        ? "Crane dispatched: adding container to Red & White yard..."
        : "Truck dispatch initiated: shipping loaded flatbed...",
      "ok"
    );
    return;
  }

  if (cmd === "ping") {
    const host = arg || "dtdc-branch-gw";
    appendTermLine(`PING ${host} (10.24.8.1): 32 bytes data`);
    appendTermLine(`Reply from 10.24.8.1: bytes=32 time=2ms TTL=64`, "ok");
    appendTermLine(`Reply from 10.24.8.1: bytes=32 time=3ms TTL=64`, "ok");
    appendTermLine(`0% packet loss · Printer & WMS link nominal`, "ok");
    return;
  }

  if (cmd === "qr" || cmd === "card" || cmd === "profile") {
    window.openProfile("card");
    appendTermLine("Opened QR Digital Business Card modal.", "ok");
    return;
  }

  if (cmd === "win7" || cmd === "os" || cmd === "desktop") {
    window.open("https://arjsatheesh.github.io/arjun-os/", "_blank", "noopener");
    appendTermLine("Launching ArjunOS 7 Ultimate Desktop -> arjsatheesh.github.io/arjun-os/", "ok");
    return;
  }

  if (cmd === "cv" || cmd === "resume") {
    window.openCV();
    appendTermLine("Opened CV downloads.", "ok");
    return;
  }

  if (cmd === "contact" || cmd === "email") {
    appendTermLine("Email:    arjunkrishnagudy1@gmail.com", "ok");
    appendTermLine("LinkedIn: linkedin.com/in/arjunn-satheesh");
    appendTermLine("GitHub:   github.com/Arjsatheesh");
    appendTermLine("Tip: run `qr` to scan or save vCard (.vcf).", "w");
    return;
  }

  appendTermLine(`command not found: ${cmd}. Try 'help'.`, "err");
}

function runTerm() {
  userShellActive = false;
  if (termShell) termShell.classList.remove("is-interactive");
  const active = TERM_SCRIPTS[cur] || TERM_SCRIPTS.tech;
  if (termTitleEl) termTitleEl.textContent = active.title;
  const lines = active.lines;
  const id = ++termRunId;
  termEl.textContent = "";
  let i = 0;
  function nextLine() {
    if (id !== termRunId) return;
    if (i >= lines.length) {
      if (!RM) setTimeout(() => id === termRunId && runTerm(), 5200);
      return;
    }
    const [text, cls] = lines[i++];
    const span = document.createElement("span");
    if (cls) span.className = cls;
    termEl.appendChild(span);
    if (RM) {
      span.textContent = text;
      termEl.appendChild(document.createTextNode("\n"));
      nextLine();
      return;
    }
    let k = 0;
    function typeChar() {
      if (id !== termRunId) return;
      span.textContent = text.slice(0, ++k);
      if (k < text.length) {
        setTimeout(typeChar, text[0] === "$" ? 28 : 8);
      } else {
        termEl.appendChild(document.createTextNode("\n"));
        setTimeout(nextLine, 320);
      }
    }
    typeChar();
  }
  nextLine();
}

document.getElementById("term-replay").addEventListener("click", () => {
  if (termInput) termInput.value = "";
  runTerm();
});

if (termBody && termInput) {
  termBody.addEventListener("click", () => termInput.focus());
  termInput.addEventListener("focus", () => enterInteractiveShell());
  termInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length && cmdHistIdx < cmdHistory.length - 1) {
        termInput.value = cmdHistory[++cmdHistIdx];
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (cmdHistIdx > 0) termInput.value = cmdHistory[--cmdHistIdx];
      else {
        cmdHistIdx = -1;
        termInput.value = "";
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const cmds = ["help", "whoami", "skills", "projects", "experience", "mode ", "stack", "dispatch", "ping", "qr", "cv", "contact", "clear"];
      const hit = cmds.find((c) => c.startsWith(termInput.value.toLowerCase()));
      if (hit) termInput.value = hit;
    }
  });
}

if (termForm && termInput) {
  termForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = termInput.value;
    termInput.value = "";
    execTermCommand(val);
  });
}

build(REV[location.hash.slice(1)] || "tech");

/* ---------- GOOGLE ANTIGRAVITY AMBIENT PARTICLE & SPOTLIGHT HOVER ---------- */
(function initAntigravityHover() {
  if (RM || window.matchMedia("(pointer: coarse)").matches) return;

  const canvas = document.createElement("canvas");
  canvas.className = "ag-particle-canvas";
  canvas.setAttribute("aria-hidden", "true");

  const veil = document.createElement("div");
  veil.className = "ag-spotlight-veil";
  veil.setAttribute("aria-hidden", "true");

  document.body.prepend(veil);
  document.body.prepend(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const PALETTES = {
    tech: [
      [91, 108, 255],   // Antigravity electric indigo
      [138, 180, 248],  // Luminous sky blue
      [255, 166, 32],   // Warm amber gold
      [237, 109, 101],  // Soft coral
      [255, 255, 255],  // Starlight white
    ],
    log: [
      [239, 68, 68],    // Crimson red
      [255, 255, 255],  // Crisp white
      [248, 113, 113],  // Light red highlight
      [220, 38, 38],    // Deep crimson
      [254, 226, 226],  // Soft red-white
    ],
    all: [
      [244, 235, 151],  // Warm cream gold
      [255, 166, 32],   // Amber
      [16, 185, 129],   // Emerald
      [138, 180, 248],  // Sky
      [255, 255, 255],  // White
    ],
  };

  let W = window.innerWidth;
  let H = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let particles = [];

  function initParticles() {
    const count = Math.min(130, Math.max(70, Math.round((W * H) / 11500)));
    particles = Array.from({ length: count }, (_, i) => {
      return {
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        angle: Math.random() * Math.PI * 2,
        len: 2.8 + Math.random() * 4.4,
        baseAlpha: 0.16 + Math.random() * 0.34,
        ci: i % 5,
      };
    });
  }

  function resize() {
    W = window.innerWidth;
    H = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!particles.length) initParticles();
  }
  resize();
  window.addEventListener("resize", resize);

  const mouse = { x: -9999, y: -9999, active: false };
  let smoothX = W * 0.5;
  let smoothY = H * 0.45;

  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "touch") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      veil.classList.add("is-active");
      veil.style.setProperty("--ag-x", `${e.clientX}px`);
      veil.style.setProperty("--ag-y", `${e.clientY}px`);

      const card = e.target.closest(".project-card, .bento-card, .panel, .term");
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
    },
    { passive: true }
  );

  window.addEventListener("pointerleave", () => {
    mouse.active = false;
    veil.classList.remove("is-active");
  });

  function frame(now) {
    requestAnimationFrame(frame);
    ctx.clearRect(0, 0, W, H);

    if (mouse.active) {
      smoothX += (mouse.x - smoothX) * 0.18;
      smoothY += (mouse.y - smoothY) * 0.18;
    }

    const t = now * 0.0007;
    const haloRadius = 155;
    const influenceRadius = 260;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      // Ambient weightless drift
      p.vx += Math.cos(t + i * 0.37) * 0.004;
      p.vy += Math.sin(t + i * 0.53) * 0.004;

      let highlight = 0;
      if (mouse.active) {
        const dx = p.x - smoothX;
        const dy = p.y - smoothY;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < influenceRadius) {
          const factor = 1 - dist / influenceRadius;
          highlight = factor;
          // Tangential orbital swirl + gentle spring toward haloRadius (antigravity ring)
          const nx = dx / dist;
          const ny = dy / dist;
          const radialForce = (haloRadius - dist) * 0.0022 * factor;
          const swirlForce = 0.055 * factor;
          p.vx += nx * radialForce - ny * swirlForce;
          p.vy += ny * radialForce + nx * swirlForce;
        }
      }

      p.vx *= 0.96;
      p.vy *= 0.96;
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < -12) p.x = W + 12;
      else if (p.x > W + 12) p.x = -12;
      if (p.y < -12) p.y = H + 12;
      else if (p.y > H + 12) p.y = -12;

      const speed = Math.hypot(p.vx, p.vy);
      if (speed > 0.05) {
        p.angle = Math.atan2(p.vy, p.vx);
      }

      const palette = PALETTES[document.body.dataset.p] || PALETTES.tech;
      const [r, g, b] = palette[p.ci];
      const alpha = Math.min(0.92, p.baseAlpha + highlight * 0.56);
      const drawLen = p.len + highlight * 4.5;

      ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 1.4 + highlight * 0.9;
      ctx.lineCap = "round";

      const ca = Math.cos(p.angle);
      const sa = Math.sin(p.angle);
      ctx.beginPath();
      ctx.moveTo(p.x - ca * drawLen * 0.5, p.y - sa * drawLen * 0.5);
      ctx.lineTo(p.x + ca * drawLen * 0.5, p.y + sa * drawLen * 0.5);
      ctx.stroke();
    }
  }

  requestAnimationFrame(frame);
})();

/* ===========================================================
   Interactive Live Red & White Container Yard & Crane Physics
   =========================================================== */
(() => {
  const svg = document.getElementById("lg-svg");
  const scene = document.getElementById("lg-scene");
  const baysLayer = document.getElementById("lg-bays-layer");
  const boxesLayer = document.getElementById("lg-boxes-layer");
  const truckRig = document.getElementById("lg-truck-rig");
  const truckCargoLayer = document.getElementById("lg-truck-cargo-layer");
  const trolleyEl = document.getElementById("lg-trolley");
  const cableL = document.getElementById("lg-cable-l");
  const cableR = document.getElementById("lg-cable-r");
  const spreaderEl = document.getElementById("lg-spreader");
  const carriedLayer = document.getElementById("lg-carried-layer");
  const hudEl = document.getElementById("lg-hud");
  const hudStatus = document.getElementById("lg-hud-status");
  const addBtn = document.getElementById("lg-add-btn");
  const dispatchBtn = document.getElementById("lg-dispatch-btn");
  const autoBtn = document.getElementById("lg-auto-btn");
  const soundBtn = document.getElementById("lg-sound-btn");
  const resetBtn = document.getElementById("lg-reset-btn");
  const hudSlaEl = document.getElementById("lg-hud-sla");
  const manifestEl = document.getElementById("lg-manifest");
  const manifestCodeEl = document.getElementById("lg-manifest-code");
  const manifestPrioEl = document.getElementById("lg-manifest-prio");
  const manifestRouteEl = document.getElementById("lg-manifest-route");
  const manifestCargoEl = document.getElementById("lg-manifest-cargo");

  if (!svg || !scene || !baysLayer || !boxesLayer || !truckRig || !trolleyEl || !spreaderEl) {
    return;
  }

  const SVG_NS = "http://www.w3.org/2000/svg";
  const BOX_W = 104;
  const BOX_H = 48;
  const BOOM_Y = 206;
  const CODES = ["DXB", "SHJ", "AUH", "JEB", "OPS", "LOG", "UAE", "GCC"];
  const ROUTES = [
    ["Sharjah Hub", "Jebel Ali Port"],
    ["DXB Air Cargo", "Sharjah SAIF"],
    ["Jebel Ali T2", "Abu Dhabi KIZAD"],
    ["Al Quoz Depot", "Fujairah Port"],
    ["Mussafah Hub", "Dubai South"],
  ];
  const CARGOS = ["IT Hardware", "Express Parcels", "WMS Inventory", "Spare Parts", "Electronics"];

  const reduceMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const BAYS = [
    { id: 0, name: "QUAY", x: 506, floorY: 780, max: 4 },
    { id: 1, name: "STAGING", x: 640, floorY: 780, max: 5 },
    { id: 2, name: "STACK", x: 774, floorY: 780, max: 5 },
    { id: 3, name: "TRUCK", x: 928, floorY: 736, max: 4 },
  ];

  let nextSeq = 10;
  let stacks = [[], [], [], []];
  let dispatchedCount = 0;
  let slaScore = 99.4;
  let autoEnabled = !reduceMotion;
  let soundEnabled = false;
  let audioCtx = null;
  let kbBayIdx = 1;
  let truckOffsetX = 0;
  let truckOpacity = 1;

  const crane = { x: 640, hoist: 120, tx: 640, thoist: 120 };
  let job = null;
  let held = null;
  let targetBayIdx = -1;
  let hoveredBayIdx = -1;
  let hoveredBoxId = null;
  let truckRun = null;
  let idleTimer = 0;
  let lastTs = performance.now();

  function playYardTone(kind) {
    if (!soundEnabled || reduceMotion) return;
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return;
    try {
      if (!audioCtx) audioCtx = new AudioCtor();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      if (kind === "grab") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(190, now);
        osc.frequency.exponentialRampToValueAtTime(280, now + 0.045);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
        osc.start(now);
        osc.stop(now + 0.06);
      } else if (kind === "drop") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(135, now);
        osc.frequency.exponentialRampToValueAtTime(68, now + 0.07);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.085);
      } else if (kind === "dispatch") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(120, now);
        osc.frequency.exponentialRampToValueAtTime(84, now + 0.16);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.start(now);
        osc.stop(now + 0.19);
      }
    } catch {}
  }

  function showManifest(box, clientX, clientY) {
    if (!manifestEl || !box || document.body.dataset.p !== "log") {
      if (manifestEl) manifestEl.hidden = true;
      return;
    }
    if (manifestCodeEl) manifestCodeEl.textContent = box.label;
    if (manifestPrioEl) {
      manifestPrioEl.textContent = box.variant === "red" ? "EXPRESS" : "STANDARD";
      manifestPrioEl.classList.toggle("is-std", box.variant !== "red");
    }
    if (manifestRouteEl) manifestRouteEl.textContent = `${box.origin} → ${box.dest}`;
    if (manifestCargoEl) manifestCargoEl.textContent = `${box.cargo} · ${box.weight} · Twistlock OK`;
    manifestEl.hidden = false;
    const x = Math.min(window.innerWidth - 268, Math.max(12, clientX + 16));
    const y = Math.min(window.innerHeight - 110, Math.max(78, clientY - 82));
    manifestEl.style.left = `${x}px`;
    manifestEl.style.top = `${y}px`;
  }

  function hideManifest() {
    if (manifestEl) manifestEl.hidden = true;
  }

  function adjustSla(delta) {
    slaScore = Math.max(94.0, Math.min(100.0, Number((slaScore + delta).toFixed(1))));
  }

  function mkSvg(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    return el;
  }

  function makeBox(variant, codeNum) {
    const id = nextSeq++;
    const num = String(codeNum ?? id).padStart(2, "0");
    const prefix = CODES[id % CODES.length];
    const [origin, dest] = ROUTES[id % ROUTES.length];
    const cargo = CARGOS[id % CARGOS.length];
    const weight = (12.4 + ((id * 2.7) % 11)).toFixed(1) + "t";
    return {
      id,
      variant: variant || (id % 2 === 0 ? "red" : "white"),
      label: `${prefix}-${num}`,
      origin,
      dest,
      cargo,
      weight,
    };
  }

  function seedYard() {
    nextSeq = 1;
    dispatchedCount = 0;
    slaScore = 99.4;
    truckOffsetX = 0;
    truckOpacity = 1;
    truckRun = null;
    job = null;
    held = null;
    stacks = [
      [makeBox("red", 1), makeBox("white", 2)],
      [makeBox("white", 3), makeBox("red", 4)],
      [makeBox("red", 5), makeBox("white", 6)],
      [makeBox("red", 7)],
    ];
    crane.x = 640;
    crane.tx = 640;
    crane.hoist = 115;
    crane.thoist = 115;
    idleTimer = 1.6;
    renderAll();
  }

  function boxRectFor(bayIdx, stackIdx) {
    const bay = BAYS[bayIdx];
    const cx = bay.x + (bayIdx === 3 ? truckOffsetX : 0);
    const y = bay.floorY - (stackIdx + 1) * BOX_H;
    return { x: cx - BOX_W / 2, y, w: BOX_W, h: BOX_H, cx };
  }

  function buildContainerSvg(box, x, y, extraClass = "") {
    const isRed = box.variant === "red";
    const g = mkSvg("g", {
      class: `lg-box ${extraClass}`.trim(),
      transform: `translate(${x}, ${y})`,
      "data-box-id": box.id,
    });

    const stroke = isRed ? "#ffffff" : "#dc2626";
    const ribStroke = isRed ? "rgba(255, 255, 255, 0.42)" : "rgba(220, 38, 38, 0.34)";
    const badgeFill = isRed ? "rgba(255, 255, 255, 0.94)" : "#dc2626";
    const textFill = isRed ? "#991b1b" : "#ffffff";

    g.appendChild(
      mkSvg("rect", {
        x: 0,
        y: 0,
        width: BOX_W,
        height: BOX_H,
        rx: 3,
        fill: isRed ? "url(#lgBoxRed)" : "url(#lgBoxWhite)",
        stroke,
        "stroke-width": 1.6,
      })
    );

    for (let rx = 18; rx <= BOX_W - 18; rx += 17) {
      g.appendChild(
        mkSvg("line", {
          x1: rx,
          y1: 7,
          x2: rx,
          y2: BOX_H - 7,
          stroke: ribStroke,
          "stroke-width": 1.2,
        })
      );
    }

    g.appendChild(
      mkSvg("rect", {
        x: 6,
        y: 5,
        width: 52,
        height: 15,
        rx: 2,
        fill: badgeFill,
      })
    );

    const txt = mkSvg("text", {
      x: 32,
      y: 15.5,
      "text-anchor": "middle",
      "font-family": "JetBrains Mono, ui-monospace, monospace",
      "font-size": 9.5,
      "font-weight": 700,
      fill: textFill,
    });
    txt.textContent = box.label;
    g.appendChild(txt);

    return g;
  }

  function renderBays() {
    baysLayer.innerHTML = "";
    for (let i = 0; i < BAYS.length; i++) {
      const bay = BAYS[i];
      const isTarget = i === targetBayIdx || i === hoveredBayIdx;
      const g = mkSvg("g", {
        class: `lg-bay-zone${isTarget ? " is-target" : ""}`,
        "data-bay": i,
      });

      const padW = BOX_W + 16;
      g.appendChild(
        mkSvg("rect", {
          class: "lg-bay-pad",
          x: bay.x - padW / 2,
          y: bay.floorY - 8,
          width: padW,
          height: 8,
          rx: 2,
          fill: "rgba(239, 68, 68, 0.14)",
          stroke: "rgba(255, 255, 255, 0.36)",
          "stroke-width": 1,
        })
      );

      if (held || isTarget) {
        g.appendChild(
          mkSvg("rect", {
            x: bay.x - BOX_W / 2 - 4,
            y: bay.floorY - bay.max * BOX_H - 6,
            width: BOX_W + 8,
            height: bay.max * BOX_H + 6,
            rx: 4,
            fill: isTarget ? "rgba(239, 68, 68, 0.09)" : "none",
            stroke: isTarget ? "#ffffff" : "rgba(255, 255, 255, 0.24)",
            "stroke-dasharray": "5 5",
            "stroke-width": 1.2,
          })
        );
      }

      const lbl = mkSvg("text", {
        class: "lg-bay-label",
        x: bay.x,
        y: bay.floorY + 26,
        "text-anchor": "middle",
        "font-family": "JetBrains Mono, ui-monospace, monospace",
        "font-size": 10.5,
        "font-weight": 600,
        "letter-spacing": "0.1em",
        fill: "rgba(255, 255, 255, 0.62)",
      });
      lbl.textContent = `${bay.name} · ${stacks[i].length}/${bay.max}`;
      g.appendChild(lbl);

      baysLayer.appendChild(g);
    }
  }

  function renderBoxes() {
    boxesLayer.innerHTML = "";
    truckCargoLayer.innerHTML = "";
    carriedLayer.innerHTML = "";

    for (let b = 0; b < BAYS.length; b++) {
      const list = stacks[b];
      for (let s = 0; s < list.length; s++) {
        const box = list[s];
        const rect = boxRectFor(b, s);
        const cls = box.id === hoveredBoxId ? "is-hovered" : "";
        if (b === 3) {
          const relX = BAYS[3].x - BOX_W / 2;
          const relY = BAYS[3].floorY - (s + 1) * BOX_H;
          truckCargoLayer.appendChild(buildContainerSvg(box, relX, relY, cls));
        } else {
          boxesLayer.appendChild(buildContainerSvg(box, rect.x, rect.y, cls));
        }
      }
    }

    const activeBox = (held && held.box) || (job && job.carrying ? job.box : null);
    if (activeBox) {
      carriedLayer.appendChild(
        buildContainerSvg(activeBox, -BOX_W / 2, 10, held ? "is-held" : "")
      );
    }

    truckRig.setAttribute("transform", `translate(${truckOffsetX.toFixed(1)}, 0)`);
    truckRig.setAttribute("opacity", truckOpacity.toFixed(2));
  }

  function renderCrane() {
    trolleyEl.setAttribute("transform", `translate(${crane.x.toFixed(1)}, ${BOOM_Y})`);
    const h = Math.max(24, crane.hoist);
    cableL.setAttribute("y2", h.toFixed(1));
    cableR.setAttribute("y2", h.toFixed(1));
    spreaderEl.setAttribute("transform", `translate(0, ${h.toFixed(1)})`);
  }

  function updateHud() {
    if (!hudStatus) return;
    const total =
      stacks.reduce((sum, list) => sum + list.length, 0) +
      (held ? 1 : 0) +
      (job && job.carrying ? 1 : 0);
    if (held) {
      const targetName =
        targetBayIdx >= 0 ? `DROP -> ${BAYS[targetBayIdx].name}` : "DRAG TO ANY BAY";
      hudStatus.textContent = `CARRYING ${held.box.label} · ${targetName}`;
    } else if (truckRun) {
      hudStatus.textContent = `DISPATCHING TRUCK · ${dispatchedCount} SHIPPED`;
    } else {
      hudStatus.textContent = `YARD · ${total} BOXES · ${dispatchedCount} SHIPPED`;
    }
    if (autoBtn) {
      autoBtn.setAttribute("aria-pressed", autoEnabled ? "true" : "false");
    }
    if (soundBtn) {
      soundBtn.setAttribute("aria-pressed", soundEnabled ? "true" : "false");
      soundBtn.textContent = soundEnabled ? "Sound: On" : "Sound: Off";
    }
    if (hudSlaEl) {
      hudSlaEl.textContent = `SLA ${slaScore.toFixed(1)}%`;
    }
  }

  function renderAll() {
    renderBays();
    renderBoxes();
    renderCrane();
    updateHud();
  }

  function updateResponsiveViewBox() {
    const mobile = window.innerWidth <= 760;
    svg.setAttribute("viewBox", mobile ? "510 110 560 790" : "0 0 1440 900");
  }

  function clientToSvg(clientX, clientY) {
    const ctm = svg.getScreenCTM();
    if (!ctm) return { x: 640, y: 400 };
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const out = pt.matrixTransform(ctm.inverse());
    return { x: out.x, y: out.y };
  }

  function findBoxAtPoint(sx, sy) {
    for (let b = 0; b < BAYS.length; b++) {
      if (b === 3 && (truckRun || truckOffsetX !== 0)) continue;
      const list = stacks[b];
      for (let s = list.length - 1; s >= 0; s--) {
        const rect = boxRectFor(b, s);
        if (
          sx >= rect.x - 8 &&
          sx <= rect.x + rect.w + 8 &&
          sy >= rect.y - 6 &&
          sy <= rect.y + rect.h + 6
        ) {
          return { bayIdx: b, stackIdx: s, box: list[s] };
        }
      }
    }
    return null;
  }

  function findBayAtPoint(sx, sy) {
    if (sy < 240 || sy > 890) return -1;
    let best = -1;
    let bestDist = 76;
    for (let i = 0; i < BAYS.length; i++) {
      if (i === 3 && (truckRun || truckOffsetX !== 0)) continue;
      const d = Math.abs(sx - BAYS[i].x);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    }
    return best;
  }

  function setAuto(on) {
    autoEnabled = Boolean(on) && !reduceMotion;
    updateHud();
  }

  function startCraneMove(fromBay, toBay, stackIdx, chainDispatch = false) {
    if (job || held) return false;
    if (fromBay < 0 || toBay < 0 || fromBay === toBay) return false;
    if (!stacks[fromBay] || !stacks[fromBay].length) return false;
    if (stacks[toBay].length >= BAYS[toBay].max) return false;
    const idx = typeof stackIdx === "number" ? stackIdx : stacks[fromBay].length - 1;
    const targetPickY = BAYS[fromBay].floorY - (idx + 1) * BOX_H - BOOM_Y - 12;
    job = {
      phase: "seek_src",
      fromBay,
      toBay,
      stackIdx: idx,
      box: null,
      carrying: false,
      pickHoist: Math.max(60, targetPickY),
      chainDispatch,
    };
    return true;
  }

  function startDispatch() {
    if (truckRun) return;
    if (stacks[3].length === 0) {
      let bestBay = -1;
      for (let i = 0; i < 3; i++) {
        if (
          stacks[i].length > 0 &&
          (bestBay < 0 || stacks[i].length >= stacks[bestBay].length)
        ) {
          bestBay = i;
        }
      }
      if (bestBay >= 0 && !reduceMotion && !job) {
        startCraneMove(bestBay, 3, stacks[bestBay].length - 1, true);
        return;
      }
      if (bestBay >= 0) {
        stacks[3].push(stacks[bestBay].pop());
      } else {
        stacks[3].push(makeBox());
      }
    }
    dispatchedCount += stacks[3].length;
    adjustSla(0.2);
    playYardTone("dispatch");
    if (reduceMotion) {
      stacks[3] = [];
      renderAll();
      return;
    }
    truckRun = { phase: "out", elapsed: 0 };
    updateHud();
  }

  function addNewContainer() {
    if (held) return;
    const variant = nextSeq % 2 === 0 ? "white" : "red";
    const fresh = makeBox(variant);
    const order = window.innerWidth <= 760 ? [1, 2, 3, 0] : [1, 2, 0, 3];
    const dest = order.find((i) => stacks[i].length < BAYS[i].max);
    if (dest === undefined) {
      startDispatch();
      return;
    }
    if (reduceMotion || job) {
      stacks[dest].push(fresh);
      renderAll();
      return;
    }
    crane.x = BAYS[dest].x;
    crane.tx = BAYS[dest].x;
    crane.hoist = 46;
    crane.thoist = 46;
    job = {
      phase: "lower_dst",
      fromBay: -1,
      toBay: dest,
      box: fresh,
      carrying: true,
      chainDispatch: false,
    };
    renderAll();
  }

  function isInteractiveTarget(el) {
    if (!el || !el.closest) return false;
    return Boolean(
      el.closest(
        "a, button, input, select, summary, label, .term, .project-card, .panel, .bento-card, .hero-photo-ring, .segmented, nav, dialog, .lg-hud"
      )
    );
  }

  window.addEventListener("pointerdown", (e) => {
    if (document.body.dataset.p !== "log") return;
    if (e.button && e.button !== 0) return;
    if (isInteractiveTarget(e.target)) return;

    const pt = clientToSvg(e.clientX, e.clientY);
    const hit = findBoxAtPoint(pt.x, pt.y);

    if (hit) {
      e.preventDefault();
      setAuto(false);
      if (job) {
        if (job.carrying && job.box) {
          const backBay = job.fromBay >= 0 ? job.fromBay : job.toBay;
          if (stacks[backBay].length < BAYS[backBay].max) stacks[backBay].push(job.box);
        }
        job = null;
      }

      const [picked] = stacks[hit.bayIdx].splice(hit.stackIdx, 1);
      held = {
        box: picked,
        fromBay: hit.bayIdx,
        startX: pt.x,
        startY: pt.y,
        curX: pt.x,
        curY: pt.y,
        moved: false,
        pointerId: e.pointerId,
      };
      targetBayIdx = hit.bayIdx;
      crane.tx = Math.max(120, Math.min(1090, pt.x));
      crane.thoist = Math.max(46, Math.min(590, pt.y - BOOM_Y - 34));
      document.body.classList.add("lg-dragging-cursor");
      playYardTone("grab");
      showManifest(picked, e.clientX, e.clientY);
      renderAll();
      return;
    }

    const clickedBay = findBayAtPoint(pt.x, pt.y);
    if (clickedBay >= 0 && stacks[clickedBay].length < BAYS[clickedBay].max && !job && !truckRun) {
      setAuto(false);
      let src = -1;
      let minDist = Infinity;
      for (let i = 0; i < BAYS.length; i++) {
        if (i === clickedBay || stacks[i].length === 0) continue;
        if (i === 3 && truckOffsetX !== 0) continue;
        const d = Math.abs(BAYS[i].x - BAYS[clickedBay].x);
        if (d < minDist) {
          minDist = d;
          src = i;
        }
      }
      if (src >= 0) {
        if (reduceMotion) {
          stacks[clickedBay].push(stacks[src].pop());
          renderAll();
        } else {
          startCraneMove(src, clickedBay);
        }
      }
    }
  });

  window.addEventListener("pointermove", (e) => {
    if (document.body.dataset.p !== "log") {
      if (hoveredBoxId !== null || hoveredBayIdx !== -1) {
        hoveredBoxId = null;
        hoveredBayIdx = -1;
        document.body.classList.remove("lg-grab-cursor");
        hideManifest();
      }
      return;
    }

    const pt = clientToSvg(e.clientX, e.clientY);

    if (held) {
      held.curX = pt.x;
      held.curY = pt.y;
      if (!held.moved && Math.hypot(pt.x - held.startX, pt.y - held.startY) > 6) {
        held.moved = true;
      }
      crane.x = Math.max(120, Math.min(1090, pt.x));
      crane.tx = crane.x;
      crane.hoist = Math.max(46, Math.min(590, pt.y - BOOM_Y - 34));
      crane.thoist = crane.hoist;

      const candidate = findBayAtPoint(pt.x, pt.y);
      targetBayIdx =
        candidate >= 0 && stacks[candidate].length < BAYS[candidate].max ? candidate : -1;
      showManifest(held.box, e.clientX, e.clientY);
      renderAll();
      return;
    }

    if (isInteractiveTarget(e.target)) {
      if (hoveredBoxId !== null || hoveredBayIdx !== -1) {
        hoveredBoxId = null;
        hoveredBayIdx = -1;
        document.body.classList.remove("lg-grab-cursor");
        hideManifest();
        renderBays();
        renderBoxes();
      }
      return;
    }

    const hit = findBoxAtPoint(pt.x, pt.y);
    const overBay = hit ? hit.bayIdx : findBayAtPoint(pt.x, pt.y);
    const nextBoxId = hit ? hit.box.id : null;
    if (hit) showManifest(hit.box, e.clientX, e.clientY);
    else hideManifest();
    if (nextBoxId !== hoveredBoxId || overBay !== hoveredBayIdx) {
      hoveredBoxId = nextBoxId;
      hoveredBayIdx = overBay;
      document.body.classList.toggle("lg-grab-cursor", Boolean(hit));
      renderBays();
      renderBoxes();
    }
  });

  function finishHold() {
    if (!held) return;
    document.body.classList.remove("lg-dragging-cursor");
    hideManifest();
    const released = held;
    held = null;

    if (!released.moved) {
      let nextBay = -1;
      for (let step = 1; step <= BAYS.length; step++) {
        const idx = (released.fromBay + step) % BAYS.length;
        if (idx === 3 && (truckRun || truckOffsetX !== 0)) continue;
        if (stacks[idx].length < BAYS[idx].max) {
          nextBay = idx;
          break;
        }
      }
      if (nextBay >= 0 && nextBay !== released.fromBay && !reduceMotion) {
        stacks[released.fromBay].push(released.box);
        targetBayIdx = -1;
        startCraneMove(released.fromBay, nextBay);
        renderAll();
        return;
      }
      const fallback = nextBay >= 0 ? nextBay : released.fromBay;
      stacks[fallback].push(released.box);
      targetBayIdx = -1;
      crane.thoist = 115;
      renderAll();
      return;
    }

    const dest =
      targetBayIdx >= 0 && stacks[targetBayIdx].length < BAYS[targetBayIdx].max
        ? targetBayIdx
        : released.fromBay;
    stacks[dest].push(released.box);
    if (dest !== released.fromBay) adjustSla(0.1);
    playYardTone("drop");
    targetBayIdx = -1;
    crane.tx = BAYS[dest].x;
    crane.thoist = 115;
    renderAll();
  }

  window.addEventListener("pointerup", finishHold);
  window.addEventListener("pointercancel", finishHold);

  if (addBtn) {
    addBtn.addEventListener("click", () => {
      setAuto(false);
      addNewContainer();
    });
  }
  if (dispatchBtn) {
    dispatchBtn.addEventListener("click", () => {
      setAuto(false);
      startDispatch();
    });
  }
  if (autoBtn) {
    autoBtn.addEventListener("click", () => {
      setAuto(!autoEnabled);
      idleTimer = 0.25;
    });
  }
  if (soundBtn) {
    soundBtn.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      if (soundEnabled) playYardTone("grab");
      updateHud();
    });
  }
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      setAuto(true);
      seedYard();
    });
  }

  window.addEventListener("keydown", (e) => {
    if (document.body.dataset.p !== "log") return;
    const ae = document.activeElement;
    if (ae && ae.closest && ae.closest("input, textarea, select, dialog")) return;
    if (document.getElementById("dlg") && document.getElementById("dlg").open) return;

    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      setAuto(false);
      const dir = e.key === "ArrowRight" ? 1 : -1;
      kbBayIdx = (kbBayIdx + dir + BAYS.length) % BAYS.length;
      crane.tx = BAYS[kbBayIdx].x;
      hoveredBayIdx = kbBayIdx;
      targetBayIdx = held && stacks[kbBayIdx].length < BAYS[kbBayIdx].max ? kbBayIdx : -1;
      renderAll();
    } else if (e.key === "Enter" && (!ae || ae === document.body || (hudEl && hudEl.contains(ae)))) {
      if (ae && ae.tagName === "BUTTON") return; // Let native focused HUD button click normally
      e.preventDefault();
      setAuto(false);
      if (held) {
        if (stacks[kbBayIdx].length < BAYS[kbBayIdx].max) targetBayIdx = kbBayIdx;
        held.moved = true;
        finishHold();
      } else if (stacks[kbBayIdx].length > 0 && !(kbBayIdx === 3 && truckOffsetX !== 0)) {
        const picked = stacks[kbBayIdx].pop();
        held = {
          box: picked,
          fromBay: kbBayIdx,
          startX: BAYS[kbBayIdx].x,
          startY: 500,
          curX: BAYS[kbBayIdx].x,
          curY: 500,
          moved: true,
        };
        targetBayIdx = kbBayIdx;
        crane.tx = BAYS[kbBayIdx].x;
        crane.thoist = 110;
        playYardTone("grab");
        renderAll();
      }
    } else if ((e.key === "b" || e.key === "B") && !e.ctrlKey && !e.metaKey) {
      setAuto(false);
      addNewContainer();
    } else if ((e.key === "d" || e.key === "D") && !e.ctrlKey && !e.metaKey) {
      setAuto(false);
      startDispatch();
    }
  });

  if (hudEl) {
    hudEl.addEventListener("pointerdown", (e) => e.stopPropagation());
  }

  window.addEventListener("resize", updateResponsiveViewBox);
  updateResponsiveViewBox();
  seedYard();

  function tick(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;

    if (document.body.dataset.p === "log") {
      if (!held) {
        const speedX = 430 * dt;
        const dx = crane.tx - crane.x;
        crane.x = Math.abs(dx) <= speedX ? crane.tx : crane.x + Math.sign(dx) * speedX;

        const speedY = 390 * dt;
        const dy = crane.thoist - crane.hoist;
        crane.hoist = Math.abs(dy) <= speedY ? crane.thoist : crane.hoist + Math.sign(dy) * speedY;
        renderCrane();
      }

      if (job && !held) {
        if (job.phase === "seek_src") {
          crane.tx = BAYS[job.fromBay].x;
          crane.thoist = 110;
          if (Math.abs(crane.x - crane.tx) < 2 && Math.abs(crane.hoist - 110) < 3) {
            job.phase = "lower_src";
          }
        } else if (job.phase === "lower_src") {
          crane.thoist = job.pickHoist;
          if (Math.abs(crane.hoist - crane.thoist) < 3) {
            if (stacks[job.fromBay].length > 0) {
              job.box = stacks[job.fromBay].pop();
              job.carrying = true;
              renderBoxes();
              renderBays();
            }
            job.phase = "lift_src";
          }
        } else if (job.phase === "lift_src") {
          crane.thoist = 105;
          if (Math.abs(crane.hoist - 105) < 3) {
            job.phase = "move_dst";
          }
        } else if (job.phase === "move_dst") {
          crane.tx = BAYS[job.toBay].x;
          if (Math.abs(crane.x - crane.tx) < 2) {
            job.phase = "lower_dst";
          }
        } else if (job.phase === "lower_dst") {
          const targetHoist = Math.max(
            70,
            BAYS[job.toBay].floorY - (stacks[job.toBay].length + 1) * BOX_H - BOOM_Y - 10
          );
          crane.tx = BAYS[job.toBay].x;
          crane.thoist = targetHoist;
          if (Math.abs(crane.hoist - targetHoist) < 3) {
            if (job.box) {
              stacks[job.toBay].push(job.box);
            }
            const shouldDispatch = job.chainDispatch;
            job.carrying = false;
            job.box = null;
            job.phase = "clear_up";
            renderAll();
            if (shouldDispatch) {
              startDispatch();
            }
          }
        } else if (job.phase === "clear_up") {
          crane.thoist = 115;
          if (Math.abs(crane.hoist - 115) < 3) {
            job = null;
            idleTimer = 1.4;
          }
        }
      }

      if (truckRun) {
        truckRun.elapsed += dt;
        if (truckRun.phase === "out") {
          const p = Math.min(1, truckRun.elapsed / 1.25);
          const ease = p * p;
          truckOffsetX = 480 * ease;
          truckOpacity = 1 - p;
          if (p >= 1) {
            stacks[3] = [];
            truckRun.phase = "return";
            truckRun.elapsed = 0;
            truckOffsetX = -220;
            renderAll();
          } else {
            truckRig.setAttribute("transform", `translate(${truckOffsetX.toFixed(1)}, 0)`);
            truckRig.setAttribute("opacity", truckOpacity.toFixed(2));
          }
        } else if (truckRun.phase === "return") {
          const p = Math.min(1, truckRun.elapsed / 0.95);
          const ease = 1 - Math.pow(1 - p, 3);
          truckOffsetX = -220 * (1 - ease);
          truckOpacity = Math.min(1, p * 1.4);
          truckRig.setAttribute("transform", `translate(${truckOffsetX.toFixed(1)}, 0)`);
          truckRig.setAttribute("opacity", truckOpacity.toFixed(2));
          if (p >= 1) {
            truckOffsetX = 0;
            truckOpacity = 1;
            truckRun = null;
            renderAll();
          }
        }
      }

      if (autoEnabled && !job && !held && !truckRun) {
        idleTimer -= dt;
        if (idleTimer <= 0) {
          if (stacks[3].length >= 2) {
            startDispatch();
            idleTimer = 2.6;
          } else {
            const pairs = [
              [1, 3],
              [2, 1],
              [0, 2],
              [2, 3],
              [1, 2],
            ];
            let movedOne = false;
            for (const [f, t] of pairs) {
              if (stacks[f].length > 1 && stacks[t].length < BAYS[t].max) {
                movedOne = startCraneMove(f, t);
                if (movedOne) break;
              }
            }
            if (!movedOne) {
              const anySrc = stacks.findIndex((s, i) => i < 3 && s.length > 0);
              if (anySrc >= 0 && stacks[3].length < BAYS[3].max) {
                startCraneMove(anySrc, 3);
              } else {
                addNewContainer();
              }
            }
            idleTimer = 2.2;
          }
        }
      }
    }

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
})();
