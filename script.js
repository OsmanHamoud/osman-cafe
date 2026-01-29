// Mobile menu toggle
const menuBtn = document.getElementById("menuBtn");
const mobileNav = document.getElementById("mobileNav");
const menuIcon = document.getElementById("menuIcon");

if (menuBtn && mobileNav && menuIcon) {
  menuBtn.addEventListener("click", () => {
    mobileNav.classList.toggle("hidden");

    const isOpen = !mobileNav.classList.contains("hidden");
    menuIcon.innerHTML = isOpen
      ? '<path d="M6 6l12 12M6 18L18 6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>'
      : '<path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>';
  });
}

// Close mobile menu when clicking a link
document.querySelectorAll("#mobileNav a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.classList.add("hidden");
    menuIcon.innerHTML =
      '<path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>';
  });
});

// Contact form (demo)
const form = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

if (form && formNote) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    form.reset();
    formNote.classList.remove("hidden");

    setTimeout(() => {
      formNote.classList.add("hidden");
    }, 3000);
  });
}

// Current year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
