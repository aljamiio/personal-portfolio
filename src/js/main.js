
/* =========================================
   MAIN JAVASCRIPT ENTRY POINT
   Project: Personal Portfolio Website
   Purpose: Central JavaScript Entry Point
========================================= */


/* =========================================
   1. MODULE IMPORTS
========================================= */

import { initializeTheme } from "./modules/theme.js";
import { initializeNavigation } from "./modules/navigation.js";
import { initializeDeveloperConsole } from "./modules/developer-console.js";
import { initializeHeroTyping } from "./modules/hero-typing.js";
import { initializeScrollReveal } from "./modules/scroll-reveal.js";


/* =========================================
   2. APPLICATION STATE
========================================= */

/**
 * Application initialization state.
 */
let isInitialized = false;


/* =========================================
   3. APPLICATION INITIALIZATION
========================================= */

/**
 * Initialize the portfolio application.
 */
function initializePortfolio() {

    if (isInitialized) return;

    isInitialized = true;

    const modules = [

        {
            name: "Theme",
            initialize: initializeTheme
        },

        {
            name: "Navigation",
            initialize: initializeNavigation
        },

        {
            name: "Developer Console",
            initialize: initializeDeveloperConsole
        },

        {
            name: "Hero Typing",
            initialize: initializeHeroTyping
        },

        {
            name: "Scroll Reveal",
            initialize: initializeScrollReveal
        }

    ];


    /* Initialize all application modules */

    modules.forEach(({ name, initialize }) => {

        try {

            initialize();

        } catch (error) {

            console.error(
                `[Portfolio] Failed to initialize ${name} module:`,
                error
            );

        }

    });


    console.log("Personal Portfolio Website Initialized.");

}


/* =========================================
   4. DOM READY INITIALIZATION
========================================= */

/**
 * Initialize application after DOM is ready.
 */
if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializePortfolio,
        { once: true }
    );

} else {

    initializePortfolio();

}
