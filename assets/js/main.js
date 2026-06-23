// =========================
// THEME
// =========================

const root = document.documentElement;
const themeBtn = document.getElementById("themeBtn");

const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
  root.setAttribute("data-theme", savedTheme);

  if (themeBtn) {
    themeBtn.textContent =
      savedTheme === "dark" ? "☀️" : "🌙";
  }
}

if (themeBtn) {
  themeBtn.addEventListener("click", () => {

    const currentTheme =
      root.getAttribute("data-theme");

    const newTheme =
      currentTheme === "dark"
        ? "light"
        : "dark";

    root.setAttribute("data-theme", newTheme);

    localStorage.setItem(
      "theme",
      newTheme
    );

    themeBtn.textContent =
      newTheme === "dark"
        ? "☀️"
        : "🌙";
  });
}

// =========================
// MOBILE NAVIGATION
// =========================

const menuBtn =
  document.getElementById("menuBtn");

const navLinks =
  document.getElementById("navLinks");

if (menuBtn && navLinks) {

  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks
    .querySelectorAll("a")
    .forEach(link => {

      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
      });

    });

}

// =========================
// CLOSE MENU ON RESIZE
// =========================

window.addEventListener("resize", () => {

  if (
    window.innerWidth > 760 &&
    navLinks
  ) {
    navLinks.classList.remove("open");
  }

});

// =========================
// SCROLL TO TOP HELPER
// =========================

function scrollToTop() {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}

// =========================
// CURRENT YEAR
// =========================

const yearElements =
  document.querySelectorAll(".currentYear");

yearElements.forEach(element => {
  element.textContent =
    new Date().getFullYear();
});

// =========================
// GLOBAL INIT
// =========================

document.addEventListener(
  "DOMContentLoaded",
  () => {

    console.log(
      "mifu-dev initialized."
    );

  }
);