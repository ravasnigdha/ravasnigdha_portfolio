
// Mobile navigation menu
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuButton.innerHTML = isOpen
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation menu");
      menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
  });
}


// Automatically update footer year
const yearElement = document.getElementById("current-year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// Certificate lightbox - works for all five certificates
const lightbox = document.getElementById("certificate-lightbox");
const lightboxImage = lightbox?.querySelector("img");
const closeCertificate = document.getElementById("certificate-close");

const certificateLinks = document.querySelectorAll(".certificate-preview");

let previousActiveElement = null;


// Open selected certificate
certificateLinks.forEach((certificate) => {
  certificate.addEventListener("click", (event) => {
    event.preventDefault();

    const image = certificate.querySelector("img");

    if (!lightbox || !lightboxImage || !image) return;

    previousActiveElement = certificate;

    lightboxImage.src = certificate.href;
    lightboxImage.alt = image.alt;

    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    closeCertificate?.focus();
  });
});


// Close certificate lightbox
function hideCertificate() {
  if (!lightbox) return;

  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";

  if (previousActiveElement) {
    previousActiveElement.focus();
  }
}

closeCertificate?.addEventListener("click", hideCertificate);


// Close when clicking outside the certificate
lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    hideCertificate();
  }
});


// Close using Escape key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox?.classList.contains("open")) {
    hideCertificate();
  }
});


// Highlight navigation link for the section currently in view
const sections = document.querySelectorAll("main section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navAnchors.forEach((anchor) => {
          anchor.classList.toggle(
            "active",
            anchor.getAttribute("href") === `#${entry.target.id}`
          );
        });
      }
    });
  }, {
    rootMargin: "-35% 0px -55% 0px"
  });

  sections.forEach((section) => observer.observe(section));
}
