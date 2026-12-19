/* =========================================
   MAIN JAVASCRIPT ENTRY POINT
   Project: Personal Portfolio Website
   Purpose: Central JavaScript Entry Point
========================================= */

import { initializeTheme } from "./modules/theme.js";
import { initializeNavigation } from "./modules/navigation.js";
import { initializeDeveloperConsole } from "./modules/developer-console.js";


/**
 * Application initialization state.
 */
let isInitialized = false;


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
        }
    ];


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