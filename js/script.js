const projects = [
  {
    name: "CampusLoop",
    category: "Software Engineering",
    group: "software",
    short: "A student marketplace prototype with a Core PHP and MySQL backend, catalogue browsing, seller listings, wishlists, and messaging.",
    tech: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
    github: "https://github.com/pravindy021/CampusLoop",
    demo: "",
    details: "The repository documents a responsive storefront and a PHP/MySQL application with authentication, catalogue search, seller listing management, wishlists, and product messaging. Checkout and payment flows are not implemented."
  },
  {
    name: "Afficionado Intelligence",
    category: "Software Engineering",
    group: "software",
    short: "A modular retail analytics platform with a React frontend and FastAPI backend.",
    tech: ["React", "TypeScript", "FastAPI", "Python"],
    github: "https://github.com/pravindy021/Afficionado-Intelligence",
    demo: "https://afficionado-intelligence.vercel.app/",
    details: "The current project phase includes an executive overview, product rankings, dataset profiling, and reusable retail metrics. The repository documents React and TypeScript in the frontend and FastAPI in the backend."
  },
  {
    name: "Parcel-AI",
    category: "Software Engineering",
    group: "software",
    short: "A full-stack shipment-data application for dataset uploads, validation, analytics, model training, and shipment predictions.",
    tech: ["React", "Vite", "FastAPI", "SQLite", "scikit-learn"],
    github: "https://github.com/pravindy021/Parcel-AI",
    demo: "https://parcel-ai-sandy.vercel.app",
    details: "The repository contains a React/Vite frontend and FastAPI backend, with SQLite persistence, shipment-data processing, analytics, and trained-model predictions. The project is still evolving and is not described as a production multi-tenant service."
  },
  {
    name: "LEETCODE-SOLUTIONS",
    category: "Software Engineering",
    group: "software",
    short: "A public collection of C++ solutions that reflects ongoing practice with data structures, algorithms, and problem solving.",
    tech: ["C++", "Data Structures", "Algorithms"],
    github: "https://github.com/pravindy021/LEETCODE-SOLUTIONS",
    demo: "",
    details: "This repository contains individual C++ solutions to programming problems. It is a code collection rather than a deployed application."
  },
  {
    name: "InkLoom AI",
    category: "AI Engineering",
    group: "ai",
    short: "A full-stack brand-guideline content review workspace with human review workflows and optional AI-assisted findings.",
    tech: ["React", "FastAPI", "Python", "SQLite", "SQLAlchemy"],
    github: "https://github.com/pravindy021/InkLoom-AI",
    demo: "https://inkloom-ai-frontend.vercel.app/",
    details: "The backend uses deterministic rules by default; an OpenAI-compatible text model is optional and must be configured. The project also documents guideline management, evidence sources, reviewer comments, revisions, and activity history."
  },
  {
    name: "AI Gym Trainer Coach",
    category: "AI Engineering",
    group: "ai",
    short: "A real-time fitness assistant that estimates exercise posture, counts repetitions, and provides workout feedback.",
    tech: ["Python", "MediaPipe", "OpenCV", "Streamlit", "WebRTC"],
    github: "https://github.com/pravindy021/AI-REALTIME-GYM-COACH",
    demo: "https://ai-realtime-gym-coach-zdrickujus3sfywzfevbex.streamlit.app/",
    details: "The repository describes a camera-based workout flow using pose landmarks for supported exercise detection, repetition counting, and live feedback. Its documented stack includes Streamlit, Streamlit WebRTC, MediaPipe, and OpenCV."
  },
  {
    name: "Employee Attrition Prediction",
    category: "AI Engineering",
    group: "ai",
    short: "A machine-learning case study with a Streamlit dashboard for historical workforce analysis, model explanations, and fairness review.",
    tech: ["Python", "Pandas", "scikit-learn", "XGBoost", "SHAP", "Streamlit"],
    github: "https://github.com/pravindy021/Employee-Attrition-Prediction",
    demo: "",
    details: "The repository documents an end-to-end classification workflow, explainability, and subgroup auditing. Its own responsible-use notes describe the data as a company-inspired case study and caution that historical patterns are not verified future outcomes."
  },
  {
    name: "Career Progression & Retention Analytics",
    category: "Analytics",
    group: "analytics",
    short: "An exploratory dashboard for career patterns, promotion gaps, workforce groups, and historical retention trends.",
    tech: ["Python", "Pandas", "scikit-learn", "Plotly", "Streamlit"],
    github: "https://github.com/pravindy021/Carrier-Progression-Analysis",
    demo: "https://carrier-progression-analysis.streamlit.app/",
    details: "The project is an exploratory Streamlit dashboard; its README explicitly says it does not predict individual employee attrition. It includes analysis and clustering workflows with documented responsible-use limitations."
  },
  {
    name: "Ferry Operational Analytics",
    category: "Analytics",
    group: "analytics",
    short: "A Streamlit application for ferry ticket activity, historical demand patterns, and short-horizon forecasting.",
    tech: ["Python", "Pandas", "scikit-learn", "Streamlit"],
    github: "https://github.com/pravindy021/Ferry-Operational-Analytics",
    demo: "https://ferry-operational-analytics-hxsx5xdgx8ysfxj2tr2q8w.streamlit.app/",
    details: "The documented app compares direct forecasts for ticket sales and redemptions across several time horizons. Its README clarifies that these events are not passenger counts or vessel-capacity measures."
  },
  {
    name: "RR SupeRR Selector Season 2",
    category: "Analytics",
    group: "analytics",
    short: "A reproducible cricket analytics pipeline for pressure-aware player analysis and competition-context comparisons.",
    tech: ["Python", "Pandas", "Streamlit", "pytest"],
    github: "https://github.com/pravindy021/RR-SupeRR-Selector",
    demo: "https://m5k7hcbucxhyeqbdpyk6cy.streamlit.app/",
    details: "The repository includes analysis scripts, a dashboard, tests, and documented source-data limitations for its cricket performance comparisons."
  }
];

