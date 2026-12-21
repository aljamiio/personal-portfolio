
/* =========================================
   SCROLL REVEAL ANIMATION
   Project: Personal Portfolio Website
   Purpose: Scroll-Based Entrance Animation
========================================= */


/* =========================================
   1. CONFIGURATION
========================================= */

const REVEAL_SELECTOR = "[data-reveal]";

const REVEAL_THRESHOLD = 0.12;

const REVEAL_ROOT_MARGIN = "0px 0px -40px 0px";


/* =========================================
   2. APPLICATION STATE
========================================= */

let isInitialized = false;


/* =========================================
   3. INITIALIZATION
========================================= */

export function initializeScrollReveal() {

    if (isInitialized) return;

    const revealElements = document.querySelectorAll(
        REVEAL_SELECTOR
    );

    if (!revealElements.length) return;


    /* =========================================
       4. REDUCED MOTION SUPPORT
    ========================================= */

    const motionQuery = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (
        motionQuery.matches ||
        !("IntersectionObserver" in window)
    ) {

        revealElements.forEach((element) => {
            element.classList.add("is-revealed");
        });

        isInitialized = true;

        return;
    }


    /* =========================================
       5. INTERSECTION OBSERVER
    ========================================= */

    const observer = new IntersectionObserver(

        (entries, observerInstance) => {

            entries.forEach((entry) => {

                if (!entry.isIntersecting) return;

                entry.target.classList.add("is-revealed");

                observerInstance.unobserve(entry.target);

            });

        },

        {
            threshold: REVEAL_THRESHOLD,
            rootMargin: REVEAL_ROOT_MARGIN
        }

    );


    /* =========================================
       6. ENABLE ANIMATION STYLES
    ========================================= */

    document.documentElement.classList.add(
        "has-scroll-reveal"
    );


    /* =========================================
       7. OBSERVE ELEMENTS
    ========================================= */

    revealElements.forEach((element) => {
        observer.observe(element);
    });

    isInitialized = true;

}
