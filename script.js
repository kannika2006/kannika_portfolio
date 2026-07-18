/* ================================================
   KANNIKAPARAMESWARI S – Portfolio JavaScript
   Premium Light Theme | ES6+
   ================================================ */

"use strict";

/* ── UTILITY ── */
const qs  = (sel, ctx = document) => ctx.querySelector(sel);
const qsa = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ================================================
   1. LOADING SCREEN
   ================================================ */
window.addEventListener("load", () => {
  const loader = qs("#loading-screen");
  setTimeout(() => {
    loader.classList.add("hidden");
    loader.addEventListener("transitionend", () => loader.remove(), { once: true });
    initScrollAnimations();
  }, 1200);
});

/* ================================================
   2. AOS (Animate On Scroll) INIT
   ================================================ */
function initScrollAnimations() {
  AOS.init({
    duration: 700,
    easing: "ease-out-cubic",
    once: true,
    offset: 60,
    mirror: false,
  });
}

/* ================================================
   3. SCROLL PROGRESS BAR
   ================================================ */
const progressBar = qs("#scroll-progress");

function updateScrollProgress() {
  const scrollTop    = document.documentElement.scrollTop || document.body.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const pct = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
  progressBar.style.width = pct + "%";
}

/* ================================================
   4. NAVBAR – Scroll shadow + active link
   ================================================ */
const navbar   = qs("#navbar");
const navLinks = qsa(".nav-link");
const sections = qsa("section[id]");

function updateNavbar() {
  const scrollY = window.scrollY;

  /* shadow on scroll */
  navbar.classList.toggle("scrolled", scrollY > 40);

  /* active section highlight */
  let current = "";
  sections.forEach((sec) => {
    if (scrollY >= sec.offsetTop - 100) current = sec.id;
  });
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
}

/* ================================================
   5. MOBILE HAMBURGER MENU
   ================================================ */
const hamburger = qs("#hamburger");
const navMenu   = qs("#nav-links");

hamburger.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  hamburger.classList.toggle("open", isOpen);
  hamburger.setAttribute("aria-expanded", isOpen);
});

/* Close menu on link click */
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    hamburger.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  });
});

/* ================================================
   6. TYPING ANIMATION
   ================================================ */
const typedEl = qs("#typed-text");
const roles   = ["Software Engineer", "Web Developer", "AI Enthusiast", "Full Stack Learner"];
let   roleIdx = 0, charIdx = 0, isDeleting = false;

function type() {
  const current = roles[roleIdx];

  if (isDeleting) {
    typedEl.textContent = current.substring(0, --charIdx);
    if (charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      setTimeout(type, 450);
      return;
    }
    setTimeout(type, 60);
  } else {
    typedEl.textContent = current.substring(0, ++charIdx);
    if (charIdx === current.length) {
      isDeleting = true;
      setTimeout(type, 1800);
      return;
    }
    setTimeout(type, 90);
  }
}

/* ================================================
   7. ANIMATED COUNTER (stats)
   ================================================ */
function animateCounters() {
  qsa(".stat-number").forEach((el) => {
    const target = +el.dataset.count;
    let count = 0;
    const step = Math.ceil(target / 40);
    const timer = setInterval(() => {
      count = Math.min(count + step, target);
      el.textContent = count;
      if (count >= target) clearInterval(timer);
    }, 40);
  });
}

/* ================================================
   8. SKILL BAR ANIMATION (removed – replaced with pill grid)
   ================================================ */
function animateSkillBars() { /* no-op: progress bars removed */ }


/* ================================================
   9. BACK-TO-TOP BUTTON
   ================================================ */
const backBtn = qs("#back-to-top");

backBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ================================================
   10. CONTACT FORM
   ================================================ */
const contactForm = qs("#contact-form");
const formSuccess = qs("#form-success");
const sendBtn     = qs("#send-btn");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    /* Basic validation */
    const name    = qs("#form-name").value.trim();
    const email   = qs("#form-email").value.trim();
    const subject = qs("#form-subject").value.trim();
    const message = qs("#form-message").value.trim();

    if (!name || !email || !subject || !message) {
      shake(contactForm);
      return;
    }
    if (!isValidEmail(email)) {
      shake(qs("#form-email").closest(".form-input-wrap"));
      return;
    }

    /* Simulate send */
    sendBtn.disabled = true;
    sendBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';

    setTimeout(() => {
      contactForm.reset();
      sendBtn.disabled = false;
      sendBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
      formSuccess.style.display = "flex";
      setTimeout(() => { formSuccess.style.display = "none"; }, 5000);
    }, 1800);
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function shake(el) {
  el.style.animation = "shake .4s ease";
  el.addEventListener("animationend", () => { el.style.animation = ""; }, { once: true });
}

/* ================================================
   11. SMOOTH SCROLL FOR ANCHOR LINKS
   ================================================ */
qsa('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const target = qs(anchor.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    const offset = navbar.offsetHeight + 8;
    window.scrollTo({ top: target.offsetTop - offset, behavior: "smooth" });
  });
});

/* ================================================
   12. CARD TILT / PARALLAX on hover (subtle)
   ================================================ */
qsa(".project-card, .cert-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 8;
    const y = ((e.clientY - rect.top)  / rect.height - 0.5) * 8;
    card.style.transform = `translateY(-6px) rotateX(${-y}deg) rotateY(${x}deg)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

/* ================================================
   13. INTERSECTION OBSERVER for counters
   ================================================ */
const aboutSection = qs("#about");
if (aboutSection) {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { animateCounters(); counterObserver.unobserve(e.target); } });
    },
    { threshold: 0.3 }
  );
  counterObserver.observe(aboutSection);
}

/* ================================================
   14. SCROLL LISTENER (throttled)
   ================================================ */
let ticking = false;

window.addEventListener("scroll", () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      updateScrollProgress();
      updateNavbar();
      animateSkillBars();
      backBtn.classList.toggle("visible", window.scrollY > 400);
      ticking = false;
    });
    ticking = true;
  }
});

/* Initial calls */
updateScrollProgress();
updateNavbar();
animateSkillBars();
setTimeout(type, 800);

/* ================================================
   15. ADD SHAKE KEYFRAME DYNAMICALLY
   ================================================ */
(function injectKeyframes() {
  const style = document.createElement("style");
  style.textContent = `
    @keyframes shake {
      0%,100%{transform:translateX(0)}
      20%{transform:translateX(-6px)}
      40%{transform:translateX(6px)}
      60%{transform:translateX(-4px)}
      80%{transform:translateX(4px)}
    }
  `;
  document.head.appendChild(style);
})();
