// ===== NAVBAR SCROLL =====
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});
// Tutup menu saat klik link
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// ===== SMOOTH ACTIVE NAV =====
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");
window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((s) => {
    if (window.scrollY >= s.offsetTop - 120) current = s.getAttribute("id");
  });
  navItems.forEach((a) => {
    a.style.color =
      a.getAttribute("href") === `#${current}` ? "var(--accent)" : "";
  });
});

// ===== SCROLL FADE-IN ANIMATION =====
const fadeEls = document.querySelectorAll(
  ".card, .reason-card, .example-item, .elem-card, .rule-box, .mistake, .step-item, .tl-item, .quote-box, .sdlc-item, .section-title, .section-desc, .sub-title",
);
fadeEls.forEach((el) => el.classList.add("fade-in"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add("visible"), i * 60);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 },
);

fadeEls.forEach((el) => observer.observe(el));

// ===== BPMN DEMO ANIMATION =====
const nodes = document.querySelectorAll(".bpmn-node");
let idx = 0;
setInterval(() => {
  nodes.forEach((n) => (n.style.boxShadow = ""));
  if (nodes[idx]) nodes[idx].style.boxShadow = "0 0 12px rgba(91,140,255,0.6)";
  idx = (idx + 1) % nodes.length;
}, 900);
