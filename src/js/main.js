
/* =========================================
   MAIN JAVASCRIPT
   Project: Personal Portfolio Website
   Purpose: Application Entry Point
   ========================================= */

"use strict";

/**
 * Application Configuration
 */
const APP_CONFIG = {
  name: "Personal Portfolio",
  version: "1.0.0",
  themeStorageKey: "portfolio-theme",
};


/**
 * Theme Management
 */

/**
 * Get the preferred theme.
 * Priority:
 * 1. Previously saved user preference
 * 2. Operating system preference
 * 3. Light theme as fallback
 */
function getPreferredTheme() {
  try {
    const savedTheme = localStorage.getItem(
      APP_CONFIG.themeStorageKey
    );

    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }
  } catch (error) {
    console.warn("Theme preference could not be accessed.", error);
  }

  const prefersDark = window.matchMedia(
    "(prefers-color-scheme: dark)"
  ).matches;

  return prefersDark ? "dark" : "light";
}


/**
 * Apply theme to the document.
 */
function applyTheme(theme) {
  const validTheme = theme === "dark" ? "dark" : "light";

  document.documentElement.setAttribute(
    "data-theme",
    validTheme
  );

  document.documentElement.style.colorScheme = validTheme;
}


/**
 * Save user's theme preference.
 */
function saveThemePreference(theme) {
  if (theme !== "light" && theme !== "dark") {
    return;
  }

  try {
    localStorage.setItem(
      APP_CONFIG.themeStorageKey,
      theme
    );
  } catch (error) {
    console.warn("Theme preference could not be saved.", error);
  }
}


/**
 * Initialize theme.
 */
function initializeTheme() {
  const preferredTheme = getPreferredTheme();

  applyTheme(preferredTheme);
}


/**
 * Application Initialization
 */
function initializeApp() {
  initializeTheme();

  console.info(
    `${APP_CONFIG.name} v${APP_CONFIG.version} initialized successfully.`
  );
}


/**
 * DOM Ready Handler
 */
if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initializeApp,
    { once: true }
  );
} else {
  initializeApp();
}
