// Navigation, active section, theme preference, and copyright year.
// All personal details and project information are edited in index.html.
const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector("#nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
const closeMenu = () => {
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
  menu.setAttribute("aria-label", "Open navigation");
};
menu.addEventListener("click", () => {
  if (nav.classList.contains("open")) closeMenu();
  else {
    nav.classList.add("open");
    menu.setAttribute("aria-expanded", "true");
    menu.setAttribute("aria-label", "Close navigation");
  }
});
navLinks.forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    closeMenu();
    menu.focus();
  }
});
window.addEventListener("resize", () => {
  if (window.innerWidth > 740) closeMenu();
});

const themeButton = document.querySelector(".theme-toggle");
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButton.querySelector("span").textContent = theme === "dark" ? "☀" : "☾";
  themeButton.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
}
let savedTheme;
try { savedTheme = localStorage.getItem("portfolio-theme"); } catch {}
setTheme(savedTheme === "dark" ? "dark" : "light");
themeButton.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(next);
  try { localStorage.setItem("portfolio-theme", next); } catch {}
});

// Highlight the relevant section as readers scroll.
const sections = [...document.querySelectorAll("main section[id]")];
function updateActiveSection() {
  const offset = window.scrollY + Math.min(180, window.innerHeight / 3);
  let active = sections[0].id;
  sections.forEach(section => {
    if (section.offsetTop <= offset) active = section.id;
  });
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
    active = sections[sections.length - 1].id;
  }
  navLinks.forEach(link => {
    const current = link.getAttribute("href") === "#" + active;
    link.classList.toggle("current", current);
    if (current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", updateActiveSection, { passive: true });
window.addEventListener("resize", updateActiveSection);
updateActiveSection();

// An unset URL remains visibly disabled instead of linking to a fake website.
document.querySelectorAll(".configurable-link").forEach(link => {
  const href = link.getAttribute("href")?.trim();
  if (!href || href === "#" || !/^(https?:\/\/|mailto:)/i.test(href)) {
    link.removeAttribute("href");
    link.setAttribute("aria-disabled", "true");
    link.setAttribute("title", "Add your real URL in index.html");
    link.addEventListener("click", event => event.preventDefault());
  } else {
    link.removeAttribute("aria-disabled");
    link.removeAttribute("title");
  }
});
document.querySelector("#year").textContent = new Date().getFullYear();
