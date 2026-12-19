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

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  const whatsappMessage =
    `Hello KNOX DIGITAL!\n\nName: ${name}\nEmail: ${email}\nService: ${service}\n\nProject details:\n${message}`;

  const whatsappURL =
    `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  window.open(whatsappURL, "_blank", "noopener,noreferrer");
});


// Firebase Authentication for KNOX DIGITAL
const firebaseConfig = {
  apiKey: "AIzaSyCJG8-uW9CX55nx1hsFJiXq2p45mvKNXt8",
  authDomain: "coffee-spark-ai-barista-395ec.firebaseapp.com",
  projectId: "coffee-spark-ai-barista-395ec",
  storageBucket: "coffee-spark-ai-barista-395ec.firebasestorage.app",
  messagingSenderId: "1024811989357",
  appId: "1:1024811989357:web:710485c71fa8839efec264"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

const authOverlay = document.getElementById("authOverlay");
const authClose = document.getElementById("authClose");
const authTitle = document.getElementById("authTitle");
const authDescription = document.getElementById("authDescription");
const authStatus = document.getElementById("authStatus");
const signInForm = document.getElementById("signInForm");
const signUpForm = document.getElementById("signUpForm");
const signOutButton = document.getElementById("signOutButton");
const authTabs = document.querySelectorAll("[data-auth-tab]");
const authOpenButtons = document.querySelectorAll("[data-open-auth]");

function showAuthStatus(message, isError = false) {
  authStatus.textContent = message;
  authStatus.style.color = isError ? "#ff9b9b" : "#9bd4ff";
}

function setAuthMode(mode) {
  const isSignup = mode === "signup";
  signInForm.hidden = isSignup;
  signUpForm.hidden = !isSignup;
  authTitle.textContent = isSignup ? "Create your account." : "Welcome back.";
  authDescription.textContent = isSignup
    ? "Join KNOX DIGITAL and create your account."
    : "Sign in to access your account.";
  authTabs.forEach(tab => tab.classList.toggle("active", tab.dataset.authTab === mode));
  showAuthStatus("Create an account or sign in securely.");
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

authOpenButtons.forEach(button => {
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

function friendlyAuthError(error) {
  const messages = {
    "auth/email-already-in-use": "That email already has an account. Please sign in instead.",
    "auth/invalid-email": "Please enter a valid email address.",
    "auth/weak-password": "Choose a stronger password with at least 6 characters.",
    "auth/user-not-found": "No account was found with that email.",
    "auth/wrong-password": "The password is incorrect. Please try again.",
    "auth/invalid-credential": "The email or password is incorrect.",
    "auth/too-many-requests": "Too many attempts. Please wait a little and try again.",
    "auth/network-request-failed": "Network error. Check your internet connection and try again.",
    "auth/operation-not-allowed": "Email/Password sign-in is not enabled in Firebase Authentication."
  };
  return messages[error.code] || error.message || "Something went wrong. Please try again.";
}

signInForm.addEventListener("submit", async event => {
  event.preventDefault();
  const email = document.getElementById("signInEmail").value.trim();
  const password = document.getElementById("signInPassword").value;
  const submit = signInForm.querySelector('button[type="submit"]');
  submit.disabled = true;
  submit.textContent = "Signing in...";
  try {
    await auth.signInWithEmailAndPassword(email, password);
    signInForm.reset();
    closeAuth();
  } catch (error) {
    showAuthStatus(friendlyAuthError(error), true);
  } finally {
    submit.disabled = false;
    submit.textContent = "Sign In ↗";
  }
});

signUpForm.addEventListener("submit", async event => {
  event.preventDefault();
  const name = document.getElementById("signUpName").value.trim();
  const email = document.getElementById("signUpEmail").value.trim();
  const password = document.getElementById("signUpPassword").value;
  const confirmation = document.getElementById("confirmPassword").value;
  if (password !== confirmation) {
    showAuthStatus("The passwords do not match.", true);
    return;
  }
  if (password.length < 6) {
    showAuthStatus("Your password must contain at least 6 characters.", true);
    return;
  }
  const submit = signUpForm.querySelector('button[type="submit"]');
  submit.disabled = true;
  submit.textContent = "Creating account...";
  try {
    const credential = await auth.createUserWithEmailAndPassword(email, password);
    await credential.user.updateProfile({ displayName: name });
    signUpForm.reset();
    closeAuth();
  } catch (error) {
    showAuthStatus(friendlyAuthError(error), true);
  } finally {
    submit.disabled = false;
    submit.textContent = "Create Account ↗";
  }
});

signOutButton.addEventListener("click", async () => {
  try {
    await auth.signOut();
    alert("You have signed out.");
  } catch (error) {
    alert(friendlyAuthError(error));
  }
});

auth.onAuthStateChanged(user => {
  authOpenButtons.forEach(button => { button.hidden = Boolean(user); });
  if (user) closeAuth();
  signOutButton.hidden = !user;
  if (user) {
    authDescription.textContent = "Signed in as " + (user.displayName || user.email);
    showAuthStatus("Your KNOX DIGITAL account is active.");
  } else {
    authDescription.textContent = "Sign in to access your account.";
    openAuth("signup");
  }
});
