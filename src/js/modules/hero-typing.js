
/* =========================================
   HERO TYPING ANIMATION
   Project: Personal Portfolio Website
   Purpose: Animated Hero Name
========================================= */


/* =========================================
   1. CONFIGURATION
========================================= */

const TYPING_SPEED = 110;
const DELETING_SPEED = 65;
const HOLD_DURATION = 1800;
const RESTART_PAUSE = 500;
const INITIAL_DELAY = 500;


/* =========================================
   2. INITIALIZATION
========================================= */

let isInitialized = false;

export function initializeHeroTyping() {

    if (isInitialized) return;

    const typingElement = document.querySelector(
        "#hero-typing-text"
    );

    if (!typingElement) return;

    isInitialized = true;

    const fullText = "Md. Jubayer Al Jami";

    const motionQuery = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* =========================================
       3. REDUCED MOTION SUPPORT
    ========================================= */

    if (motionQuery.matches) {

        typingElement.textContent = fullText;

        return;

    }


    /* =========================================
       4. ANIMATION STATE
    ========================================= */

    let currentIndex = 0;
    let isPaused = false;
    let animationTimeout = null;


    /* =========================================
       5. TIMER MANAGEMENT
    ========================================= */

    function clearAnimationTimeout() {

        if (animationTimeout !== null) {

            clearTimeout(animationTimeout);

            animationTimeout = null;

        }

    }


    function scheduleNextStep(callback, delay) {

        clearAnimationTimeout();

        if (isPaused || motionQuery.matches) return;

        animationTimeout = setTimeout(() => {

            animationTimeout = null;

            callback();

        }, delay);

    }


    /* =========================================
       6. TYPING ANIMATION
    ========================================= */

    function typeCharacter() {

        if (isPaused) return;

        if (currentIndex < fullText.length) {

            currentIndex++;

            typingElement.textContent = fullText.slice(
                0,
                currentIndex
            );

            scheduleNextStep(
                typeCharacter,
                TYPING_SPEED
            );

            return;

        }

        scheduleNextStep(
            deleteCharacter,
            HOLD_DURATION
        );

    }


    /* =========================================
       7. DELETING ANIMATION
    ========================================= */

    function deleteCharacter() {

        if (isPaused) return;

        if (currentIndex > 0) {

            currentIndex--;

            typingElement.textContent = fullText.slice(
                0,
                currentIndex
            );

            scheduleNextStep(
                deleteCharacter,
                DELETING_SPEED
            );

            return;

        }

        scheduleNextStep(
            typeCharacter,
            RESTART_PAUSE
        );

    }


    /* =========================================
       8. TAB VISIBILITY MANAGEMENT
    ========================================= */

    function handleVisibilityChange() {

        if (document.hidden) {

            isPaused = true;

            clearAnimationTimeout();

            return;

        }

        if (!isPaused) return;

        isPaused = false;

        scheduleNextStep(
            currentIndex === fullText.length
                ? deleteCharacter
                : typeCharacter,
            300
        );

    }


    document.addEventListener(
        "visibilitychange",
        handleVisibilityChange
    );


    /* =========================================
       9. START ANIMATION
    ========================================= */

    scheduleNextStep(
        typeCharacter,
        INITIAL_DELAY
    );

}
