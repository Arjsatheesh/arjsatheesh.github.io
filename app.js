const DATA = {
  projects: {
    kicker: "Selected Work",
    title: "Featured Projects",
    items: [
      {
        t: "RoadGuard Pro",
        i: "🚨",
        s: "24/7 Roadside Assistance · Live Site",
        banner: "linear-gradient(135deg, #991b1b 0%, #18181b 60%, #09090b 100%)",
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
      },
      {
        t: "Reelmood",
        i: "🎬",
        s: "Mood-Based Movie Discovery · Live Site",
        banner: "linear-gradient(135deg, #c2410c 0%, #7c2d12 50%, #18181b 100%)",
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
      },
      {
        t: "Grade Vision AI",
        i: "🧠",
        s: "Automated Exam Evaluation · ML & NLP",
        banner: "linear-gradient(135deg, #4338ca 0%, #581c87 55%, #0f172a 100%)",
        live: false,
        tags: ["Python", "OCR", "NLP", "Semantic Scoring"],
        d: [
          "Automated descriptive answer-sheet evaluation system that extracts handwritten/printed responses via OCR and scores conceptual similarity using NLP.",
          "Built to reduce manual grading bottlenecks while giving structured feedback on key points covered.",
        ],
        links: [
          ["GitHub Code", "https://github.com/Arjsatheesh/Grade-Vision-AI"],
        ],
      },
      {
        t: "Blind Walking Stick",
        i: "🦯",
        s: "Assistive IoT Hardware · Arduino",
        banner: "linear-gradient(135deg, #0f766e 0%, #115e59 55%, #090d16 100%)",
        live: false,
        tags: ["Arduino Nano", "C++", "Ultrasonic Sensors", "Embedded"],
        d: [
          "Obstacle-detection walking aid for visually impaired users powered by ultrasonic distance sensing and real-time audio alerts.",
          "Authored the embedded C++ control loop and threshold calibration on Arduino Nano.",
        ],
        links: [],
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
let cur = "tech";
let termRunId = 0;

function renderProjectsSection(sec) {
  const block = DATA.projects;
  const wrap = document.createElement("section");
  wrap.className = "section";
  wrap.id = "r-projects";
  wrap.innerHTML = `
    <div class="container">
      <div class="section-head">
        <div>
          <div class="section-kicker">${block.kicker}</div>
          <h2>${block.title}</h2>
        </div>
        <span class="section-count">${String(block.items.length).padStart(2, "0")} items</span>
      </div>
      <div class="projects-grid"></div>
    </div>`;
  const grid = wrap.querySelector(".projects-grid");
  block.items.forEach((it) => {
    const card = document.createElement("article");
    card.className = "project-card";
    const badgeHtml = it.live
      ? `<span class="project-badge"><span class="project-live-dot"></span>Live App</span>`
      : `<span class="project-badge">Engineering Project</span>`;
    const linksHtml = it.links.length
      ? `<div class="project-actions">${it.links
          .map(
            (l, idx) =>
              `<a class="btn sm ${idx === 0 ? "primary" : ""}" href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a>`
          )
          .join("")}</div>`
      : "";
    card.innerHTML = `
      <div class="project-banner" style="background:${it.banner}">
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
        ${linksHtml}
      </div>`;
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
      <div class="section-head">
        <div>
          <div class="section-kicker">${block.kicker}</div>
          <h2>${block.title}</h2>
        </div>
        <span class="section-count">${String(block.items.length).padStart(2, "0")} items</span>
      </div>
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
      <div class="section-head">
        <div>
          <div class="section-kicker">${block.kicker}</div>
          <h2>${block.title}</h2>
        </div>
        <span class="section-count">${String(block.items.length).padStart(2, "0")} items</span>
      </div>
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

function build(persona) {
  cur = HERO_COPY[persona] ? persona : "tech";
  document.body.dataset.p = cur;
  document.getElementById("hero-role").textContent = HERO_COPY[cur].role;
  document.getElementById("greet").textContent = HERO_COPY[cur].desc;
  document.querySelectorAll("#seg button").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.p === cur));
  });

  mainEl.innerHTML = "";
  ORDER[cur].forEach((key) => {
    if (key === "projects") renderProjectsSection(mainEl);
    else if (key === "experience") renderExperienceSection(mainEl);
    else renderBentoSection(mainEl, key);
  });
}

document.querySelectorAll("#seg button").forEach((btn) => {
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

window.openProfile = function openProfile() {
  showModal(
    "Arjun Satheesh",
    `<dl class="kv">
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
    </div>`,
    true
  );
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

document.getElementById("myprof").addEventListener("click", window.openProfile);
document.getElementById("more-btn").addEventListener("click", window.openProfile);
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

// Animated stat counters
document.querySelectorAll(".stats-grid b").forEach((el) => {
  const n = +el.dataset.n;
  const suffix = el.dataset.s || "";
  const io = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    io.disconnect();
    if (RM) {
      el.textContent = n + suffix;
      return;
    }
    let start;
    const step = (ts) => {
      start = start || ts;
      const pct = Math.min((ts - start) / 1000, 1);
      el.textContent = Math.round(n * pct) + suffix;
      if (pct < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
  io.observe(el);
});

// Live Help-Desk Terminal
const TL = [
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
];

const termEl = document.getElementById("term");
function runTerm() {
  const id = ++termRunId;
  termEl.textContent = "";
  let i = 0;
  function nextLine() {
    if (id !== termRunId) return;
    if (i >= TL.length) {
      if (!RM) setTimeout(() => id === termRunId && runTerm(), 5200);
      return;
    }
    const [text, cls] = TL[i++];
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
document.getElementById("term-replay").addEventListener("click", runTerm);
runTerm();

// Network Node Canvas (IT Support view)
(function initNetworkCanvas() {
  const canvas = document.getElementById("net");
  const ctx = canvas.getContext("2d");
  let W = 0;
  let H = 0;
  let nodes = [];
  let mx = -999;
  let my = -999;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    const count = Math.min(55, Math.round((W * H) / 26000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: RM ? 0 : (Math.random() - 0.5) * 0.3,
      vy: RM ? 0 : (Math.random() - 0.5) * 0.3,
    }));
  }

  resize();
  window.addEventListener("resize", resize);
  window.addEventListener(
    "pointermove",
    (e) => {
      mx = e.clientX;
      my = e.clientY;
    },
    { passive: true }
  );

  function frame() {
    if (document.body.dataset.p !== "tech") {
      requestAnimationFrame(frame);
      return;
    }
    ctx.clearRect(0, 0, W, H);
    for (const n of nodes) {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > W) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;
    }
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 135) {
          ctx.strokeStyle = `rgba(6, 182, 212, ${0.28 * (1 - d / 135)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
      const m = Math.hypot(a.x - mx, a.y - my);
      if (m < 170) {
        ctx.strokeStyle = `rgba(16, 185, 129, ${0.55 * (1 - m / 170)})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(mx, my);
        ctx.stroke();
      }
      ctx.fillStyle = "rgba(6, 182, 212, 0.65)";
      ctx.beginPath();
      ctx.arc(a.x, a.y, 1.7, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  frame();
})();

build(REV[location.hash.slice(1)] || "tech");
