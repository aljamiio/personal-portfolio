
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
     * Toggle mobile navigation.
     */
    if (menuToggle) {

        menuToggle.addEventListener("click", () => {

            const isExpanded =
                menuToggle.getAttribute("aria-expanded") === "true";

            if (isExpanded) {
                closeMenu();
            } else {
                openMenu();
            }

        });

    }

    /**
     * Close menu after clicking navigation links.
     */
    navigationLinks.forEach((link) => {

        link.addEventListener("click", closeMenu);

    });

    /**
     * Close menu using Escape key.
     */
    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {
            closeMenu();
        }

    });

    /**
     * Close menu when switching to desktop layout.
     */
    window.addEventListener("resize", () => {

        if (window.innerWidth > 768) {
            closeMenu();
        }

    });

    /**
     * Collect available page sections.
     */
    const sections = Array.from(navigationLinks)
        .map((link) => {

            const targetId = link.getAttribute("href");

            if (!targetId || !targetId.startsWith("#")) {
                return null;
            }

            return document.querySelector(targetId);

        })
        .filter(Boolean);

    if (!sections.length) return;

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

    /**
     * Observe sections while scrolling.
     */
    const observer = new IntersectionObserver(
        (entries) => {

            const visibleSections = entries
                .filter((entry) => entry.isIntersecting)
                .sort(
                    (a, b) =>
                        b.intersectionRatio - a.intersectionRatio
                );

            if (visibleSections.length) {
                setActiveLink(visibleSections[0].target.id);
            }

        },
        {
            root: null,
            rootMargin: "-20% 0px -60% 0px",
            threshold: [0, 0.25, 0.5, 0.75, 1]
        }
    );

    sections.forEach((section) => {
        observer.observe(section);
    });

    /**
     * Set initial active navigation link.
     */
    const initialSection = window.location.hash
        ? document.querySelector(window.location.hash)
        : null;

    if (initialSection && sections.includes(initialSection)) {

        setActiveLink(initialSection.id);

    } else {

        setActiveLink(sections[0].id);

    }

}
