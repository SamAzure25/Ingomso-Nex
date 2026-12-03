
document.addEventListener("DOMContentLoaded", () => {
    const courseData = typeof courses !== "undefined" ? courses : [];
    const params = new URLSearchParams(window.location.search);
    const courseId = params.get("id");

    const course = courseData.find(item => item.id === courseId);

    const $ = id => document.getElementById(id);

    function setText(id, value) {
        const element = $(id);
        if (element) element.textContent = value || "Not specified";
    }

    function setLink(id, url) {
        const element = $(id);
        if (!element) return;

        element.href = url || "courses.html";

        if (!url) {
            element.removeAttribute("target");
            element.setAttribute("aria-disabled", "true");
        }
    }

    function getPriceType(item) {
        return item.priceType === "free" ? "Free" : "Paid";
    }

    function getPrice(item) {
        return item.price || getPriceType(item);
    }

    function createElement(tag, className, text) {
        const element = document.createElement(tag);

        if (className) element.className = className;
        if (text !== undefined) element.textContent = text;

        return element;
    }

    function createRelatedCard(item) {
        const card = createElement("article", "course-card");
        const top = createElement("div", "course-card-top");

        const icon = createElement(
            "div",
            `course-provider-icon ${item.tone || ""}`,
            item.initials || item.provider.charAt(0)
        );

        icon.setAttribute("aria-hidden", "true");

        const isFree = item.priceType === "free";
        const badge = createElement(
            "span",
            isFree ? "course-badge" : "course-badge paid",
            isFree ? "FREE" : "PAID"
        );

        top.append(icon, badge);

        const title = createElement("h3", "", item.title);
        const provider = createElement("p", "course-provider", item.provider);
        const description = createElement(
            "p",
            "course-description",
            item.description
        );

        const meta = createElement("div", "course-meta");
        meta.append(
            createElement("span", "", item.category),
            createElement("span", "", item.level)
        );

        const footer = createElement("div", "course-card-footer");
        const price = createElement("span", "course-price", getPrice(item));
        const link = createElement("a", "course-link", "View details →");

        link.href = `course-details.html?id=${encodeURIComponent(item.id)}`;

        footer.append(price, link);
        card.append(top, title, provider, description, meta, footer);

        return card;
    }

    function renderNotFound() {
        document.title = "Course Not Found | IngomsoNEXA";

        const hero = document.querySelector(".details-hero-grid");

        if (hero) {
            hero.replaceChildren();

            const message = createElement("div", "course-not-found");
            const heading = createElement("h1", "", "Course not found");
            const paragraph = createElement(
                "p",
                "",
                "We couldn't find that course. It may have been removed or the link may be incorrect."
            );
            const link = createElement(
                "a",
                "btn btn-primary",
                "Browse all courses"
            );

            link.href = "courses.html";

            message.append(heading, paragraph, link);
            hero.append(message);
        }

        const content = document.querySelector(".details-content");
        if (content) content.hidden = true;

        const related = document.querySelector(".related-courses-section");
        if (related) related.hidden = true;
    }

    if (!course) {
        renderNotFound();
        return;
    }

    document.title = `${course.title} | IngomsoNEXA`;

    setText("breadcrumbTitle", course.title);
    setText("courseCategory", course.category);
    setText("courseTitle", course.title);
    setText("courseProvider", course.provider);
    setText("courseDescription", course.description);
    setText("courseInitials", course.initials || "IN");
    setText("summaryTitle", course.title);
    setText("summaryProvider", course.provider);
    setText("summaryPrice", getPrice(course));
    setText("summaryLevel", course.level);
    setText("overviewText", course.description);

    setText("courseLevelBadge", course.level);
    setText("courseDurationBadge", course.duration || "Check provider");
    setText("summaryProvider", course.provider);

    setText("infoCategory", course.category);
    setText("infoProvider", course.provider);
    setText("infoLevel", course.level);
    setText("infoDuration", course.duration || "Check provider");
    setText("infoPrice", getPrice(course));

    const priceBadge = $("coursePriceBadge");

    if (priceBadge) {
        const isFree = course.priceType === "free";

        priceBadge.textContent = isFree ? "FREE" : "PAID";
        priceBadge.className = isFree ? "course-badge" : "course-badge paid";
    }

    setLink("providerButton", course.url);
    setLink("sidebarProviderButton", course.url);

    const relatedCourses = $("relatedCourses");

    if (relatedCourses) {
        const sameCategory = courseData.filter(item =>
            item.id !== course.id &&
            item.category === course.category
        );

        const others = courseData.filter(item =>
            item.id !== course.id &&
            !sameCategory.some(match => match.id === item.id)
        );

        const recommendations = [...sameCategory, ...others].slice(0, 3);

        relatedCourses.replaceChildren(
            ...recommendations.map(createRelatedCard)
        );

        if (recommendations.length === 0) {
            relatedCourses.hidden = true;
        }
    }

    const year = $("currentYear");
    if (year) year.textContent = new Date().getFullYear();

    // Mobile navigation
    const menuToggle = $("menuToggle");
    const mainNav = $("mainNav");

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
});
