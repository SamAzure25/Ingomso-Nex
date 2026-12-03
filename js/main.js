
/* =========================================
   INGOMSONEXA — HOMEPAGE INTERACTIONS
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");
    const homeSearch = document.getElementById("homeSearch");
    const searchInput = document.getElementById("searchInput");
    const currentYear = document.getElementById("currentYear");

    // Automatically update the copyright year.
    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // Mobile navigation.
    function closeMenu() {
        if (!menuToggle || !mainNav) return;

        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
        document.body.classList.remove("menu-open");
    }

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", () => {
            const isOpen = mainNav.classList.contains("is-open");

            if (isOpen) {
                closeMenu();
            } else {
                mainNav.classList.add("is-open");
                menuToggle.setAttribute("aria-expanded", "true");
                menuToggle.setAttribute("aria-label", "Close navigation menu");
                document.body.classList.add("menu-open");
            }
        });

        // Close the menu after selecting a navigation link.
        mainNav.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", closeMenu);
        });

        // Close the menu with Escape.
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

        // Close the menu if the screen is resized to desktop.
        window.addEventListener("resize", () => {
            if (window.innerWidth > 800) {
                closeMenu();
            }
        });
    }

    // Search for learning opportunities.
    function searchLearning(query) {
        const trimmedQuery = query.trim();

        const destination = new URL("free-learning.html", window.location.href);

        if (trimmedQuery) {
            destination.searchParams.set("search", trimmedQuery);
        }

        window.location.href = destination.href;
    }

    if (homeSearch && searchInput) {
        homeSearch.addEventListener("submit", (event) => {
            event.preventDefault();
            searchLearning(searchInput.value);
        });
    }

    // Popular search shortcuts.
    document.querySelectorAll("[data-search]").forEach((button) => {
        button.addEventListener("click", () => {
            const query = button.dataset.search || "";

            searchLearning(query);
        });
    });
});
