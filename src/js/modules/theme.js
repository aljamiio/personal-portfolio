/* =========================================
   THEME MANAGER
   Project: Personal Portfolio Website
   Purpose: Light & Dark Theme Management
========================================= */


/* =========================================
   1. THEME CONFIGURATION
========================================= */

const THEME_STORAGE_KEY = "portfolio-theme";

const THEMES = {
    LIGHT: "light",
    DARK: "dark"
};

const SYSTEM_THEME_QUERY = "(prefers-color-scheme: dark)";

let isInitialized = false;


/* =========================================
   2. SYSTEM THEME DETECTION
========================================= */


/**
 * Get the user's preferred system theme.
 */
function getSystemTheme() {

    if (!window.matchMedia) {
        return THEMES.LIGHT;
    }

    return window.matchMedia(SYSTEM_THEME_QUERY).matches
        ? THEMES.DARK
        : THEMES.LIGHT;

}


/* =========================================
   3. THEME STORAGE
========================================= */


/**
 * Get saved theme from localStorage.
 */
function getSavedTheme() {

    try {

        const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);

        if (
            savedTheme === THEMES.LIGHT ||
            savedTheme === THEMES.DARK
        ) {
            return savedTheme;
        }

    } catch (error) {

        console.warn(
            "[Theme] Unable to access saved theme.",
            error
        );

    }

    return null;

}


/**
 * Save theme preference.
 */
function saveTheme(theme) {

    try {

        localStorage.setItem(THEME_STORAGE_KEY, theme);

    } catch (error) {

        console.warn(
            "[Theme] Unable to save theme preference.",
            error
        );

    }

}


/* =========================================
   4. THEME APPLICATION
========================================= */


/**
 * Apply theme to the document.
 */
function applyTheme(theme) {

    const selectedTheme =
        theme === THEMES.DARK
            ? THEMES.DARK
            : THEMES.LIGHT;

    document.documentElement.setAttribute(
        "data-theme",
        selectedTheme
    );

    updateThemeButton(selectedTheme);

}


/* =========================================
   5. THEME BUTTON
========================================= */


/**
 * Update theme toggle button.
 */
function updateThemeButton(theme) {

    const themeToggle = document.querySelector("#theme-toggle");

    if (!themeToggle) return;

    const isDark = theme === THEMES.DARK;

    themeToggle.setAttribute(
        "aria-label",
        isDark
            ? "Switch to light mode"
            : "Switch to dark mode"
    );

    themeToggle.setAttribute(
        "aria-pressed",
        String(isDark)
    );

    const icon = themeToggle.querySelector(".theme-icon");

    if (icon) {

        icon.textContent = isDark ? "☀" : "☾";

    }

}


/* =========================================
   6. THEME TOGGLE
========================================= */


/**
 * Toggle between light and dark themes.
 */
function toggleTheme() {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const nextTheme =
        currentTheme === THEMES.DARK
            ? THEMES.LIGHT
            : THEMES.DARK;

    applyTheme(nextTheme);

    saveTheme(nextTheme);

}


/* =========================================
   7. SYSTEM THEME CHANGE HANDLER
========================================= */


/**
 * Handle system theme changes.
 */
function handleSystemThemeChange(event) {

    const savedTheme = getSavedTheme();

    // Respect manually selected themes.
    if (savedTheme) return;

    const systemTheme = event.matches
        ? THEMES.DARK
        : THEMES.LIGHT;

    applyTheme(systemTheme);

}


/**
 * Register system theme change listener.
 */
function registerSystemThemeListener() {

    if (!window.matchMedia) return;

    const mediaQuery = window.matchMedia(SYSTEM_THEME_QUERY);

    // Modern browsers.
    if (typeof mediaQuery.addEventListener === "function") {

        mediaQuery.addEventListener(
            "change",
            handleSystemThemeChange
        );

    }

    // Older browser compatibility.
    else if (typeof mediaQuery.addListener === "function") {

        mediaQuery.addListener(handleSystemThemeChange);

    }

}


/* =========================================
   8. THEME INITIALIZATION
========================================= */


/**
 * Initialize theme manager.
 */
export function initializeTheme() {

    // Prevent duplicate initialization.
    if (isInitialized) return;

    isInitialized = true;


    /* Determine initial theme */

    const initialTheme =
        getSavedTheme() || getSystemTheme();


    /* Apply initial theme */

    applyTheme(initialTheme);


    /* Register theme toggle */

    const themeToggle = document.querySelector("#theme-toggle");

    if (themeToggle) {

        themeToggle.addEventListener(
            "click",
            toggleTheme
        );

    }


    /* Register system theme listener */

    registerSystemThemeListener();

}