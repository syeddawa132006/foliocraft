/* ==========================================================================
   ui.js - interface helpers shared by every page: theme toggle and toasts.
   This file is loaded in <head> so the saved theme is applied before the page
   is drawn. Otherwise dark mode users would see a white flash on each page.
   ========================================================================== */

const THEME_KEY = "foliocraft-theme";

/* ---------- Theme ---------- */

// Returns "light" or "dark": the saved choice if there is one, otherwise
// whatever the user's device prefers.
function getTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") {
      return saved;
    }
  } catch (error) {
    console.error("Could not read the theme:", error);
  }

  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  return prefersDark ? "dark" : "light";
}

// Sets data-theme on <html>. The CSS variables in style.css do the rest.
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
}

// Makes the navbar button switch the theme and remember the choice.
function initThemeToggle() {
  const button = document.getElementById("theme-toggle");
  if (!button) return;

  // The label names the mode the user will get by clicking
  function updateLabel() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    button.textContent = isDark ? "Light mode" : "Dark mode";
  }

  button.addEventListener("click", function () {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const newTheme = isDark ? "light" : "dark";

    applyTheme(newTheme);
    updateLabel();

    try {
      localStorage.setItem(THEME_KEY, newTheme);
    } catch (error) {
      console.error("Could not save the theme:", error);
    }
  });

  // Also runs when the user returns with the browser's Back button, in case the
  // theme was changed on another page
  window.addEventListener("pageshow", function () {
    applyTheme(getTheme());
    updateLabel();
  });

  updateLabel();
}

/* ---------- Toast messages ---------- */

const TOAST_ICONS = { success: "✓", error: "✕", warning: "!", info: "i" };

let toastTimer = null; // the countdown that hides the current toast

// Removes the current toast, if there is one.
function hideToast() {
  clearTimeout(toastTimer);
  const container = document.getElementById("toast-container");
  if (container) container.textContent = "";
}

// Shows a short message at the bottom of the screen. A new toast replaces the
// old one, so messages never pile up.
//   message     - text to show
//   type        - "success", "error", "warning" or "info"
//   actionLabel - optional button text, for example "Undo"
//   onAction    - optional function to run when that button is clicked
// Example: showToast("Project deleted", "success", "Undo", restoreProject);
function showToast(message, type, actionLabel, onAction) {
  hideToast();

  if (!TOAST_ICONS[type]) type = "info";

  const toast = document.createElement("div");
  toast.className = "toast toast-" + type;

  // An icon as well as a colour helps users who cannot tell colours apart
  const icon = document.createElement("span");
  icon.className = "toast-icon";
  icon.textContent = TOAST_ICONS[type];
  icon.setAttribute("aria-hidden", "true");
  toast.appendChild(icon);

  // textContent (not innerHTML) means typed HTML is shown as text, never run
  const text = document.createElement("span");
  text.className = "toast-message";
  text.textContent = message;
  toast.appendChild(text);

  const hasAction = Boolean(actionLabel && onAction);
  if (hasAction) {
    const actionButton = document.createElement("button");
    actionButton.type = "button";
    actionButton.className = "toast-action";
    actionButton.textContent = actionLabel;
    actionButton.addEventListener("click", function () {
      hideToast(); // hide first, because onAction may show its own toast
      onAction();
    });
    toast.appendChild(actionButton);
  }

  const closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.className = "toast-close";
  closeButton.textContent = "✕";
  closeButton.setAttribute("aria-label", "Close message");
  closeButton.addEventListener("click", hideToast);
  toast.appendChild(closeButton);

  // Give more time when there is a button to click or an error to read
  const duration = hasAction || type === "error" ? 8000 : 4000;

  function startTimer() {
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, duration);
  }

  function pauseTimer() {
    clearTimeout(toastTimer);
  }

  // Do not hide the toast while the user is pointing at it or tabbing in it
  toast.addEventListener("mouseenter", pauseTimer);
  toast.addEventListener("mouseleave", startTimer);
  toast.addEventListener("focusin", pauseTimer);
  toast.addEventListener("focusout", startTimer);

  document.getElementById("toast-container").appendChild(toast);
  startTimer();
}

// Adds the empty box that toasts appear in. It exists from the start because
// screen readers only announce changes inside a region they already know about.
function createToastContainer() {
  const container = document.createElement("div");
  container.id = "toast-container";
  container.className = "toast-container";
  container.setAttribute("role", "status");
  document.body.appendChild(container);
}

/* ---------- Start up ---------- */

applyTheme(getTheme()); // runs at once, before the page is drawn

// The rest needs the page's HTML, so wait until it has been read
document.addEventListener("DOMContentLoaded", function () {
  createToastContainer();
  initThemeToggle();
});
