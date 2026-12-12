
/* =========================================
   INGOMSO NEXA — PLATFORMS DIRECTORY
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    const platforms = [
        {
            name: "Khan Academy",
            initials: "KA",
            tagline: "Academic foundations for everyone",
            description: "Learn mathematics, science, economics, computing and other academic subjects through lessons, exercises and practice.",
            subjects: ["Science & Mathematics", "Education & General Learning", "Multiple Subjects"],
            model: "fully-free",
            accessLabel: "Free learning",
            accessNote: "Core learning resources are free. Optional products and features may have separate terms.",
            url: "https://www.khanacademy.org/",
            featured: 1
        },
        {
            name: "OpenLearn",
            initials: "OL",
            tagline: "Free learning from The Open University",
            description: "Explore short courses in history, health, education, business, science, society, languages and more.",
            subjects: ["Business & Marketing", "Health & Wellbeing", "Education & General Learning", "Multiple Subjects"],
            model: "fully-free",
            accessLabel: "Free courses",
            accessNote: "Courses are free. Some offer free badges or statements of participation; these are not the same as a degree.",
            url: "https://www.open.edu/openlearn/",
            featured: 2
        },
        {
            name: "Alison",
            initials: "AL",
            tagline: "Skills for work and everyday life",
            description: "Discover courses in business, management, health, languages, personal development, technology and workplace skills.",
            subjects: ["Business & Marketing", "Health & Wellbeing", "Professional & Career Skills", "Multiple Subjects"],
            model: "mixed",
            accessLabel: "Free + paid extras",
            accessNote: "Course learning is generally free; certificates and some additional features may cost money.",
            url: "https://alison.com/",
            featured: 3
        },
        {
            name: "Coursera",
            initials: "CO",
            tagline: "Courses from universities and companies",
            description: "Find learning opportunities in business, psychology, data, public health, arts, languages and many professional fields.",
            subjects: ["Business & Marketing", "Health & Wellbeing", "Professional & Career Skills", "Multiple Subjects"],
            model: "mixed",
            accessLabel: "Free options vary",
            accessNote: "Free access depends on the course and current offer. Check whether the full course, assessments and certificate are included.",
            url: "https://www.coursera.org/",
            featured: 4
        },
        {
            name: "edX",
            initials: "edX",
            tagline: "University-level online learning",
            description: "Explore courses from universities and institutions across science, humanities, business, engineering and more.",
            subjects: ["Science & Mathematics", "Business & Marketing", "Education & General Learning", "Multiple Subjects"],
            model: "mixed",
            accessLabel: "Free + paid options",
            accessNote: "Some courses offer a free audit option. Graded work, certificates and access duration may differ by course.",
            url: "https://www.edx.org/",
            featured: 5
        },
        {
            name: "MIT OpenCourseWare",
            initials: "MIT",
            tagline: "Open university course materials",
            description: "Study materials from MIT courses covering engineering, mathematics, economics, science, humanities and other disciplines.",
            subjects: ["Science & Mathematics", "Technology & IT", "Business & Marketing", "Multiple Subjects"],
            model: "open-resources",
            accessLabel: "Open resources",
            accessNote: "Course materials are freely available. They do not provide MIT enrolment, academic credit or an MIT certificate.",
            url: "https://ocw.mit.edu/",
            featured: 6
        },
        {
            name: "Saylor Academy",
            initials: "SA",
            tagline: "Self-paced education",
            description: "Study business, communication, computer science, general education and professional subjects at your own pace.",
            subjects: ["Business & Marketing", "Technology & IT", "Professional & Career Skills", "Multiple Subjects"],
            model: "fully-free",
            accessLabel: "Free courses",
            accessNote: "Many courses and completion options are free. Check the requirements and recognition of any credential.",
            url: "https://www.saylor.org/",
            featured: 7
        },
        {
            name: "FutureLearn",
            initials: "FL",
            tagline: "Learn from experts around the world",
            description: "Discover courses in teaching, healthcare, business, psychology, creative subjects, science and social issues.",
            subjects: ["Health & Wellbeing", "Business & Marketing", "Creative Arts & Design", "Multiple Subjects"],
            model: "mixed",
            accessLabel: "Free access varies",
            accessNote: "Free access and course duration depend on the course. Certificates and extended access may require payment.",
            url: "https://www.futurelearn.com/",
            featured: 8
        },
        {
            name: "freeCodeCamp",
            initials: "fCC",
            tagline: "Learn programming by building projects",
            description: "Follow practical curricula in web development, JavaScript, Python, databases, data analysis and related computing skills.",
            subjects: ["Technology & IT"],
            model: "fully-free",
            accessLabel: "Free curriculum",
            accessNote: "Its core curriculum and certifications are free. This platform mainly focuses on programming and technology.",
            url: "https://www.freecodecamp.org/learn/",
            featured: 9
        },
        {
            name: "Microsoft Learn",
            initials: "MS",
            tagline: "Build technology and digital skills",
            description: "Explore learning paths covering Microsoft products, cloud computing, data, AI, security and developer tools.",
            subjects: ["Technology & IT", "Professional & Career Skills"],
            model: "fully-free",
            accessLabel: "Free learning",
            accessNote: "Learning modules are free. Some professional certification exams and third-party services may cost money.",
            url: "https://learn.microsoft.com/training/",
            featured: 10
        },
        {
            name: "Google Skillshop",
            initials: "GS",
            tagline: "Learn Google's digital tools",
            description: "Build skills in Google Ads, Analytics and other Google products through official training resources.",
            subjects: ["Business & Marketing", "Technology & IT", "Professional & Career Skills"],
            model: "fully-free",
            accessLabel: "Free training",
            accessNote: "Many training courses and product assessments are free. Check the specific product's certification terms.",
            url: "https://skillshop.withgoogle.com/",
            featured: 11
        },
        {
            name: "HubSpot Academy",
            initials: "HA",
            tagline: "Marketing, sales and business skills",
            description: "Learn digital marketing, content creation, customer service, sales, business growth and CRM fundamentals.",
            subjects: ["Business & Marketing", "Professional & Career Skills"],
            model: "fully-free",
            accessLabel: "Free courses",
            accessNote: "Many courses and certifications are free. Additional HubSpot products or services may be paid.",
            url: "https://academy.hubspot.com/",
            featured: 12
        },
        {
            name: "FAO eLearning Academy",
            initials: "FAO",
            tagline: "Agriculture, food and sustainability",
            description: "Explore learning resources in agriculture, food security, nutrition, rural development, fisheries and environmental sustainability.",
            subjects: ["Agriculture & Environment", "Health & Wellbeing", "Professional & Career Skills"],
            model: "fully-free",
            accessLabel: "Free learning",
            accessNote: "The academy offers free courses. Check individual course pages for any specific completion or certificate conditions.",
            url: "https://elearning.fao.org/",
            featured: 13
        },
        {
            name: "UN CC:Learn",
            initials: "UN",
            tagline: "Climate change and sustainable development",
            description: "Study climate change, climate policy, green economy, sustainable development and environmental action.",
            subjects: ["Agriculture & Environment", "Education & General Learning", "Professional & Career Skills"],
            model: "fully-free",
            accessLabel: "Free courses",
            accessNote: "Courses are offered free of charge. Certificate availability and requirements vary by course.",
            url: "https://unccelearn.org/",
            featured: 14
        },
        {
            name: "Duolingo",
            initials: "DU",
            tagline: "Build language skills through practice",
            description: "Practise new languages through short interactive activities designed to help build vocabulary and language habits.",
            subjects: ["Languages"],
            model: "mixed",
            accessLabel: "Free + paid plan",
            accessNote: "Language learning has a free option. Paid subscriptions offer additional features; language coverage varies.",
            url: "https://www.duolingo.com/",
            featured: 15
        },
        {
            name: "PhET Interactive Simulations",
            initials: "PhET",
            tagline: "Explore science and mathematics",
            description: "Use interactive simulations to explore physics, chemistry, biology, earth science and mathematics concepts.",
            subjects: ["Science & Mathematics", "Education & General Learning"],
            model: "open-resources",
            accessLabel: "Free simulations",
            accessNote: "The core simulations are freely available for learning. Some downloadable or translated resources may have their own terms.",
            url: "https://phet.colorado.edu/",
            featured: 16
        },
        {
            name: "Open Yale Courses",
            initials: "Yale",
            tagline: "University lectures and course materials",
            description: "Explore selected Yale lectures and materials in humanities, social sciences, biology, physics and other subjects.",
            subjects: ["Science & Mathematics", "Education & General Learning", "Multiple Subjects"],
            model: "open-resources",
            accessLabel: "Open resources",
            accessNote: "Selected course materials are free to access. They do not constitute enrolment or Yale academic credit.",
            url: "https://oyc.yale.edu/",
            featured: 17
        },
        {
            name: "OpenWHO",
            initials: "WHO",
            tagline: "Public health learning resources",
            description: "Explore learning resources related to public health emergencies, health topics and preparedness from the World Health Organization.",
            subjects: ["Health & Wellbeing", "Professional & Career Skills"],
            model: "fully-free",
            accessLabel: "Free resources",
            accessNote: "Check the current course catalogue and course-specific availability, assessment and certificate conditions.",
            url: "https://openwho.org/",
            featured: 18
        },
        {
            name: "The Open Education Resource Foundation",
            initials: "OER",
            tagline: "Open education for lifelong learning",
            description: "Discover open educational resources and pathways designed to support accessible learning and education.",
            subjects: ["Education & General Learning", "Multiple Subjects"],
            model: "open-resources",
            accessLabel: "Open resources",
            accessNote: "Resources and study options vary. Check each linked course or resource for its licence and participation requirements.",
            url: "https://oeru.org/",
            featured: 19
        },
        {
            name: "Desmos",
            initials: "DE",
            tagline: "Learn mathematics visually",
            description: "Explore graphing tools and interactive mathematics activities to practise algebra, geometry, functions and related concepts.",
            subjects: ["Science & Mathematics", "Education & General Learning"],
            model: "fully-free",
            accessLabel: "Free tools",
            accessNote: "Core graphing tools and many activities are free. Availability of classroom features can vary.",
            url: "https://www.desmos.com/",
            featured: 20
        },
        {
            name: "Canva Design School",
            initials: "CD",
            tagline: "Creative and visual communication skills",
            description: "Explore design tutorials and learning resources for presentations, visual communication, branding and digital content.",
            subjects: ["Creative Arts & Design", "Business & Marketing"],
            model: "mixed",
            accessLabel: "Free + paid tools",
            accessNote: "Learning resources are available online; some Canva features, assets and tools require a paid plan.",
            url: "https://www.canva.com/designschool/",
            featured: 21
        }
    ];

    const grid = document.getElementById("platformGrid");
    const resultsCount = document.getElementById("platformResultsCount");
    const emptyState = document.getElementById("platformEmptyState");

    const heroSearchForm = document.getElementById("platformSearchForm");
    const heroSearch = document.getElementById("platformSearch");
    const directorySearch = document.getElementById("directorySearch");
    const subjectFilter = document.getElementById("subjectFilter");
    const accessFilter = document.getElementById("accessFilter");
    const sortPlatforms = document.getElementById("sortPlatforms");
    const resetButton = document.getElementById("resetPlatformFilters");
    const clearButton = document.getElementById("clearPlatformSearch");

    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");
    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, character => {
            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return entities[character];
        });
    }

    function normalise(value) {
        return String(value || "").trim().toLowerCase();
    }

    function getSearchableText(platform) {
        return [
            platform.name,
            platform.tagline,
            platform.description,
            platform.accessNote,
            ...platform.subjects
        ].join(" ").toLowerCase();
    }

    function getFilteredPlatforms() {
        const query = normalise(directorySearch.value);
        const subject = subjectFilter.value;
        const accessModel = accessFilter.value;

        let results = platforms.filter(platform => {
            const matchesSearch = !query ||
                getSearchableText(platform).includes(query);

            const matchesSubject = !subject ||
                platform.subjects.includes(subject);

            const matchesAccess = !accessModel ||
                platform.model === accessModel;

            return matchesSearch && matchesSubject && matchesAccess;
        });

        if (sortPlatforms.value === "az") {
            results.sort((a, b) => a.name.localeCompare(b.name));
        } else if (sortPlatforms.value === "za") {
            results.sort((a, b) => b.name.localeCompare(a.name));
        } else {
            results.sort((a, b) => a.featured - b.featured);
        }

        return results;
    }

    function createPlatformCard(platform) {
        const subjectTags = platform.subjects.map(subject => `
            <span class="platform-subject-tag">${escapeHTML(subject)}</span>
        `).join("");

        const modelClass = platform.model === "mixed"
            ? "mixed"
            : platform.model === "open-resources"
                ? "open-resources"
                : "";

        return `
            <article class="platform-card">
                <div class="platform-card-top">
                    <div class="platform-monogram" aria-hidden="true">
                        ${escapeHTML(platform.initials)}
                    </div>
                    <span class="platform-access ${modelClass}">
                        ${escapeHTML(platform.accessLabel)}
                    </span>
                </div>

                <h3>${escapeHTML(platform.name)}</h3>
                <p class="platform-tagline">${escapeHTML(platform.tagline)}</p>
                <p class="platform-description">${escapeHTML(platform.description)}</p>

                <div class="platform-subjects" aria-label="Subject areas">
                    ${subjectTags}
                </div>

                <p class="platform-free-note">
                    <strong>Free access:</strong>
                    ${escapeHTML(platform.accessNote)}
                </p>

                <a class="platform-link"
                   href="${escapeHTML(platform.url)}"
                   target="_blank"
                   rel="noopener noreferrer"
                   aria-label="Visit the official ${escapeHTML(platform.name)} website">
                    Visit official website <span aria-hidden="true">↗</span>
                </a>
            </article>
        `;
    }

    function renderPlatforms() {
        const results = getFilteredPlatforms();

        grid.innerHTML = results.map(createPlatformCard).join("");

        resultsCount.textContent =
            `${results.length} ${results.length === 1 ? "platform" : "platforms"} found`;

        emptyState.hidden = results.length !== 0;
        grid.hidden = results.length === 0;
    }

    function updateURLSearch(query) {
        const url = new URL(window.location.href);

        if (query.trim()) {
            url.searchParams.set("search", query.trim());
        } else {
            url.searchParams.delete("search");
        }

        window.history.replaceState({}, "", url);
    }

    function runHeroSearch(query) {
        directorySearch.value = query;
        heroSearch.value = query;
        updateURLSearch(query);
        renderPlatforms();

        document.getElementById("platformDirectory")
            .scrollIntoView({ behavior: "smooth", block: "start" });
    }

    heroSearchForm.addEventListener("submit", event => {
        event.preventDefault();
        runHeroSearch(heroSearch.value);
    });

    directorySearch.addEventListener("input", () => {
        heroSearch.value = directorySearch.value;
        updateURLSearch(directorySearch.value);
        renderPlatforms();
    });

    subjectFilter.addEventListener("change", renderPlatforms);
    accessFilter.addEventListener("change", renderPlatforms);
    sortPlatforms.addEventListener("change", renderPlatforms);

    document.querySelectorAll("[data-subject]").forEach(button => {
        button.addEventListener("click", () => {
            const selectedSubject = button.dataset.subject;

            subjectFilter.value =
                Array.from(subjectFilter.options).some(option =>
                    option.value === selectedSubject
                )
                    ? selectedSubject
                    : "";

            directorySearch.value = "";
            heroSearch.value = "";
            updateURLSearch("");
            renderPlatforms();

            document.getElementById("platformDirectory")
                .scrollIntoView({ behavior: "smooth", block: "start" });
        });
    });

    function resetFilters() {
        directorySearch.value = "";
        heroSearch.value = "";
        subjectFilter.value = "";
        accessFilter.value = "";
        sortPlatforms.value = "featured";

        updateURLSearch("");
        renderPlatforms();
    }

    resetButton.addEventListener("click", resetFilters);
    clearButton.addEventListener("click", resetFilters);

    /* Mobile navigation */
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

        mainNav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

        document.addEventListener("click", event => {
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

    /* Load a search query when arriving from another page */
    const initialParams = new URLSearchParams(window.location.search);
    const initialSearch = initialParams.get("search") || "";

    if (initialSearch) {
        directorySearch.value = initialSearch;
        heroSearch.value = initialSearch;
    }

    renderPlatforms();
});