const projectGrids = {
  software: document.getElementById("software-project-grid"),
  ai: document.getElementById("ai-project-grid"),
  analytics: document.getElementById("analytics-project-grid")
};
const modal = document.getElementById("project-modal");
const modalContent = document.getElementById("modal-content");

function projectCard(project, index) {
  const demo = project.demo
    ? `<a href="${project.demo}" target="_blank" rel="noopener noreferrer">Live demo ↗</a>`
    : "";
  return `<article class="project-card reveal" data-index="${index}" data-filter="${project.group}">
    <div class="project-cover"><div class="project-cover-code">${String(index + 1).padStart(2, "0")}<small>${project.category}</small></div></div>
    <div class="project-body">
      <div class="project-meta"><span>${project.category}</span><span>${String(index + 1).padStart(2, "0")}</span></div>
      <h4>${project.name}</h4>
      <p>${project.short}</p>
      <div class="badge-row">${project.tech.map(technology => `<span>${technology}</span>`).join("")}</div>
      <div class="project-actions"><a href="${project.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>${demo}<button class="details-button" type="button" data-details="${index}">Details →</button></div>
    </div>
  </article>`;
}

Object.entries(projectGrids).forEach(([group, grid]) => {
  grid.innerHTML = projects
    .map((project, index) => project.group === group ? projectCard(project, index) : "")
    .join("");
});

document.querySelectorAll(".filter-button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach(filter => filter.classList.remove("active"));
    button.classList.add("active");
    applyProjectFilters();
  });
});

function applyProjectFilters() {
  const activeFilter = document.querySelector(".filter-button.active")?.dataset.filter || "all";
  const query = document.getElementById("project-search").value.trim().toLowerCase();
  document.querySelectorAll(".project-card").forEach(card => {
    const project = projects[Number(card.dataset.index)];
    const searchable = `${project.name} ${project.category} ${project.tech.join(" ")} ${project.short}`.toLowerCase();
    const matchesFilter = activeFilter === "all" || card.dataset.filter === activeFilter;
    const matchesSearch = !query || searchable.includes(query);
    card.classList.toggle("hidden", !matchesFilter || !matchesSearch);
  });
  document.querySelectorAll(".project-group").forEach(group => {
    group.classList.toggle("hidden", !group.querySelector(".project-card:not(.hidden)"));
  });
}

