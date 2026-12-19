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


// Account modal: interface only until a secure authentication provider is connected.
const authOverlay = document.getElementById("authOverlay");
const authClose = document.getElementById("authClose");
const authTitle = document.getElementById("authTitle");
const authDescription = document.getElementById("authDescription");
const signInForm = document.getElementById("signInForm");
const signUpForm = document.getElementById("signUpForm");
const authTabs = document.querySelectorAll("[data-auth-tab]");

function setAuthMode(mode) {
  const isSignup = mode === "signup";
  signInForm.hidden = isSignup;
  signUpForm.hidden = !isSignup;
  authTitle.textContent = isSignup ? "Create your account." : "Welcome back.";
  authDescription.textContent = isSignup
    ? "Join KNOX DIGITAL and create your account."
    : "Sign in to access your account.";
  authTabs.forEach(tab => tab.classList.toggle("active", tab.dataset.authTab === mode));
}

function openAuth(mode) {
  setAuthMode(mode);
  authOverlay.classList.add("open");
  authOverlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeAuth() {
  authOverlay.classList.remove("open");
  authOverlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-open-auth]").forEach(button => {
  button.addEventListener("click", () => openAuth(button.dataset.openAuth));
});
authTabs.forEach(tab => tab.addEventListener("click", () => setAuthMode(tab.dataset.authTab)));
authClose.addEventListener("click", closeAuth);
authOverlay.addEventListener("click", event => {
  if (event.target === authOverlay) closeAuth();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && authOverlay.classList.contains("open")) closeAuth();
});

signInForm.addEventListener("submit", event => {
  event.preventDefault();
  alert("Secure sign-in is not connected yet. Please do not enter a real password until account setup is complete.");
});
signUpForm.addEventListener("submit", event => {
  event.preventDefault();
  const password = document.getElementById("signUpPassword").value;
  const confirmation = document.getElementById("confirmPassword").value;
  if (password !== confirmation) {
    alert("The passwords do not match.");
    return;
  }
  alert("Secure registration is not connected yet. Please do not enter a real password until account setup is complete.");
});
