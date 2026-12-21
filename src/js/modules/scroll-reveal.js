
/* =========================================
   SCROLL REVEAL ANIMATION
   Project: Personal Portfolio Website
   Purpose: Subtle Section Entrance Animation
========================================= */


/* =========================================
   1. CONFIGURATION
========================================= */

const REVEAL_SELECTOR = "[data-reveal]";

const REVEAL_THRESHOLD = 0.12;

const REVEAL_ROOT_MARGIN = "0px 0px -40px 0px";


/* =========================================
   2. INITIALIZATION
========================================= */

let isInitialized = false;


/**
 * Initialize scroll reveal animation.
 */
export function initializeScrollReveal() {

    if (isInitialized) return;

    const revealElements = document.querySelectorAll(
        REVEAL_SELECTOR
    );

    if (!revealElements.length) return;

    isInitialized = true;


    /* =========================================
       3. REDUCED MOTION SUPPORT
    ========================================= */

    const motionQuery = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (motionQuery.matches) {

        revealElements.forEach((element) => {

            element.classList.add("is-revealed");

        });

        return;

    }


    /* =========================================
       4. INTERSECTION OBSERVER
    ========================================= */

    const observer = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach((entry) => {

                if (!entry.isIntersecting) return;

                entry.target.classList.add("is-revealed");

                observer.unobserve(entry.target);

            });

        },

        {
            threshold: REVEAL_THRESHOLD,
            rootMargin: REVEAL_ROOT_MARGIN
        }

    );


    /* =========================================
       5. OBSERVE ELEMENTS
    ========================================= */

    revealElements.forEach((element) => {

        observer.observe(element);

    });

}
