
// Mobile Navigation
const menu = document.querySelector(".menu");
const navLinks = document.querySelector("nav ul");

if (menu && navLinks) {
  menu.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

// Automatic Copyright Year
const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

// Scroll Reveal Animation
const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

cards.forEach((card) => {
  card.classList.add("reveal");
  observer.observe(card);
});
