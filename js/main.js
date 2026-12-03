
document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    // Mobile navigation
    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", () => {
            const isOpen = mainNav.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );
        });

        mainNav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                mainNav.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation");
            });
        });
    }

    // Homepage search
    const homeSearch = document.getElementById("homeSearch");
    const searchInput = document.getElementById("searchInput");

    function performSearch(searchTerm) {
        const term = String(searchTerm || "").trim();

        if (!term) {
            searchInput?.focus();
            return;
        }

        window.location.href =
            `platforms.html?search=${encodeURIComponent(term)}`;
    }

    homeSearch?.addEventListener("submit", event => {
        event.preventDefault();
        performSearch(searchInput?.value);
    });

    // Popular search shortcuts
    document.querySelectorAll(".quick-search").forEach(button => {
        button.addEventListener("click", () => {
            performSearch(button.dataset.search);
        });
    });

    // Current year
    const year = document.getElementById("currentYear");

    if (year) {
        year.textContent = new Date().getFullYear();
    }
});
