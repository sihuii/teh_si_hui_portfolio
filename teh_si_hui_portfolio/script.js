// Mobile navigation
const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
  });
}

// Reveal sections gently as they enter the screen.
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

// Add a loaded class for a subtle image entrance and report missing image paths.
document.querySelectorAll(".profile-photo, .network-project-image img").forEach((img) => {
  img.addEventListener("load", () => img.classList.add("image-loaded"));
  img.addEventListener("error", () => {
    console.warn(`Portfolio image could not be loaded: ${img.getAttribute("src")}`);
    img.closest(".profile-photo-frame, .network-project-image")?.classList.add("image-missing");
  });
  if (img.complete && img.naturalWidth > 0) img.classList.add("image-loaded");
});

// Keep the footer year up to date.
const yearNow = document.querySelector("#yearNow");
if (yearNow) yearNow.textContent = new Date().getFullYear();
