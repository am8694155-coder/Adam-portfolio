
// PAGE LOADER
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  if (loader) {
    setTimeout(() => {
      loader.classList.add("hide");
    }, 700);
  }
});

// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".nav a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// TYPING ANIMATION
const typingElement = document.getElementById("typing");

const roles = [
  "Web Development Learner",
  "Developer & Tech Enthusiast",
  "Creative Problem Solver",
  "Future Software Engineer"
];

if (typingElement) {
  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function typeEffect() {
    const currentRole = roles[roleIndex];

    typingElement.textContent =
      currentRole.substring(0, charIndex);

    if (!deleting) {
      charIndex++;

      if (charIndex > currentRole.length) {
        deleting = true;
        setTimeout(typeEffect, 1500);
        return;
      }
    } else {
      charIndex--;

      if (charIndex < 0) {
        deleting = false;
        charIndex = 0;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }

    setTimeout(typeEffect, deleting ? 35 : 75);
  }

  typeEffect();
}

// SCROLL REVEAL
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {
    observer.observe(element);
  });
} else {
  revealElements.forEach(element => {
    element.classList.add("visible");
  });
}

// GOLD PARTICLES
const particlesContainer = document.getElementById("particles");

if (particlesContainer) {
  for (let i = 0; i < 28; i++) {
    const particle = document.createElement("span");

    particle.className = "particle";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDuration =
      (8 + Math.random() * 12) + "s";
    particle.style.animationDelay =
      (-Math.random() * 15) + "s";

    particlesContainer.appendChild(particle);
  }
}

// GOLDEN MOUSE GLOW
const glow = document.querySelector(".cursor-glow");

if (glow && window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("mousemove", event => {
    glow.style.opacity = "1";
    glow.style.left = event.clientX + "px";
    glow.style.top = event.clientY + "px";
  });
}

// FOOTER YEAR
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
