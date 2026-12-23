const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const header = document.querySelector(".site-header");

menuToggle?.addEventListener("click", () => {
  mainNav?.classList.toggle("open");
});

document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => mainNav?.classList.remove("open"));
});

window.addEventListener("scroll", () => {
  header?.classList.toggle("scrolled", window.scrollY > 40);
});

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// ==============================
// WHATSAPP BOOKING FORM
// ==============================

document.getElementById("bookingForm")?.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const type = document.getElementById("type").value;
  const date = document.getElementById("date").value || "Not specified";
  const message =
    document.getElementById("message").value.trim() || "No additional message";

  // Hotel WhatsApp number
  // Sri Lanka country code 94
  const whatsappNumber = "94775530935";

  const whatsappMessage = `🏨 ROBAROSIYA HOTEL BOOKING

👤 Name: ${name}
📞 Phone: ${phone}
🛎 Inquiry Type: ${type}
📅 Preferred Date: ${date}

💬 Message:
${message}

I would like more information.`;

  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  window.open(whatsappURL, "_blank", "noopener,noreferrer");
});

// ==============================
// ACTIVE NAVIGATION ON SCROLL
// ==============================

const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".main-nav .nav-link")];

const setActiveNav = () => {
  let current = "home";
  const scrollPos = window.scrollY + 160;

  sections.forEach((section) => {
    if (section.offsetTop <= scrollPos) {
      current = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
};

window.addEventListener("scroll", setActiveNav);
setActiveNav();

// ==============================
// HERO DAY / NIGHT TOGGLE & AUTO-SWITCH
// ==============================

const switchButtons = document.querySelectorAll("[data-switch]");
const heroSlides = document.querySelectorAll(".hero-img");
const STORAGE_KEY = "robarosiya_hero_mode";

function getTimeBasedMode() {
  const hour = new Date().getHours();
  return hour >= 18 || hour < 6 ? "night" : "day";
}

function setHeroMode(mode, saveChoice = false) {
  if (!heroSlides.length) return;
  heroSlides.forEach((img) => img.classList.toggle("active", img.dataset.mode === mode));
  switchButtons.forEach((btn) => btn.classList.toggle("active", btn.dataset.switch === mode));
  if (saveChoice) {
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch (_) {}
  }
}

switchButtons.forEach((btn) => {
  btn.addEventListener("click", () => setHeroMode(btn.dataset.switch, true));
});

let savedMode = null;
try {
  savedMode = localStorage.getItem(STORAGE_KEY);
} catch (_) {}

setHeroMode(savedMode === "day" || savedMode === "night" ? savedMode : getTimeBasedMode(), false);

// ==============================
// HERO PARALLAX EFFECT (LAYERED SLIDES)
// ==============================

const heroSlidesWrap = document.querySelector(".hero-slides");

if (heroSlidesWrap && window.matchMedia("(min-width: 1051px)").matches) {
  window.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * -14;
    const y = (e.clientY / window.innerHeight - 0.5) * -10;
    heroSlidesWrap.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.03)`;
  });
}
