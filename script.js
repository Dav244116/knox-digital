// =====================================
// KNOX DIGITAL - WEBSITE CONFIGURATION
// =====================================

const CONFIG = {
  whatsappNumber: "2348155033420",
  email: "knoxthegreat44@gmail.com"
};

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("active");
  menuToggle.textContent = isOpen ? "✕" : "☰";
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("active");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Copyright year and contact email
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("emailDisplay").textContent = CONFIG.email;

// Header depth effect while scrolling
const header = document.querySelector(".header");
const updateHeader = () => header.classList.toggle("scrolled", window.scrollY > 20);
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

// Smooth reveal animations as sections enter the viewport
const revealTargets = document.querySelectorAll(
  ".section-label, .about-grid > *, .section-heading, .service-card, .project-card, .cta-content, .contact-grid > *"
);
revealTargets.forEach(element => element.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  revealTargets.forEach(element => revealObserver.observe(element));
} else {
  revealTargets.forEach(element => element.classList.add("is-visible"));
}

// Contact form opens a prepared WhatsApp enquiry
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !service || !message) {
    alert("Please complete all fields.");
    return;
  }

  if (!/^\\S+@\\S+\\.\\S+$/.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  const whatsappMessage =
    `Hello KNOX DIGITAL!\\n\\nName: ${name}\\nEmail: ${email}\\nService: ${service}\\n\\nProject details:\\n${message}`;

  const whatsappURL =
    `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  window.open(whatsappURL, "_blank", "noopener,noreferrer");
});
