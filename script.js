/* ── Mobile menu ─────────────────────────────────────── */
const menu = document.querySelector(".menu");
const nav  = document.querySelector(".nav nav");

const closeMenu = () => {
  nav?.classList.remove("open");
  menu?.setAttribute("aria-expanded", "false");
};

menu?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav nav a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});

document.addEventListener("click", (e) => {
  if (!nav?.classList.contains("open")) return;
  if (!e.target.closest(".nav")) closeMenu();
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 900) closeMenu();
});

/* ── Nav scroll shadow ───────────────────────────────── */
const header = document.querySelector(".nav");
const onScroll = () => {
  header?.classList.toggle("scrolled", window.scrollY > 8);
};
window.addEventListener("scroll", onScroll, { passive: true });

/* ── Footer year ─────────────────────────────────────── */
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