document.getElementById("project-search").addEventListener("input", applyProjectFilters);
document.querySelectorAll(".project-grid").forEach(grid => {
  grid.addEventListener("click", event => {
    const button = event.target.closest("[data-details]");
    if (!button) return;
    const project = projects[Number(button.dataset.details)];
    const demo = project.demo
      ? `<a class="button button-secondary button-small" href="${project.demo}" target="_blank" rel="noopener noreferrer">Live demo ↗</a>`
      : "";
    modalContent.innerHTML = `<p class="modal-category">${project.category}</p><h2 id="modal-title">${project.name}</h2><p class="modal-summary">${project.details}</p>
      <div class="modal-grid">
        <div><h3>Technologies</h3><p>${project.tech.join(", ")}</p></div>
        <div><h3>Project focus</h3><p>${project.short}</p></div>
      </div>
      <div class="modal-links"><a class="button button-small" href="${project.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>${demo}</div>`;
    modal.showModal();
  });
});

document.querySelector(".modal-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", event => {
  if (event.target === modal) modal.close();
});

const themeToggle = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme");
const initialTheme = savedTheme || "dark";
document.documentElement.dataset.theme = initialTheme;
themeToggle.setAttribute("aria-label", `Switch to ${initialTheme === "dark" ? "light" : "dark"} theme`);
themeToggle.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("portfolio-theme", next);
  themeToggle.setAttribute("aria-label", `Switch to ${next === "dark" ? "light" : "dark"} theme`);
});

const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
navToggle.addEventListener("click", () => {
  const open = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!open));
  navMenu.classList.toggle("open", !open);
});
document.querySelectorAll(".nav-link").forEach(link => link.addEventListener("click", () => {
  navToggle.setAttribute("aria-expanded", "false");
  navMenu.classList.remove("open");
}));

const header = document.querySelector(".site-header");
const navLinks = [...document.querySelectorAll(".nav-link")];
const sections = [...document.querySelectorAll("main section[id]")];
function updateNavigation() {
  header.classList.toggle("scrolled", window.scrollY > 20);
  let current = "home";
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 160) current = section.id;
  });
  navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${current}`));
}
window.addEventListener("scroll", updateNavigation, { passive: true });
updateNavigation();

function observeReveal() {
  const nodes = document.querySelectorAll(".reveal:not(.visible)");
  if (!("IntersectionObserver" in window)) {
    nodes.forEach(node => node.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  nodes.forEach(node => observer.observe(node));
}
observeReveal();

const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
form.addEventListener("submit", event => {
  event.preventDefault();
  const fields = [...form.querySelectorAll("input[required], textarea[required]")];
  let valid = true;
  fields.forEach(field => {
    const fieldValid = field.value.trim() && (field.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value));
    field.classList.toggle("invalid", !fieldValid);
    field.setAttribute("aria-invalid", String(!fieldValid));
    if (!fieldValid) valid = false;
  });
  if (!valid) {
    formStatus.textContent = "Please complete every field with a valid email address.";
    fields.find(field => field.classList.contains("invalid"))?.focus();
    return;
  }
  const values = new FormData(form);
  const subject = encodeURIComponent(values.get("subject").trim());
  const body = encodeURIComponent(`Name: ${values.get("name").trim()}\nEmail: ${values.get("email").trim()}\n\n${values.get("message").trim()}`);
  window.location.href = `mailto:pravindyadav272@gmail.com?subject=${subject}&body=${body}`;
  formStatus.textContent = "Opening your email application with this message.";
});

document.getElementById("year").textContent = new Date().getFullYear();
applyProjectFilters();
