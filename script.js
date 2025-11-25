// INIT LUCIDE ICONS
document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) {
    lucide.createIcons();
  }
});

// CUSTOM CURSOR
let cursorX = window.innerWidth / 2;
let cursorY = window.innerHeight / 2;
let targetX = cursorX;
let targetY = cursorY;

const cursorVert = document.getElementById("cursor-vert");
const cursorHoriz = document.getElementById("cursor-horiz");

document.addEventListener("mousemove", (e) => {
  targetX = e.clientX;
  targetY = e.clientY;
});

function animateCursor() {
  const speed = 0.25; // spring-like interpolation
  cursorX += (targetX - cursorX) * speed;
  cursorY += (targetY - cursorY) * speed;

  if (cursorVert && cursorHoriz) {
    cursorVert.style.transform = `translate(${cursorX}px, ${cursorY - 16}px)`;
    cursorHoriz.style.transform = `translate(${cursorX - 16}px, ${cursorY}px)`;
  }

  requestAnimationFrame(animateCursor);
}
animateCursor();

// NAVBAR SCROLL STATE
const navbar = document.querySelector(".navbar");
function handleScroll() {
  if (window.scrollY > 50) {
    navbar.classList.add("navbar-scrolled");
  } else {
    navbar.classList.remove("navbar-scrolled");
  }

  // Hero parallax
  const heroImg = document.getElementById("hero-image");
  if (heroImg) {
    const offset = window.scrollY * 0.4;
    heroImg.style.transform = `translateY(${offset}px)`;
  }
}
window.addEventListener("scroll", handleScroll);
handleScroll();

// MASK TEXT (SCROLL REVEAL)
const maskTexts = document.querySelectorAll(".mask-text");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2,
  }
);

maskTexts.forEach((el) => observer.observe(el));
