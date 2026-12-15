// TYPING EFFECT
const words = ["Java Developer", "Spring Boot Engineer", "Back-End & Full-Stack Developer"];
const typingEl = document.querySelector(".typing");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceMotion) {
  typingEl.textContent = words[0];
} else {
  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const tick = () => {
    const word = words[wordIndex];
    charIndex += deleting ? -1 : 1;
    typingEl.textContent = word.slice(0, charIndex);

    let delay = deleting ? 40 : 80;
    if (!deleting && charIndex === word.length) {
      deleting = true;
      delay = 1600; // pause on the full word
    } else if (deleting && charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      delay = 400;
    }
    setTimeout(tick, delay);
  };
  tick();
}

// SCROLL REVEAL
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// NAVBAR STATE, ACTIVE LINK, BACK TO TOP
const navbar = document.querySelector(".navbar");
const topBtn = document.getElementById("topBtn");
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".navbar .nav-link");

function onScroll() {
  const y = window.scrollY;
  navbar.classList.toggle("scrolled", y > 50);
  topBtn.classList.toggle("visible", y > 300);

  let current = "";
  sections.forEach((section) => {
    if (y >= section.offsetTop - 200) current = section.id;
  });
  // Mark the last section active when scrolled to the bottom
  if (window.innerHeight + y >= document.body.scrollHeight - 2 && sections.length) {
    current = sections[sections.length - 1].id;
  }
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Close the mobile menu after picking a link
const navMenu = document.getElementById("navMenu");
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (navMenu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
    }
  });
});

// FOOTER YEAR
document.getElementById("year").textContent = new Date().getFullYear();
