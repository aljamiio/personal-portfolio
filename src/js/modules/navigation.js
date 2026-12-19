/* =========================================
   NAVIGATION MODULE
   Project: Personal Portfolio Website
   Purpose: Navigation & Active Section Detection
========================================= */


/**
 * Initialize navigation functionality.
 */
export function initializeNavigation() {

    const navigation = document.querySelector(".primary-navigation");

    if (!navigation) return;

    const navigationLinks = navigation.querySelectorAll(".nav-link");

    if (!navigationLinks.length) return;

    const menuToggle = document.querySelector("#mobile-menu-toggle");

    const mobileBreakpoint = 768;

    let scrollScheduled = false;


    /* =========================================
       1. MOBILE NAVIGATION
    ========================================= */


    /**
     * Open mobile navigation.
     */
    function openMenu() {

        navigation.classList.add("is-open");

        if (!menuToggle) return;

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Close navigation menu");

        const icon = menuToggle.querySelector(".menu-icon");

        if (icon) {
            icon.textContent = "✕";
        }

    }


    /**
     * Close mobile navigation.
     */
    function closeMenu() {

        navigation.classList.remove("is-open");

        if (!menuToggle) return;

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

        const icon = menuToggle.querySelector(".menu-icon");

        if (icon) {
            icon.textContent = "☰";
        }

    }


    /**
     * Check whether mobile menu is open.
     */
    function isMenuOpen() {

        return navigation.classList.contains("is-open");

    }


    /**
     * Toggle mobile navigation.
     */
    if (menuToggle) {

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.addEventListener("click", () => {

            if (isMenuOpen()) {
                closeMenu();
            } else {
                openMenu();
            }

        });

    }


    /* =========================================
       2. NAVIGATION LINK EVENTS
    ========================================= */


    /**
     * Close mobile menu after clicking a link.
     */
    navigationLinks.forEach((link) => {

        link.addEventListener("click", () => {

            closeMenu();

        });

    });


    /* =========================================
       3. KEYBOARD ACCESSIBILITY
    ========================================= */


    /**
     * Close mobile navigation using Escape.
     */
    document.addEventListener("keydown", (event) => {

        if (event.key !== "Escape") return;

        if (!isMenuOpen()) return;

        closeMenu();

        if (menuToggle) {
            menuToggle.focus();
        }

    });


    /* =========================================
       4. RESPONSIVE NAVIGATION
    ========================================= */


    /**
     * Close mobile menu when switching to desktop.
     */
    window.addEventListener("resize", () => {

        if (window.innerWidth > mobileBreakpoint) {
            closeMenu();
        }

    });


    /* =========================================
       5. COLLECT PAGE SECTIONS
    ========================================= */


    const sections = Array.from(navigationLinks)
        .map((link) => {

            const targetId = link.getAttribute("href");

            if (!targetId || !targetId.startsWith("#")) {
                return null;
            }

            const sectionId = targetId.slice(1);

            if (!sectionId) {
                return null;
            }

            return document.getElementById(sectionId);

        })
        .filter(Boolean);


    if (!sections.length) return;


    /* =========================================
       6. ACTIVE NAVIGATION LINK
    ========================================= */


    /**
     * Update active navigation link.
     */
    function setActiveLink(sectionId) {

        navigationLinks.forEach((link) => {

            const isActive =
                link.getAttribute("href") === `#${sectionId}`;

            link.classList.toggle("active", isActive);

            if (isActive) {

                link.setAttribute("aria-current", "location");

            } else {

                link.removeAttribute("aria-current");

            }

        });

    }


    /* =========================================
       7. ACTIVE SECTION DETECTION
    ========================================= */


    /**
     * Find the currently active section.
     *
     * Uses a viewport reference position instead
     * of intersection ratios.
     */
    function updateActiveSection() {

        const viewportHeight = window.innerHeight;

        const referencePosition = viewportHeight * 0.30;

        let activeSection = null;

        let closestSection = null;

        let closestDistance = Infinity;


        sections.forEach((section) => {

            const rect = section.getBoundingClientRect();

            const isAtReferencePosition =
                rect.top <= referencePosition &&
                rect.bottom > referencePosition;


            if (isAtReferencePosition) {

                activeSection = section;

                return;

            }


            const distance = Math.abs(
                rect.top - referencePosition
            );


            if (distance < closestDistance) {

                closestDistance = distance;

                closestSection = section;

            }

        });


        /**
         * Handle reaching the bottom of the page.
         */
        const isAtPageBottom =
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 2;


        if (isAtPageBottom) {

            activeSection = sections[sections.length - 1];

        }


        /**
         * Apply active navigation state.
         */
        const selectedSection =
            activeSection || closestSection;

        if (selectedSection) {

            setActiveLink(selectedSection.id);

        }

    }


    /* =========================================
       8. SCROLL PERFORMANCE
    ========================================= */


    /**
     * Schedule section detection using animation frame.
     */
    function handleScroll() {

        if (scrollScheduled) return;

        scrollScheduled = true;

        window.requestAnimationFrame(() => {

            updateActiveSection();

            scrollScheduled = false;

        });

    }


    window.addEventListener("scroll", handleScroll, {
        passive: true
    });


    window.addEventListener("resize", handleScroll, {
        passive: true
    });


    /* =========================================
       9. INITIAL ACTIVE SECTION
    ========================================= */


    /**
     * Set active section on initial page load.
     */
    function initializeActiveSection() {

        const currentHash = window.location.hash;

        const hashSection = currentHash
            ? sections.find((section) => {

                return `#${section.id}` === currentHash;

            })
            : null;


        if (hashSection) {

            setActiveLink(hashSection.id);

        } else {

            updateActiveSection();

        }

    }


    initializeActiveSection();


    /* =========================================
       10. HASH CHANGE DETECTION
    ========================================= */


    /**
     * Update active navigation when URL hash changes.
     */
    window.addEventListener("hashchange", () => {

        const hashSection = sections.find((section) => {

            return `#${section.id}` === window.location.hash;

        });


        if (hashSection) {

            setActiveLink(hashSection.id);

        }

    });

}