
/* =========================================
   NAVIGATION MODULE
   Project: Personal Portfolio Website
   Purpose: Navigation & Active Section Detection
========================================= */

export function initializeNavigation() {

    const navigation = document.querySelector(".primary-navigation");

    if (!navigation) return;

    const navigationLinks = navigation.querySelectorAll(".nav-link");

    if (!navigationLinks.length) return;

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
     * Set initial active link.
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
