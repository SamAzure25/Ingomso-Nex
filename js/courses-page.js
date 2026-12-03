
document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("courseSearch");
    const searchButton = document.getElementById("searchButton");
    const categoryFilter = document.getElementById("categoryFilter");
    const priceFilter = document.getElementById("priceFilter");
    const levelFilter = document.getElementById("levelFilter");
    const sortFilter = document.getElementById("sortFilter");
    const courseGrid = document.getElementById("courseGrid");
    const courseCount = document.getElementById("courseCount");
    const emptyState = document.getElementById("emptyState");
    const clearFilters = document.getElementById("clearFilters");
    const resetSearch = document.getElementById("resetSearch");

    if (!courseGrid || !searchInput) {
        console.error("IngomsoNEXA: Required courses page elements are missing.");
        return;
    }

    const courseData = typeof courses !== "undefined" ? courses : [];

    const params = new URLSearchParams(window.location.search);
    searchInput.value = params.get("search") || "";

    function normalize(value) {
        return String(value ?? "").trim().toLowerCase();
    }

    function getPriceType(course) {
        return normalize(course.priceType) === "free" ? "free" : "paid";
    }

    function getCategory(course) {
        const category = normalize(course.category);

        if (category === "programming" ||
            category === "technology" ||
            category === "cybersecurity") {
            return "technology";
        }

        if (category === "business") return "business";
        if (category === "design") return "design";
        if (category === "marketing") return "marketing";

        if (category === "data & analytics" ||
            category === "data and analytics" ||
            category === "data") {
            return "data";
        }

        return "other";
    }

    function getLevel(course) {
        const level = normalize(course.level);

        if (level.includes("beginner")) return "beginner";
        if (level.includes("intermediate")) return "intermediate";
        if (level.includes("advanced")) return "advanced";

        return "all-levels";
    }

    function createElement(tag, className, text) {
        const element = document.createElement(tag);

        if (className) element.className = className;
        if (text !== undefined) element.textContent = text;

        return element;
    }

    function createCourseCard(course) {
        const card = createElement("article", "course-card");

        const top = createElement("div", "course-card-top");

        const icon = createElement(
            "div",
            `course-provider-icon ${course.tone || ""}`,
            course.initials || course.provider?.charAt(0) || "I"
        );

        icon.setAttribute("aria-hidden", "true");

        const isFree = getPriceType(course) === "free";

        const badge = createElement(
            "span",
            isFree ? "course-badge" : "course-badge paid",
            isFree ? "FREE" : "PAID"
        );

        top.append(icon, badge);

        const title = createElement("h3", "", course.title);
        const provider = createElement("p", "course-provider", course.provider);
        const description = createElement(
            "p",
            "course-description",
            course.description
        );

        const meta = createElement("div", "course-meta");

        meta.append(
            createElement("span", "", course.category),
            createElement("span", "", course.level),
            createElement("span", "", course.duration || "Check provider")
        );

        const footer = createElement("div", "course-card-footer");

        const price = createElement(
            "span",
            "course-price",
            course.price || (isFree ? "Free" : "Price varies")
        );

        const link = createElement("a", "course-link", "View course ↗");

        link.href = course.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.setAttribute(
            "aria-label",
            `Explore ${course.title} at ${course.provider}`
        );

        footer.append(price, link);
        card.append(top, title, provider, description, meta, footer);

        return card;
    }

    function renderCourses() {
        const query = normalize(searchInput.value);
        const category = categoryFilter?.value || "all";
        const price = priceFilter?.value || "all";
        const level = levelFilter?.value || "all";
        const sort = sortFilter?.value || "featured";

        let results = courseData.filter(course => {
            const searchableText = [
                course.title,
                course.provider,
                course.category,
                course.description,
                course.level
            ].map(normalize).join(" ");

            const matchesSearch =
                !query || searchableText.includes(query);

            const matchesCategory =
                category === "all" || getCategory(course) === category;

            const matchesPrice =
                price === "all" || getPriceType(course) === price;

            const matchesLevel =
                level === "all" ||
                getLevel(course) === level ||
                getLevel(course) === "all-levels";

            return matchesSearch &&
                matchesCategory &&
                matchesPrice &&
                matchesLevel;
        });

        if (sort === "name") {
            results.sort((a, b) => a.title.localeCompare(b.title));
        }

        if (sort === "free-first") {
            results.sort((a, b) =>
                (getPriceType(a) === "free" ? 0 : 1) -
                (getPriceType(b) === "free" ? 0 : 1)
            );
        }

        courseGrid.replaceChildren(
            ...results.map(createCourseCard)
        );

        if (courseCount) {
            courseCount.textContent =
                `${results.length} course${results.length === 1 ? "" : "s"} found`;
        }

        if (emptyState) emptyState.hidden = results.length > 0;
        courseGrid.hidden = results.length === 0;
    }

    function resetFilters() {
        searchInput.value = "";

        if (categoryFilter) categoryFilter.value = "all";
        if (priceFilter) priceFilter.value = "all";
        if (levelFilter) levelFilter.value = "all";
        if (sortFilter) sortFilter.value = "featured";

        const url = new URL(window.location.href);
        url.searchParams.delete("search");
        window.history.replaceState({}, "", url);

        renderCourses();
    }

    searchInput.addEventListener("input", renderCourses);
    searchButton?.addEventListener("click", renderCourses);
    categoryFilter?.addEventListener("change", renderCourses);
    priceFilter?.addEventListener("change", renderCourses);
    levelFilter?.addEventListener("change", renderCourses);
    sortFilter?.addEventListener("change", renderCourses);
    clearFilters?.addEventListener("click", resetFilters);
    resetSearch?.addEventListener("click", resetFilters);

    searchInput.addEventListener("keydown", event => {
        if (event.key === "Enter") renderCourses();
    });

    document.querySelectorAll(".quick-search").forEach(button => {
        button.addEventListener("click", () => {
            searchInput.value = button.dataset.search || "";
            renderCourses();

            document.getElementById("courseCatalog")
                ?.scrollIntoView({ behavior: "smooth" });
        });
    });

    const year = document.getElementById("currentYear");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // Mobile menu
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", () => {
            const isOpen = mainNav.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );
        });
    }

    renderCourses();
});
