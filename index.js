// ===== Smooth Scroll for Navbar =====
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// ===== Typing Effect =====
const typingText = document.querySelector(".typing");
const text = "Front-End Web Developer"; // The text to type
let index = 0;

function typeEffect() {
  if (index < text.length) {
    typingText.textContent += text.charAt(index);
    index++;
    setTimeout(typeEffect, 100); // typing speed
  }
}
typingText.textContent = ""; // Clear before typing
typeEffect();

// ===== Responsive Navbar Toggle =====
const nav = document.querySelector("nav");

// Add toggle button dynamically
const toggleBtn = document.createElement("div");
toggleBtn.classList.add("nav-toggle");
toggleBtn.innerHTML = "☰"; // hamburger icon
document.body.insertBefore(toggleBtn, nav);

toggleBtn.addEventListener("click", () => {
  nav.classList.toggle("show");
});
