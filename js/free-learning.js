
/* =========================================
   INGOMSONEXA — FREE LEARNING PAGE
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    const searchForm = document.getElementById("learningSearchForm");
    const searchInput = document.getElementById("learningSearch");

    const learningGrid = document.getElementById("learningGrid");
    const resultsCount = document.getElementById("resultsCount");
    const emptyState = document.getElementById("emptyState");

    const resetFilters = document.getElementById("resetFilters");
    const emptyResetButton = document.getElementById("emptyResetButton");
    const sortResources = document.getElementById("sortResources");

    const currentYear = document.getElementById("currentYear");
    const filterButtons = document.querySelectorAll("[data-category]");

    let activeCategory = "All";
    let searchQuery = "";

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    /* -----------------------------------------
       LEARNING RESOURCE CATALOGUE

       These are external learning providers.
       IngomsoNEXA does not host their courses.
    ----------------------------------------- */

    const resources = [
        {
            id: "mit-ocw",
            name: "MIT OpenCourseWare",
            initials: "MIT",
            markStyle: "navy",
            description:
                "Explore openly available teaching materials from MIT courses, including lecture notes, assignments, readings and selected video lectures.",
            categories: ["Technology", "Science", "Data"],
            tags: ["Engineering", "Computer Science", "Mathematics"],
            access: "Free materials",
            accessType: "free",
            details:
                "Self-study materials are free. No certificate or academic credit is awarded through OpenCourseWare.",
            url: "https://ocw.mit.edu/",
            featured: 1
        },
        {
            id: "openlearn",
            name: "OpenLearn",
            initials: "OU",
            markStyle: "blue",
            description:
                "Discover free courses and learning materials from The Open University across a broad range of subjects.",
            categories: ["Business", "Health", "Arts", "Personal Development", "Science"],
            tags: ["Education", "Society", "Study Skills"],
            access: "Free learning",
            accessType: "free",
            details:
                "Free learning resources. Check individual course pages for available statements of participation or badges.",
            url: "https://www.open.edu/openlearn/",
            featured: 2
        },
        {
            id: "freecodecamp",
            name: "freeCodeCamp",
            initials: "fCC",
            markStyle: "navy",
            description:
                "Learn programming and web development through interactive lessons, coding exercises and practical projects.",
            categories: ["Technology", "Data"],
            tags: ["HTML", "CSS", "JavaScript", "Python"],
            access: "Free curriculum",
            accessType: "free",
            details:
                "Free coding curriculum and eligible certifications. Check the official site for current certification requirements.",
            url: "https://www.freecodecamp.org/learn/",
            featured: 3
        },
        {
            id: "khan-academy",
            name: "Khan Academy",
            initials: "KA",
            markStyle: "green",
            description:
                "Build your foundations with lessons, practice exercises and explanations in mathematics, science, computing and more.",
            categories: ["Technology", "Science", "Data", "Health"],
            tags: ["Mathematics", "Biology", "Computing"],
            access: "Free learning",
            accessType: "free",
            details:
                "Free lessons and practice resources. Subject availability varies by topic.",
            url: "https://www.khanacademy.org/",
            featured: 4
        },
        {
            id: "microsoft-learn",
            name: "Microsoft Learn",
            initials: "MS",
            markStyle: "blue",
            description:
                "Explore technical learning paths and hands-on training for Microsoft technologies, cloud services, AI and software development.",
            categories: ["Technology", "Data"],
            tags: ["Azure", "AI", "Cloud", "Developer Tools"],
            access: "Free learning",
            accessType: "free",
            details:
                "Learning modules are available free. Microsoft certification exams may require payment.",
            url: "https://learn.microsoft.com/training/",
            featured: 5
        },
        {
            id: "alison",
            name: "Alison",
            initials: "A",
            markStyle: "green",
            description:
                "Find online learning across business, technology, health, languages and personal development.",
            categories: ["Business", "Technology", "Health", "Languages", "Personal Development"],
            tags: ["Career Skills", "Management", "Professional Development"],
            access: "Free learning; extras may cost",
            accessType: "mixed",
            details:
                "Course access and certificates can have different terms. Check the individual course and certificate options.",
            url: "https://alison.com/",
            featured: 6
        },
        {
            id: "open-yale",
            name: "Open Yale Courses",
            initials: "Y",
            markStyle: "blue",
            description:
                "Access selected introductory courses and educational materials from Yale University in subjects across the liberal arts and sciences.",
            categories: ["Science", "Arts", "Business"],
            tags: ["Humanities", "Social Sciences", "Lectures"],
            access: "Free course materials",
            accessType: "free",
            details:
                "Public course materials for independent learning. These resources do not provide Yale academic credit.",
            url: "https://oyc.yale.edu/",
            featured: 7
        },
        {
            id: "saylor",
            name: "Saylor Academy",
            initials: "SA",
            markStyle: "purple",
            description:
                "Study self-paced online courses in business, computer science, communication and other academic and professional subjects.",
            categories: ["Business", "Technology", "Arts", "Data"],
            tags: ["Self-Paced", "Career Skills", "Computer Science"],
            access: "Free course access",
            accessType: "free",
            details:
                "Many courses are free. Check the official site for current exam, certificate and credit-related conditions.",
            url: "https://www.saylor.org/",
            featured: 8
        },
        {
            id: "odin-project",
            name: "The Odin Project",
            initials: "TOP",
            markStyle: "navy",
            description:
                "Follow a project-based curriculum for learning web development, from foundations to more advanced development topics.",
            categories: ["Technology"],
            tags: ["Web Development", "JavaScript", "Full Stack"],
            access: "Free curriculum",
            accessType: "free",
            details:
                "An open learning curriculum with projects and community support.",
            url: "https://www.theodinproject.com/",
            featured: 9
        },
        {
            id: "mdn",
            name: "MDN Web Docs",
            initials: "MDN",
            markStyle: "purple",
            description:
                "Use trusted web development guides, tutorials and documentation to learn HTML, CSS, JavaScript and browser technologies.",
            categories: ["Technology"],
            tags: ["HTML", "CSS", "JavaScript", "Web Standards"],
            access: "Free documentation",
            accessType: "free",
            details:
                "Free documentation and learning guides. This is primarily a reference and learning resource, not a certificate programme.",
            url: "https://developer.mozilla.org/en-US/docs/Learn_web_development",
            featured: 10
        },
        {
            id: "harvard-cs50",
            name: "CS50 by Harvard",
            initials: "H",
            markStyle: "red",
            description:
                "Explore computer science and programming through Harvard's CS50 learning resources, lectures and practical problem sets.",
            categories: ["Technology", "Data"],
            tags: ["Computer Science", "Python", "Programming"],
            access: "Free learning options",
            accessType: "free",
            details:
                "Course content can be accessed free through official learning options. Paid or verified certificates may have separate conditions.",
            url: "https://cs50.harvard.edu/x/",
            featured: 11
        },
        {
            id: "fao-elearning",
            name: "FAO eLearning Academy",
            initials: "FAO",
            markStyle: "green",
            description:
                "Explore learning resources on food, agriculture, nutrition, sustainable development and related global challenges.",
            categories: ["Science", "Health", "Business"],
            tags: ["Agriculture", "Nutrition", "Sustainability"],
            access: "Free learning",
            accessType: "free",
            details:
                "Explore the official learning catalogue for course availability and any completion requirements.",
            url: "https://elearning.fao.org/",
            featured: 12
        }
    ];

    /* -----------------------------------------
       MOBILE NAVIGATION
    ----------------------------------------- */

    function closeMenu(returnFocus = false) {
        if (!menuToggle || !mainNav) return;

        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
        document.body.classList.remove("menu-open");

        if (returnFocus) {
            menuToggle.focus();
        }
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

        mainNav.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => closeMenu());
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && mainNav.classList.contains("is-open")) {
                closeMenu(true);
            }
        });

        document.addEventListener("click", (event) => {
            if (
                mainNav.classList.contains("is-open") &&
                !mainNav.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 800) {
                closeMenu();
            }
        });
    }

    /* -----------------------------------------
       RESOURCE CARD RENDERING
    ----------------------------------------- */

    function createResourceCard(resource) {
        const card = document.createElement("article");
        card.className = "learning-card";

        const tagsHTML = resource.tags
            .map((tag) => `<span class="card-tag">${tag}</span>`)
            .join("");

        const categoryText = resource.categories.join(", ");

        const accessLabel =
            resource.accessType === "mixed"
                ? "mixed"
                : resource.accessType === "free"
                    ? "free"
                    : "open";

        card.innerHTML = `
            <div class="card-topline">
                <div class="provider-mark ${resource.markStyle}"
                     aria-label="${resource.name} abbreviation">
                    ${resource.initials}
                </div>

                <span class="status-label ${accessLabel}">
                    ${resource.access}
                </span>
            </div>

            <h3>${resource.name}</h3>

            <p class="provider-description">
                ${resource.description}
            </p>

            <div class="card-tags">
                ${tagsHTML}
            </div>

            <p class="card-meta">
                <strong>Subjects:</strong> ${categoryText}<br>
                ${resource.details}
            </p>

            <a
                class="card-link"
                href="${resource.url}"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit the official ${resource.name} website (opens in a new tab)"
            >
                <span>Visit official website</span>
                <span aria-hidden="true">↗</span>
            </a>
        `;

        return card;
    }

    /* -----------------------------------------
       SEARCH AND FILTERING
    ----------------------------------------- */

    function getFilteredResources() {
        let filtered = resources.filter((resource) => {
            const matchesCategory =
                activeCategory === "All" ||
                resource.categories.includes(activeCategory);

            const searchableText = [
                resource.name,
                resource.description,
                resource.access,
                resource.details,
                ...resource.categories,
                ...resource.tags
            ]
                .join(" ")
                .toLowerCase();

            const matchesSearch = searchableText.includes(
                searchQuery.toLowerCase()
            );

            return matchesCategory && matchesSearch;
        });

        if (sortResources && sortResources.value === "name") {
            filtered = [...filtered].sort((a, b) =>
                a.name.localeCompare(b.name)
            );
        } else {
            filtered = [...filtered].sort(
                (a, b) => a.featured - b.featured
            );
        }

        return filtered;
    }

    function renderResources() {
        const filteredResources = getFilteredResources();

        learningGrid.replaceChildren();

        filteredResources.forEach((resource) => {
            learningGrid.appendChild(createResourceCard(resource));
        });

        const total = filteredResources.length;
        const resourceWord = total === 1 ? "resource" : "resources";

        resultsCount.innerHTML =
            `<strong>${total}</strong> ${resourceWord} found`;

        emptyState.hidden = total !== 0;
        learningGrid.hidden = total === 0;
    }

    function setActiveCategory(category) {
        activeCategory = category;

        filterButtons.forEach((button) => {
            const isActive = button.dataset.category === category;

            button.classList.toggle("active", isActive);
            button.setAttribute("aria-pressed", String(isActive));
        });

        renderResources();
    }

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            setActiveCategory(button.dataset.category || "All");
        });
    });

    if (searchInput) {
        searchInput.addEventListener("input", () => {
            searchQuery = searchInput.value.trim();
            renderResources();
        });
    }

    if (searchForm) {
        searchForm.addEventListener("submit", (event) => {
            event.preventDefault();

            searchQuery = searchInput.value.trim();
            renderResources();

            document.getElementById("learningResources").scrollIntoView({
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                    ? "auto"
                    : "smooth",
                block: "start"
            });
        });
    }

    if (sortResources) {
        sortResources.addEventListener("change", renderResources);
    }

    /* -----------------------------------------
       RESET FILTERS
    ----------------------------------------- */

    function clearFilters() {
        activeCategory = "All";
        searchQuery = "";

        if (searchInput) {
            searchInput.value = "";
        }

        if (sortResources) {
            sortResources.value = "featured";
        }

        setActiveCategory("All");
    }

    if (resetFilters) {
        resetFilters.addEventListener("click", clearFilters);
    }

    if (emptyResetButton) {
        emptyResetButton.addEventListener("click", clearFilters);
    }

    /* -----------------------------------------
       READ HOMEPAGE SEARCH AND SUBJECT PARAMS

       Examples:
       free-learning.html?search=technology
       free-learning.html?subject=Technology
    ----------------------------------------- */

    const params = new URLSearchParams(window.location.search);
    const initialSearch = params.get("search") || "";
    const requestedSubject = params.get("subject") || "All";

    if (searchInput) {
        searchInput.value = initialSearch;
        searchQuery = initialSearch.trim();
    }

    const validCategories = [
        "All",
        "Technology",
        "Business",
        "Science",
        "Health",
        "Languages",
        "Arts",
        "Data",
        "Personal Development"
    ];

    const matchingCategory = validCategories.find(
        (category) =>
            category.toLowerCase() === requestedSubject.toLowerCase()
    );

    setActiveCategory(matchingCategory || "All");
});
