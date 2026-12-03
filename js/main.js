/* =========================================
   INGOMSONEXA — HOMEPAGE INTERACTIONS
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    initialiseNavigation();
    initialiseSearch();
    renderHomepageCourses();
    initialiseCategoryLinks();
    initialiseFooter();
});

/* =========================================
   MOBILE NAVIGATION
========================================= */

function initialiseNavigation() {
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    if (!menuToggle || !mainNav) return;

    function closeMenu() {
        mainNav.classList.remove("is-open");
        menuToggle.classList.remove("is-open");
        document.body.classList.remove("menu-open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    }

    function toggleMenu() {
        const isOpen = mainNav.classList.toggle("is-open");

        menuToggle.classList.toggle("is-open", isOpen);
        document.body.classList.toggle("menu-open", isOpen);

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    }

    menuToggle.addEventListener("click", toggleMenu);

    mainNav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    document.addEventListener("click", event => {
        const clickedInsideNav = mainNav.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideNav && !clickedToggle) {
            closeMenu();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 850) {
            closeMenu();
        }
    });
}

/* =========================================
   COURSE SEARCH
========================================= */

function initialiseSearch() {
    const searchForm = document.getElementById("heroSearch");
    const searchInput = document.getElementById("searchInput");

    if (!searchForm || !searchInput) return;

    searchForm.addEventListener("submit", event => {
        event.preventDefault();

        const query = searchInput.value.trim();

        if (!query) {
            searchInput.focus();
            return;
        }

        /*
         * The directory page can read this query from its URL:
         * courses.html?search=cybersecurity
         */
        window.location.href =
            `courses.html?search=${encodeURIComponent(query)}`;
    });

    document.querySelectorAll(".quick-search").forEach(button => {
        button.addEventListener("click", () => {
            const query = button.dataset.search;

            if (!query) return;

            searchInput.value = query;

            window.location.href =
                `courses.html?search=${encodeURIComponent(query)}`;
        });
    });
}

/* =========================================
   RENDER COURSE CARDS
========================================= */

function renderHomepageCourses() {
    if (typeof courses === "undefined" || !Array.isArray(courses)) {
        showEmptyState("freeCourseGrid", "freeEmpty");
        showEmptyState("paidCourseGrid", "paidEmpty");
        return;
    }

    const freeCourses = courses
        .filter(course => course.priceType === "free")
        .slice(0, 3);

    const paidCourses = courses
        .filter(course => course.priceType === "paid")
        .slice(0, 3);

    renderCourseCards(freeCourses, "freeCourseGrid", "freeEmpty");
    renderCourseCards(paidCourses, "paidCourseGrid", "paidEmpty");
}

function renderCourseCards(courseList, gridId, emptyId) {
    const grid = document.getElementById(gridId);
    const emptyState = document.getElementById(emptyId);

    if (!grid || !emptyState) return;

    grid.replaceChildren();

    if (!courseList.length) {
        emptyState.hidden = false;
        return;
    }

    emptyState.hidden = true;

    courseList.forEach(course => {
        grid.appendChild(createCourseCard(course));
    });
}

function createCourseCard(course) {
    const article = document.createElement("article");
    article.className = "course-card";

    const top = document.createElement("div");
    top.className = `course-card-top ${course.tone || ""}`;

    const artwork = document.createElement("div");
    artwork.className = "course-art";
    artwork.textContent = course.initials || "EDU";
    artwork.setAttribute("aria-hidden", "true");

    const priceBadge = document.createElement("span");
    priceBadge.className =
        `price-badge ${course.priceType === "free" ? "free" : "paid"}`;

    priceBadge.textContent =
        course.priceType === "free" ? "FREE" : "PAID";

    top.append(artwork, priceBadge);

    const body = document.createElement("div");
    body.className = "course-card-body";

    const provider = document.createElement("p");
    provider.className = "course-provider";
    provider.textContent = course.provider;

    const title = document.createElement("h3");
    title.textContent = course.title;

    const description = document.createElement("p");
    description.className = "course-description";
    description.textContent = course.description;

    const meta = document.createElement("div");
    meta.className = "course-meta";

    const category = document.createElement("span");
    category.textContent = course.category;

    const level = document.createElement("span");
    level.textContent = course.level || "Check level";

    meta.append(category, level);

    const action = document.createElement("div");
    action.className = "course-action";

    const price = document.createElement("span");
    price.className =
        `course-price ${course.priceType === "free" ? "free-price" : ""}`;

    price.textContent = course.price || "Check provider";

    const link = document.createElement("a");
    link.className = "text-link";
    link.href = isSafeExternalUrl(course.url) ? course.url : "#";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "View course ↗";

    link.setAttribute(
        "aria-label",
        `View ${course.title} on the provider's website`
    );

    action.append(price, link);

    body.append(provider, title, description, meta, action);
    article.append(top, body);

    return article;
}

/* =========================================
   BASIC LINK VALIDATION
========================================= */

function isSafeExternalUrl(value) {
    if (typeof value !== "string") return false;

    try {
        const url = new URL(value);

        return url.protocol === "https:" || url.protocol === "http:";
    } catch {
        return false;
    }
}

/* =========================================
   CATEGORY LINKS
========================================= */

function initialiseCategoryLinks() {
    const categoryCards = document.querySelectorAll("[data-category]");

    categoryCards.forEach(card => {
        card.addEventListener("click", event => {
            const category = card.dataset.category;

            if (!category) {
                event.preventDefault();
                return;
            }

            /*
             * Category links are prepared for the future
             * courses.html directory page.
             */
            const targetUrl = new URL(card.href, window.location.href);

            if (targetUrl.origin !== window.location.origin) {
                event.preventDefault();
                return;
            }

            targetUrl.searchParams.set("category", category);

            event.preventDefault();
            window.location.href = targetUrl.href;
        });
    });
}

/* =========================================
   FOOTER
========================================= */

function initialiseFooter() {
    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

/* =========================================
   EMPTY STATES
========================================= */

function showEmptyState(gridId, emptyId) {
    const grid = document.getElementById(gridId);
    const empty = document.getElementById(emptyId);

    if (grid) grid.replaceChildren();
    if (empty) empty.hidden = false;
}