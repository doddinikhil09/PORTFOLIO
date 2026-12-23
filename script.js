// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", navLinks.classList.contains("active"));
});

navItems.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.addEventListener("click", event => {
  if (!navLinks.contains(event.target) && !menuToggle.contains(event.target)) {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

// Current year
document.getElementById("currentYear").textContent = new Date().getFullYear();

// Back to top
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("show", window.scrollY > 400);
});
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Reveal elements as they enter the viewport
const revealElements = document.querySelectorAll(
  ".section-heading, .about-content, .skill-card, .project-card, " +
  ".timeline-item, .achievement-box, .certification-card, .contact-container"
);
revealElements.forEach(element => element.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, instance) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        instance.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach(element => observer.observe(element));
} else {
  revealElements.forEach(element => element.classList.add("visible"));
}

// Active navigation link
const sections = document.querySelectorAll("main section[id]");
window.addEventListener("scroll", () => {
  let currentSection = "";
  sections.forEach(section => {
    const top = section.offsetTop - 150;
    if (window.scrollY >= top && window.scrollY < top + section.offsetHeight) {
      currentSection = section.id;
    }
  });
  navItems.forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + currentSection);
  });
});

// Contact form: opens the visitor's default email app (no backend required)
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    formMessage.textContent = "Please fill in all fields.";
    return;
  }

  const subject = encodeURIComponent("Portfolio Contact - " + name);
  const body = encodeURIComponent(
    "Hello Nikhil,\n\nName: " + name +
    "\nEmail: " + email + "\n\nMessage:\n" + message
  );

  formMessage.textContent = "Opening your email application...";
  window.location.href =
    "mailto:dnikhil9496@gmail.com?subject=" + subject + "&body=" + body;
});

// Hero entrance animation
window.addEventListener("load", () => {
  const heroContent = document.querySelector(".hero-content");
  const heroImage = document.querySelector(".hero-image");

  [heroContent, heroImage].forEach(element => {
    if (!element) return;
    element.style.opacity = "0";
    element.style.transform = "translateY(25px)";
    element.style.transition = "opacity .8s ease, transform .8s ease";
  });

  requestAnimationFrame(() => {
    [heroContent, heroImage].forEach(element => {
      if (!element) return;
      element.style.opacity = "1";
      element.style.transform = "translateY(0)";
    });
  });
});
