
// =====================================
// KNOX DIGITAL - WEBSITE CONFIGURATION
// =====================================

const CONFIG = {
  whatsappNumber: "234XXXXXXXXXX",
  email: "your-email@example.com"
};

// Navigation menu
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
  navigation.classList.toggle("active");
  menuToggle.textContent = navigation.classList.contains("active")
    ? "✕"
    : "☰";
});

// Close menu after selecting a link
navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("active");
    menuToggle.textContent = "☰";
  });
});

// Automatic copyright year
document.getElementById("year").textContent =
  new Date().getFullYear();

// Display business email
document.getElementById("emailDisplay").textContent = CONFIG.email;

// Contact form
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !service || !message) {
    alert("Please complete all fields.");
    return;
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  if (!/^234\d{10}$/.test(CONFIG.whatsappNumber)) {
    alert("The website owner needs to configure the WhatsApp number first.");
    return;
  }

  const whatsappMessage =
    `Hello KNOX DIGITAL!\n\n` +
    `Name: ${name}\n` +
    `Email: ${email}\n` +
    `Service: ${service}\n\n` +
    `Project details:\n${message}`;

  const whatsappURL =
    `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  window.open(whatsappURL, "_blank", "noopener,noreferrer");
});
