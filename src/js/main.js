
/* =========================================
   MAIN JAVASCRIPT
   Project: Personal Portfolio Website
   Purpose: Application Entry Point
   ========================================= */

"use strict";


/**
 * Import Application Modules
 */
import { initializeSkills } from "./skills.js";


/**
 * Application Configuration
 */
const APP_CONFIG = {
    name: "Personal Portfolio",
    version: "1.0.0",
    themeStorageKey: "portfolio-theme",
};


/* =========================================
   1. THEME MANAGEMENT
   ========================================= */

/**
 * Get the preferred theme.
 *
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

        console.warn(
            "Theme preference could not be accessed.",
            error
        );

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

    updateThemeToggleUI(validTheme);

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

        console.warn(
            "Theme preference could not be saved.",
            error
        );

    }

}


/**
 * Update theme toggle appearance and accessibility.
 */
function updateThemeToggleUI(theme) {

    const themeToggle = document.getElementById("theme-toggle");

    if (!themeToggle) {
        return;
    }

    const themeIcon = themeToggle.querySelector(".theme-icon");

    const isDark = theme === "dark";

    const label = isDark
        ? "Switch to light theme"
        : "Switch to dark theme";

    themeToggle.setAttribute("aria-label", label);

    themeToggle.setAttribute("title", label);

    themeToggle.setAttribute(
        "aria-pressed",
        String(isDark)
    );

    if (themeIcon) {

        themeIcon.textContent = isDark ? "☀" : "☾";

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
 * Initialize theme toggle interaction.
 */
function initializeThemeToggle() {

    const themeToggle = document.getElementById("theme-toggle");

    if (!themeToggle) {
        return;
    }

    themeToggle.addEventListener("click", () => {

        const currentTheme = document.documentElement.getAttribute(
            "data-theme"
        );

        const nextTheme = currentTheme === "dark"
            ? "light"
            : "dark";

        applyTheme(nextTheme);

        saveThemePreference(nextTheme);

    });

}


/* =========================================
   2. NAVIGATION MANAGEMENT
   ========================================= */

/**
 * Close mobile navigation menu.
 *
 * @param {boolean} returnFocus
 */
function closeMobileMenu(returnFocus = false) {

    const navigation = document.querySelector(".main-navigation");

    const menuToggle = document.getElementById("menu-toggle");

    if (!navigation || !menuToggle) {
        return;
    }

    navigation.classList.remove("is-menu-open");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute(
        "aria-label",
        "Open navigation menu"
    );

    if (returnFocus) {

        menuToggle.focus();

    }

}


/**
 * Initialize responsive navigation interactions.
 */
function initializeNavigation() {

    const navigation = document.querySelector(".main-navigation");

    const menuToggle = document.getElementById("menu-toggle");

    const navLinks = document.querySelectorAll(
        ".nav-list a"
    );

    if (!navigation || !menuToggle) {
        return;
    }


    // Toggle mobile navigation menu
    menuToggle.addEventListener("click", () => {

        const isExpanded = menuToggle.getAttribute(
            "aria-expanded"
        ) === "true";

        const shouldOpen = !isExpanded;

        navigation.classList.toggle(
            "is-menu-open",
            shouldOpen
        );

        menuToggle.setAttribute(
            "aria-expanded",
            String(shouldOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            shouldOpen
                ? "Close navigation menu"
                : "Open navigation menu"
        );

    });


    // Close menu after selecting a navigation link
    navLinks.forEach((link) => {

        link.addEventListener("click", () => {

            closeMobileMenu();

        });

    });


    // Close menu using Escape key
    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            const isExpanded = menuToggle.getAttribute(
                "aria-expanded"
            ) === "true";

            if (isExpanded) {

                closeMobileMenu(true);

            }

        }

    });

}


/* =========================================
   3. FOOTER MANAGEMENT
   ========================================= */

/**
 * Update copyright year automatically.
 */
function initializeFooter() {

    const yearElement = document.getElementById("current-year");

    if (!yearElement) {
        return;
    }

    yearElement.textContent = new Date().getFullYear();

}


/* =========================================
   4. APPLICATION INITIALIZATION
   ========================================= */

/**
 * Initialize all application features.
 */
async function initializeApp() {

    // Initialize Theme
    initializeTheme();

    initializeThemeToggle();


    // Initialize Navigation
    initializeNavigation();


    // Initialize Footer
    initializeFooter();


    // Initialize Skills Section
    await initializeSkills();


    console.info(
        `${APP_CONFIG.name} v${APP_CONFIG.version} initialized successfully.`
    );

}


/* =========================================
   5. DOM READY HANDLER
   ========================================= */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeApp,
        { once: true }
    );

} else {

    initializeApp();

}
