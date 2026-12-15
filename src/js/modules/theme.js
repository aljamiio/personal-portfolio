
/* =========================================
   THEME MANAGER
   Project: Personal Portfolio Website
   Purpose: Light & Dark Theme Management
   ========================================= */

const THEME_STORAGE_KEY = "portfolio-theme";

const THEMES = {
    LIGHT: "light",
    DARK: "dark"
};

const SYSTEM_THEME_QUERY = "(prefers-color-scheme: dark)";

/**
 * Get the user's preferred system theme.
 */
function getSystemTheme() {
    return window.matchMedia(SYSTEM_THEME_QUERY).matches
        ? THEMES.DARK
        : THEMES.LIGHT;
}

/**
 * Get saved theme from localStorage.
 */
function getSavedTheme() {
    try {
        const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);

        if (savedTheme === THEMES.LIGHT || savedTheme === THEMES.DARK) {
            return savedTheme;
        }
    } catch (error) {
        console.warn("Unable to access saved theme.", error);
    }

    return null;
}

/**
 * Apply theme to the document.
 */
function applyTheme(theme) {
    const selectedTheme =
        theme === THEMES.DARK ? THEMES.DARK : THEMES.LIGHT;

    document.documentElement.setAttribute("data-theme", selectedTheme);

    updateThemeButton(selectedTheme);
}

/**
 * Update theme toggle button.
 */
function updateThemeButton(theme) {
    const themeToggle = document.querySelector("#theme-toggle");

    if (!themeToggle) return;

    const isDark = theme === THEMES.DARK;

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );

    themeToggle.setAttribute("aria-pressed", String(isDark));

    const icon = themeToggle.querySelector(".theme-icon");

    if (icon) {
        icon.textContent = isDark ? "☀" : "☾";
    }
}

/**
 * Save theme preference.
 */
function saveTheme(theme) {
    try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
        console.warn("Unable to save theme preference.", error);
    }
}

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
 * Initialize theme manager.
 */
export function initializeTheme() {
    const initialTheme = getSavedTheme() || getSystemTheme();

    applyTheme(initialTheme);

    const themeToggle = document.querySelector("#theme-toggle");

    if (themeToggle) {
        themeToggle.addEventListener("click", toggleTheme);
    }

    window.matchMedia(SYSTEM_THEME_QUERY)
        .addEventListener("change", handleSystemThemeChange);
}
