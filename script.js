"use strict";

const root = document.documentElement;
let savedTheme = null;

try {
  savedTheme = localStorage.getItem("theme");
} catch (error) {
  savedTheme = null;
}

root.dataset.theme = savedTheme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

document.querySelectorAll(".theme-toggle").forEach((toggle) => {
  toggle.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("theme", root.dataset.theme);
    } catch (error) {
      // The theme still works for this visit if storage is unavailable.
    }
  });
});

document.querySelectorAll(".read-more-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const entry = button.closest(".project-entry");
    const expanded = entry.classList.toggle("expanded");
    button.setAttribute("aria-expanded", String(expanded));
  });
});

document.querySelectorAll("[data-current-year]").forEach((year) => {
  year.textContent = new Date().getFullYear();
});
