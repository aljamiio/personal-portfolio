
/* =========================================
   DEVELOPER CONSOLE ANIMATION
   Project: Personal Portfolio Website
   Purpose: Character-by-Character Code Typing
========================================= */


/* =========================================
   1. CONFIGURATION
========================================= */

const TYPING_SPEED = 45;
const LINE_PAUSE = 180;
const RESTART_PAUSE = 2200;
const INITIAL_DELAY = 800;
const RESUME_DELAY = 300;


/* =========================================
   2. MODULE STATE
========================================= */

let isInitialized = false;
let animationTimeout = null;


/* =========================================
   3. INITIALIZATION
========================================= */

export function initializeDeveloperConsole() {

    if (isInitialized) return;

    const consoleElement = document.querySelector(
        "#developer-console"
    );

    if (!consoleElement) return;

    const typingParts = consoleElement.querySelectorAll(
        ".console-typing-part"
    );

    if (!typingParts.length) return;

    isInitialized = true;

    const cursor = consoleElement.querySelector(
        ".console-cursor"
    );


    /* =========================================
       4. PRESERVE ORIGINAL CONTENT
    ========================================= */

    const codeParts = Array.from(typingParts).map((part) => {

        const originalText = part.textContent
            .replace(/^\s*\n[ \t]*/, "")
            .replace(/\n[ \t]*$/, "");

        part.textContent = "";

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


    /* =========================================
       5. REDUCED MOTION SUPPORT
    ========================================= */

    const motionQuery = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    function showCompleteCode() {

        codeParts.forEach(({ element, text }) => {

            element.textContent = text;

        });

        if (cursor) {
            cursor.hidden = true;
        }

    }


    if (motionQuery.matches) {

        showCompleteCode();

        return;

    }


    /* =========================================
       6. ANIMATION STATE
    ========================================= */

    let currentPart = 0;
    let currentCharacter = 0;

    let isPaused = false;
    let isCompleted = false;


    /* =========================================
       7. TIMER MANAGEMENT
    ========================================= */

    function clearAnimationTimeout() {

        if (animationTimeout !== null) {

            clearTimeout(animationTimeout);

            animationTimeout = null;

        }

    }


    function scheduleNextStep(
        delay,
        callback = typeNextCharacter
    ) {

        clearAnimationTimeout();

        if (isPaused || motionQuery.matches) return;

        animationTimeout = setTimeout(() => {

            animationTimeout = null;

            callback();

        }, delay);

    }


    /* =========================================
       8. TYPING ANIMATION
    ========================================= */

    function typeNextCharacter() {

        if (isPaused || motionQuery.matches) return;


        /* Check animation completion */

        if (currentPart >= codeParts.length) {

            isCompleted = true;

            if (cursor) {
                cursor.hidden = true;
            }

            // Restart animation after the pause.
            scheduleNextStep(
                RESTART_PAUSE,
                resetAnimation
            );

            return;

        }


        /* Get current typing part */

        const part = codeParts[currentPart];

        const character = part.text[currentCharacter];


        /* Type next character */

        part.element.textContent += character;

        currentCharacter++;


        /* Move to next part */

        if (currentCharacter >= part.text.length) {

            currentPart++;

            currentCharacter = 0;

            scheduleNextStep(LINE_PAUSE);

            return;

        }


        scheduleNextStep(TYPING_SPEED);

    }


    /* =========================================
       9. ANIMATION RESET
    ========================================= */

    function resetAnimation() {

        clearAnimationTimeout();

        codeParts.forEach(({ element }) => {

            element.textContent = "";

        });

        currentPart = 0;

        currentCharacter = 0;

        isCompleted = false;

        if (cursor) {
            cursor.hidden = false;
        }

        scheduleNextStep(500);

    }


    /* =========================================
       10. TAB VISIBILITY MANAGEMENT
    ========================================= */

    function handleVisibilityChange() {

        if (document.hidden) {

            isPaused = true;

            clearAnimationTimeout();

            return;

        }

        if (!isPaused) return;

        isPaused = false;

        if (isCompleted) {

            // Resume the restart countdown.
            scheduleNextStep(
                RESTART_PAUSE,
                resetAnimation
            );

        } else {

            scheduleNextStep(RESUME_DELAY);

        }

    }


    document.addEventListener(
        "visibilitychange",
        handleVisibilityChange
    );


    /* =========================================
       11. DYNAMIC REDUCED MOTION
    ========================================= */

    function handleMotionPreferenceChange(event) {

        if (event.matches) {

            clearAnimationTimeout();

            showCompleteCode();

            isPaused = true;

            return;

        }

        if (isPaused && !document.hidden) {

            isPaused = false;

            currentPart = 0;

            currentCharacter = 0;

            isCompleted = false;

            codeParts.forEach(({ element }) => {

                element.textContent = "";

            });

            if (cursor) {
                cursor.hidden = false;
            }

            scheduleNextStep(INITIAL_DELAY);

        }

    }


    if (typeof motionQuery.addEventListener === "function") {

        motionQuery.addEventListener(
            "change",
            handleMotionPreferenceChange
        );

    } else if (typeof motionQuery.addListener === "function") {

        motionQuery.addListener(
            "change",
            handleMotionPreferenceChange
        );

    }


    /* =========================================
       12. START ANIMATION
    ========================================= */

    scheduleNextStep(INITIAL_DELAY);

}
