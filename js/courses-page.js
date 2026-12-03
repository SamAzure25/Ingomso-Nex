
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

    // Support links such as courses.html?search=programming
    const params = new URLSearchParams(window.location.search);
    searchInput.value = params.get("search") || "";

    // Convert course data into a consistent format.
    function normalize(value) {
        return String(value ?? "").trim().toLowerCase();
    }

    function getPriceType(course) {
        const value = normalize(course.price ?? course.type ?? course.pricing);

        if (value.includes("free") || value === "0") {
            return "free";
        }

        if (value.includes("paid") || value.includes("subscription")) {
            return "paid";
        }

        return normalize(course.isFree) === "true" ? "free" : "paid";
    }

    function getCourseCategory(course) {
        const category = normalize(course.category);

        if (category.includes("tech") || category.includes("programming") ||
            category.includes("cyber") || category.includes("it")) {
            return "technology";
        }

        if (category.includes("business") || category.includes("management")) {
            return "business";
        }

        if (category.includes("design") || category.includes("creative")) {
            return "design";
        }

        if (category.includes("marketing")) {
            return "marketing";
        }

        if (category.includes("data") || category.includes("analytics")) {
            return "data";
        }

        return "other";
    }

    function getLevel(course) {
        const level = normalize(course.level);

        if (level.includes("beginner")) return "beginner";
        if (level.includes("intermediate")) return "intermediate";
        if (level.includes("advanced")) return "advanced";
        if (level.includes("all")) return "all-levels";

        return "all-levels";
    }

    function getTitle(course) {
        return course.title || course.name || "Online course";
    }

    function getProvider(course) {
        return course.provider || course.platform || "Online learning provider";
    }

    function getDescription(course) {
        return course.description || "Explore this learning opportunity and check the provider's website for details.";
    }

    function getUrl(course) {
        return course.url || course.link || "#";
    }

    function getPriceLabel(course) {
        if (getPriceType(course) === "free") return "Free";

        return course.priceLabel || course.price || "Check provider";
    }

    // Build elements safely without inserting course text as HTML.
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
            "course-provider-icon",
            String(getProvider(course).charAt(0)).toUpperCase()
        );

        icon.setAttribute("aria-hidden", "true");

        const priceType = getPriceType(course);
        const badge = createElement(
            "span",
            priceType === "free" ? "course-badge" : "course-badge paid",
            priceType === "free" ? "FREE" : "PAID"
        );

        top.append(icon, badge);

        const title = createElement("h3", "", getTitle(course));
        const provider = createElement("p", "course-provider", getProvider(course));
        const description = createElement("p", "course-description", getDescription(course));

        const meta = createElement("div", "course-meta");
        meta.append(
            createElement("span", "", getCourseCategory(course).replace("-", " ")),
            createElement("span", "", getLevel(course).replace("-", " "))
        );

        const footer = createElement("div", "course-card-footer");
        const price = createElement("span", "course-price", getPriceLabel(course));
        const link = createElement("a", "course-link", "View course ↗");
        const url = getUrl(course);

        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.setAttribute("aria-label", `View ${getTitle(course)} on the provider website`);

        if (url === "#") {
            link.removeAttribute("target");
            link.setAttribute("aria-disabled", "true");
            link.addEventListener("click", event => event.preventDefault());
        }

        footer.append(price, link);
        card.append(top, title, provider, description, meta, footer);

        return card;
    }

    function renderCourses() {
        if (!Array.isArray(window.courses)) {
            courseGrid.replaceChildren();
            courseCount.textContent = "Course data unavailable";
            emptyState.hidden = false;

            const message = emptyState.querySelector("p");
            if (message) {
                message.textContent =
                    "Check that js/courses.js defines a global courses array.";
            }
            return;
        }

        const query = normalize(searchInput.value);
        const selectedCategory = categoryFilter.value;
        const selectedPrice = priceFilter.value;
        const selectedLevel = levelFilter.value;
        const selectedSort = sortFilter.value;

        let filtered = window.courses.filter(course => {
            const searchableText = [
                getTitle(course),
                getProvider(course),
                getDescription(course),
                course.category,
                course.level
            ].map(normalize).join(" ");

            const matchesSearch = !query || searchableText.includes(query);
            const matchesCategory =
                selectedCategory === "all" ||
                getCourseCategory(course) === selectedCategory;
            const matchesPrice =
                selectedPrice === "all" ||
                getPriceType(course) === selectedPrice;
            const matchesLevel =
                selectedLevel === "all" ||
                getLevel(course) === selectedLevel;

            return matchesSearch && matchesCategory && matchesPrice && matchesLevel;
        });

        if (selectedSort === "name") {
            filtered.sort((a, b) => getTitle(a).localeCompare(getTitle(b)));
        } else if (selectedSort === "free-first") {
            filtered.sort((a, b) =>
                (getPriceType(a) === "free" ? 0 : 1) -
                (getPriceType(b) === "free" ? 0 : 1)
            );
        }

        courseGrid.replaceChildren(...filtered.map(createCourseCard));
        courseCount.textContent =
            `${filtered.length} course${filtered.length === 1 ? "" : "s"} found`;

        emptyState.hidden = filtered.length > 0;
        courseGrid.hidden = filtered.length === 0;
    }

    function resetAllFilters() {
        searchInput.value = "";
        categoryFilter.value = "all";
        priceFilter.value = "all";
        levelFilter.value = "all";
        sortFilter.value = "featured";

        const url = new URL(window.location.href);
        url.searchParams.delete("search");
        window.history.replaceState({}, "", url);
        renderCourses();
    }

    searchInput.addEventListener("input", renderCourses);
    searchButton.addEventListener("click", renderCourses);
    categoryFilter.addEventListener("change", renderCourses);
    priceFilter.addEventListener("change", renderCourses);
    levelFilter.addEventListener("change", renderCourses);
    sortFilter.addEventListener("change", renderCourses);
    clearFilters.addEventListener("click", resetAllFilters);
    resetSearch.addEventListener("click", resetAllFilters);

    searchInput.addEventListener("keydown", event => {
        if (event.key === "Enter") renderCourses();
    });

    document.querySelectorAll(".quick-search").forEach(button => {
        button.addEventListener("click", () => {
            searchInput.value = button.dataset.search || "";
            renderCourses();
            document.getElementById("courseCatalog").scrollIntoView({
                behavior: "smooth"
            });
        });
    });

    // Mobile navigation, if it isn't already managed by another script.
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

    const year = document.getElementById("currentYear");
    if (year) year.textContent = new Date().getFullYear();

    renderCourses();
});
