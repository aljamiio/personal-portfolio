
/* =========================================
   MAIN JAVASCRIPT ENTRY POINT
   Project: Personal Portfolio Website
   Purpose: Central JavaScript Entry Point
========================================= */

import { initializeTheme } from "./modules/theme.js";
import { initializeNavigation } from "./modules/navigation.js";

/**
 * Initialize the portfolio application.
 */
function initializePortfolio() {

    initializeTheme();
    initializeNavigation();

    console.log("Personal Portfolio Website Initialized.");

}

// Initialize application
document.addEventListener("DOMContentLoaded", initializePortfolio);
