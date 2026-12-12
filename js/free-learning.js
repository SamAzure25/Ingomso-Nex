
/* =====================================================
   INGOMSO NEXA — FREE LEARNING DIRECTORY
   File: scripts/free-learning.js
===================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    const searchForm = document.getElementById("learningSearchForm");
    const searchInput = document.getElementById("learningSearch");

    const subjectFilter = document.getElementById("subjectFilter");
    const levelFilter = document.getElementById("levelFilter");
    const formatFilter = document.getElementById("formatFilter");
    const certificateFilter = document.getElementById("certificateFilter");
    const sortResources = document.getElementById("sortResources");

    const learningGrid = document.getElementById("learningGrid");
    const resultsCount = document.getElementById("resultsCount");
    const emptyState = document.getElementById("emptyState");

    const resetFilters = document.getElementById("resetFilters");
    const emptyResetButton = document.getElementById("emptyResetButton");
    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    /* -----------------------------------------------------
       1. LEARNING OPPORTUNITIES

       These are individual courses, curricula or learning
       collections linked to their official providers.

       "unknown" means certificate information has not been
       confirmed. It does not mean a certificate is unavailable.
    ----------------------------------------------------- */

    const learningResources = [
        {
            id: "microsoft-python-path",
            title: "Get Started with Python Programming",
            provider: "Microsoft Learn",
            subject: "programming",
            level: "beginner",
            format: "structured-path",
            duration: "3 hr 12 min",
            cost: "free",
            certificateStatus: "unknown",
            certificateDetails:
                "Check the provider for current achievement and credential details.",
            description:
                "Learn Python fundamentals, including variables, input, and conditional logic, through a structured learning path.",
            skills: [
                "Python",
                "Programming fundamentals",
                "Variables",
                "Conditionals"
            ],
            url:
                "https://learn.microsoft.com/training/paths/get-started-with-python-fundamentals/",
            featured: true
        },
        {
            id: "microsoft-first-python-code",
            title: "Write Your First Code Using Python",
            provider: "Microsoft Learn",
            subject: "programming",
            level: "beginner",
            format: "self-paced",
            duration: "39 min",
            cost: "free",
            certificateStatus: "unknown",
            certificateDetails:
                "Check the provider for current achievement and credential details.",
            description:
                "Start writing Python code and explore the basic building blocks of a Python program.",
            skills: [
                "Python",
                "Coding basics",
                "Programming"
            ],
            url:
                "https://learn.microsoft.com/en-us/training/modules/write-first-python-code/",
            featured: true
        },
        {
            id: "freecodecamp-python",
            title: "Learn Python for Beginners",
            provider: "freeCodeCamp",
            subject: "programming",
            level: "beginner",
            format: "self-paced",
            duration: "5 hours",
            cost: "free",
            certificateStatus: "yes",
            certificateDetails:
                "freeCodeCamp offers free certifications for eligible completed curricula. Check the course catalogue for the current requirements.",
            description:
                "Build your Python knowledge with beginner-friendly lessons and practical programming exercises.",
            skills: [
                "Python",
                "Problem solving",
                "Programming basics"
            ],
            url: "https://www.freecodecamp.org/catalog",
            featured: true
        },
        {
            id: "odin-full-stack-javascript",
            title: "Full Stack JavaScript",
            provider: "The Odin Project",
            subject: "technology",
            level: "mixed",
            format: "structured-path",
            duration: "",
            cost: "free",
            certificateStatus: "no",
            certificateDetails:
                "The curriculum is designed around learning and projects rather than a course completion certificate.",
            description:
                "Follow a project-based web development curriculum covering HTML, CSS, JavaScript, React, databases, and Node.js.",
            skills: [
                "HTML",
                "CSS",
                "JavaScript",
                "React",
                "Node.js",
                "Web development"
            ],
            url:
                "https://www.theodinproject.com/paths/full-stack-javascript",
            featured: true
        },
        {
            id: "mdn-web-development",
            title: "Learn Web Development",
            provider: "MDN Web Docs",
            subject: "technology",
            level: "mixed",
            format: "course-materials",
            duration: "",
            cost: "free",
            certificateStatus: "no",
            certificateDetails:
                "MDN provides learning documentation and exercises, not a course completion certificate.",
            description:
                "Use structured learning materials to develop core front-end skills in HTML, CSS, and JavaScript.",
            skills: [
                "HTML",
                "CSS",
                "JavaScript",
                "Front-end development",
                "Accessibility"
            ],
            url:
                "https://developer.mozilla.org/en-US/docs/Learn_web_development",
            featured: true
        },
        {
            id: "mit-intro-programming",
            title: "Introductory Programming",
            provider: "MIT OpenCourseWare",
            subject: "programming",
            level: "mixed",
            format: "course-materials",
            duration: "",
            cost: "free",
            certificateStatus: "no",
            certificateDetails:
                "MIT OpenCourseWare materials are available for independent study and do not provide a certificate or academic credit.",
            description:
                "Explore introductory programming courses and open study materials from the Massachusetts Institute of Technology.",
            skills: [
                "Programming",
                "Computer science",
                "Python",
                "Independent study"
            ],
            url:
                "https://ocw.mit.edu/collections/introductory-programming/",
            featured: true
        },
        {
            id: "openlearn-computing-it",
            title: "Introducing Computing and IT",
            provider: "OpenLearn",
            subject: "technology",
            level: "beginner",
            format: "self-paced",
            duration: "10 hours",
            cost: "free",
            certificateStatus: "yes",
            certificateDetails:
                "OpenLearn offers a free statement of participation and, on eligible courses, a digital badge. Check the course page for eligibility.",
            description:
                "Discover foundational computing and information technology concepts through an open learning resource.",
            skills: [
                "Computing",
                "Information technology",
                "Digital skills"
            ],
            url:
                "https://www.open.edu/openlearn/digital/free-courses",
            featured: false
        },
        {
            id: "openlearn-cyber-security",
            title: "Introduction to Cyber Security: Stay Safe Online",
            provider: "OpenLearn",
            subject: "technology",
            level: "beginner",
            format: "self-paced",
            duration: "24 hours",
            cost: "free",
            certificateStatus: "yes",
            certificateDetails:
                "OpenLearn offers a free statement of participation and, on eligible courses, a digital badge. Check the course page for eligibility.",
            description:
                "Explore online security risks and learn practical ways to improve your digital safety.",
            skills: [
                "Cybersecurity",
                "Online safety",
                "Digital literacy"
            ],
            url:
                "https://www.open.edu/openlearn/digital/free-courses",
            featured: true
        },
        {
            id: "khan-academy-computing",
            title: "Computing",
            provider: "Khan Academy",
            subject: "technology",
            level: "mixed",
            format: "self-paced",
            duration: "",
            cost: "free",
            certificateStatus: "no",
            certificateDetails:
                "This directory listing is for learning content. A course certificate is not advertised for this listing.",
            description:
                "Explore computing topics and practise foundational concepts through Khan Academy's learning materials.",
            skills: [
                "Computing",
                "Computer science",
                "Digital skills"
            ],
            url: "https://www.khanacademy.org/computing",
            featured: false
        },
        {
            id: "harvard-cs50x",
            title: "CS50x: Introduction to Computer Science",
            provider: "Harvard University",
            subject: "programming",
            level: "beginner",
            format: "structured-path",
            duration: "",
            cost: "free",
            certificateStatus: "paid",
            certificateDetails:
                "Free study access is available. Harvard's verified certificate option has separate eligibility and payment requirements; check the current course page.",
            description:
                "Study computer science fundamentals, problem solving, algorithms, and programming through Harvard's introductory course.",
            skills: [
                "Computer science",
                "Algorithms",
                "C",
                "Python",
                "Problem solving"
            ],
            url: "https://cs50.harvard.edu/x/",
            featured: true
        }
    ];

    /* -----------------------------------------------------
       2. HELPER FUNCTIONS
    ----------------------------------------------------- */

    function normalise(value) {
        return String(value || "")
            .toLowerCase()
            .trim()
            .replace(/\s+/g, " ");
    }

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, character => {
            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            };

            return entities[character];
        });
    }

    function getSubjectLabel(subject) {
        const labels = {
            technology: "Technology & IT",
            programming: "Programming",
            business: "Business",
            science: "Science",
            health: "Health",
            languages: "Languages",
            education: "Education",
            "personal-development": "Personal development"
        };

        return labels[subject] || "General learning";
    }

    function getLevelLabel(level) {
        const labels = {
            beginner: "Beginner",
            intermediate: "Intermediate",
            advanced: "Advanced",
            mixed: "Multiple levels"
        };

        return labels[level] || "Not specified";
    }

    function getFormatLabel(format) {
        const labels = {
            "self-paced": "Self-paced",
            "structured-path": "Structured learning path",
            "course-materials": "Open course materials"
        };

        return labels[format] || "Learning resource";
    }

    function getCertificateLabel(resource) {
        if (resource.certificateStatus === "yes") {
            return "Certificate / badge available";
        }

        if (resource.certificateStatus === "no") {
            return "No certificate offered";
        }

        if (resource.certificateStatus === "paid") {
            return "Paid certificate option";
        }

        return "Certificate details unconfirmed";
    }

    function getCostLabel(resource) {
        if (resource.cost === "free") {
            return "Free learning access";
        }

        if (resource.cost === "free-with-paid-certificate") {
            return "Free learning; certificate may cost extra";
        }

        if (resource.cost === "free-open-materials") {
            return "Free open learning materials";
        }

        return "Cost details need confirmation";
    }

    function resourceSearchText(resource) {
        return normalise([
            resource.title,
            resource.provider,
            resource.description,
            resource.subject,
            getSubjectLabel(resource.subject),
            resource.level,
            getLevelLabel(resource.level),
            resource.format,
            getFormatLabel(resource.format),
            resource.duration,
            resource.cost,
            getCostLabel(resource),
            resource.certificateStatus,
            getCertificateLabel(resource),
            resource.certificateDetails,
            ...(resource.skills || [])
        ].join(" "));
    }

    /* -----------------------------------------------------
       3. RENDER COURSE CARDS
    ----------------------------------------------------- */

    function createResourceCard(resource) {
        const skills = (resource.skills || [])
            .slice(0, 4)
            .map(skill => `
                <span class="card-tag">${escapeHTML(skill)}</span>
            `)
            .join("");

        const duration = resource.duration
            ? `<span>${escapeHTML(resource.duration)}</span>`
            : "";

        return `
            <article class="learning-card">
                <div class="card-topline">
                    <span class="provider-mark">
                        ${escapeHTML(resource.provider)}
                    </span>

                    <span class="status-label">
                        ${escapeHTML(getCostLabel(resource))}
                    </span>
                </div>

                <h3>${escapeHTML(resource.title)}</h3>

                <p class="provider-description">
                    ${escapeHTML(resource.description)}
                </p>

                <div class="card-tags">
                    <span class="card-tag">
                        ${escapeHTML(getSubjectLabel(resource.subject))}
                    </span>
                    ${skills}
                </div>

                <div class="card-meta">
                    <span>${escapeHTML(getLevelLabel(resource.level))}</span>
                    <span>${escapeHTML(getFormatLabel(resource.format))}</span>
                    ${duration}
                </div>

                <p class="certificate-info">
                    <strong>${escapeHTML(getCertificateLabel(resource))}</strong>
                    <span>${escapeHTML(resource.certificateDetails)}</span>
                </p>

                <a
                    class="card-link"
                    href="${escapeHTML(resource.url)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open ${escapeHTML(resource.title)} on the official provider website"
                >
                    Visit official learning resource
                    <span aria-hidden="true">↗</span>
                </a>
            </article>
        `;
    }

    /* -----------------------------------------------------
       4. FILTERING AND SEARCH
    ----------------------------------------------------- */

    function getSelectedValue(element) {
        return element ? element.value : "all";
    }

    function getFilteredResources() {
        const query = normalise(searchInput ? searchInput.value : "");
        const subject = getSelectedValue(subjectFilter);
        const level = getSelectedValue(levelFilter);
        const format = getSelectedValue(formatFilter);
        const certificate = getSelectedValue(certificateFilter);
        const sort = getSelectedValue(sortResources);

        let filtered = learningResources.filter(resource => {
            const matchesSearch =
                !query || resourceSearchText(resource).includes(query);

            const matchesSubject =
                subject === "all" || resource.subject === subject;

            const matchesLevel =
                level === "all" || resource.level === level;

            const matchesFormat =
                format === "all" || resource.format === format;

            const matchesCertificate = (() => {
                if (certificate === "all") return true;

                if (certificate === "unknown") {
                    return resource.certificateStatus === "unknown";
                }

                if (certificate === "yes") {
                    return resource.certificateStatus === "yes";
                }

                if (certificate === "no") {
                    return resource.certificateStatus === "no";
                }

                if (certificate === "paid") {
                    return resource.certificateStatus === "paid";
                }

                return true;
            })();

            return (
                matchesSearch &&
                matchesSubject &&
                matchesLevel &&
                matchesFormat &&
                matchesCertificate
            );
        });

        if (sort === "title-asc") {
            filtered.sort((a, b) => a.title.localeCompare(b.title));
        } else if (sort === "title-desc") {
            filtered.sort((a, b) => b.title.localeCompare(a.title));
        } else if (sort === "level") {
            const levelOrder = {
                beginner: 1,
                intermediate: 2,
                advanced: 3,
                mixed: 4
            };

            filtered.sort((a, b) =>
                (levelOrder[a.level] || 99) -
                (levelOrder[b.level] || 99)
            );
        } else {
            filtered.sort((a, b) =>
                Number(b.featured) - Number(a.featured) ||
                a.title.localeCompare(b.title)
            );
        }

        return filtered;
    }

    /* -----------------------------------------------------
       5. UPDATE THE PAGE
    ----------------------------------------------------- */

    function renderResources() {
        if (!learningGrid) return;

        const filteredResources = getFilteredResources();

        learningGrid.innerHTML = filteredResources
            .map(createResourceCard)
            .join("");

        if (resultsCount) {
            const count = filteredResources.length;
            resultsCount.textContent =
                `${count} learning ${count === 1 ? "opportunity" : "opportunities"} found`;
        }

        if (emptyState) {
            emptyState.hidden = filteredResources.length !== 0;
        }

        learningGrid.hidden = filteredResources.length === 0;
    }

    /* -----------------------------------------------------
       6. RESET SEARCH AND FILTERS
    ----------------------------------------------------- */

    function resetAllFilters() {
        if (searchInput) searchInput.value = "";
        if (subjectFilter) subjectFilter.value = "all";
        if (levelFilter) levelFilter.value = "all";
        if (formatFilter) formatFilter.value = "all";
        if (certificateFilter) certificateFilter.value = "all";
        if (sortResources) sortResources.value = "featured";

        const url = new URL(window.location.href);
        url.searchParams.delete("search");
        url.searchParams.delete("subject");

        window.history.replaceState({}, "", url);
        renderResources();
    }

    /* -----------------------------------------------------
       7. INITIALISE URL SEARCH

       Supports:
       free-learning.html?search=python
       free-learning.html?subject=programming
    ----------------------------------------------------- */

    const pageURL = new URL(window.location.href);
    const initialSearch = pageURL.searchParams.get("search") || "";
    const initialSubject = pageURL.searchParams.get("subject") || "";

    if (searchInput) {
        searchInput.value = initialSearch;
    }

    if (subjectFilter && initialSubject) {
        const validSubjects = Array.from(subjectFilter.options)
            .map(option => option.value);

        if (validSubjects.includes(initialSubject)) {
            subjectFilter.value = initialSubject;
        }
    }

    /* -----------------------------------------------------
       8. EVENT LISTENERS
    ----------------------------------------------------- */

    if (searchForm) {
        searchForm.addEventListener("submit", event => {
            event.preventDefault();

            const url = new URL(window.location.href);
            const query = searchInput ? searchInput.value.trim() : "";

            if (query) {
                url.searchParams.set("search", query);
            } else {
                url.searchParams.delete("search");
            }

            window.history.replaceState({}, "", url);
            renderResources();
        });
    }

    if (searchInput) {
        searchInput.addEventListener("input", renderResources);
    }

    [
        subjectFilter,
        levelFilter,
        formatFilter,
        certificateFilter,
        sortResources
    ].forEach(control => {
        if (control) {
            control.addEventListener("change", renderResources);
        }
    });

    if (resetFilters) {
        resetFilters.addEventListener("click", resetAllFilters);
    }

    if (emptyResetButton) {
        emptyResetButton.addEventListener("click", resetAllFilters);
    }

    /* -----------------------------------------------------
       9. MOBILE NAVIGATION
    ----------------------------------------------------- */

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
            if (event.key === "Escape") closeMenu();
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
            if (window.innerWidth > 800) closeMenu();
        });
    }

    /* -----------------------------------------------------
       10. FIRST RENDER
    ----------------------------------------------------- */

    renderResources();
});
