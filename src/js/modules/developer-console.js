
/* =========================================
   DEVELOPER CONSOLE ANIMATION
   Project: Personal Portfolio Website
   Purpose: Character-by-Character Code Typing
========================================= */

/**
 * Initialize developer console typing animation.
 */
export function initializeDeveloperConsole() {

    const consoleElement = document.querySelector("#developer-console");

    // Stop if developer console does not exist.
    if (!consoleElement) return;

    const typingParts = consoleElement.querySelectorAll(
        ".console-typing-part"
    );

    if (!typingParts.length) return;

    const cursor = consoleElement.querySelector(".console-cursor");

    // Preserve original code content.
    const codeParts = Array.from(typingParts).map((part) => {
        const originalText = part.textContent
            .replace(/^\s*\n[ \t]*/, "")
            .replace(/\n[ \t]*$/, "");

        part.textContent = "";

        // Remove formatting whitespace between code spans.
        Array.from(part.parentElement.childNodes).forEach((node) => {
            if (
                node.nodeType === Node.TEXT_NODE &&
                !node.textContent.trim()
            ) {
                node.remove();
            }
        });

        return {
            element: part,
            text: originalText
        };
    });

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // Display complete code without animation when reduced motion is enabled.
    if (prefersReducedMotion) {
        codeParts.forEach(({ element, text }) => {
            element.textContent = text;
        });

        if (cursor) cursor.hidden = true;

        return;
    }

    const typingSpeed = 45;
    const linePause = 180;
    const restartPause = 2200;

    let currentPart = 0;
    let currentCharacter = 0;
    let timeoutId = null;

    /**
     * Type the next character.
     */
    function typeNextCharacter() {

        if (currentPart >= codeParts.length) {
            timeoutId = setTimeout(resetAnimation, restartPause);
            return;
        }

        const part = codeParts[currentPart];

        part.element.textContent += part.text[currentCharacter];

        currentCharacter++;

        if (currentCharacter >= part.text.length) {

            currentPart++;
            currentCharacter = 0;

            timeoutId = setTimeout(
                typeNextCharacter,
                linePause
            );

            return;
        }

        timeoutId = setTimeout(
            typeNextCharacter,
            typingSpeed
        );
    }

    /**
     * Restart the typing animation.
     */
    function resetAnimation() {

        codeParts.forEach(({ element }) => {
            element.textContent = "";
        });

        currentPart = 0;
        currentCharacter = 0;

        timeoutId = setTimeout(typeNextCharacter, 500);
    }

    /**
     * Pause animation when the browser tab is hidden.
     */
    document.addEventListener("visibilitychange", () => {

        if (document.hidden) {
            clearTimeout(timeoutId);
            return;
        }

        if (currentPart < codeParts.length) {
            timeoutId = setTimeout(typeNextCharacter, 300);
        }

    });

    // Start animation.
    timeoutId = setTimeout(typeNextCharacter, 800);
}
