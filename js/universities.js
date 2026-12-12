
/* =====================================================
   INGOMSO NEXA — UNIVERSITY LEARNING DIRECTORY
   File: scripts/universities.js
===================================================== */

document.addEventListener("DOMContentLoaded", () => {
    /* ---------- ELEMENTS ---------- */

    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    const searchForm = document.getElementById("universitySearchForm");
    const searchInput = document.getElementById("universitySearch");

    const regionFilter = document.getElementById("regionFilter");
    const resourceTypeFilter = document.getElementById("resourceTypeFilter");
    const subjectAreaFilter = document.getElementById("subjectAreaFilter");
    const certificateFilter = document.getElementById("certificateFilter");
    const universitySort = document.getElementById("universitySort");

    const universityGrid = document.getElementById("universityGrid");
    const resultsCount = document.getElementById("universityResultsCount");
    const emptyState = document.getElementById("universityEmptyState");

    const resetButton = document.getElementById("resetUniversityFilters");
    const clearSearchButton = document.getElementById("clearUniversitySearch");
    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    /* ---------- UNIVERSITY DIRECTORY DATA ---------- */

    const universities = [
        {
            id: "mit-ocw",
            name: "MIT OpenCourseWare",
            institution: "Massachusetts Institute of Technology",
            country: "United States",
            region: "north-america",
            resourceType: "open-courseware",
            subjects: [
                "technology",
                "science",
                "engineering",
                "business"
            ],
            description:
                "Explore free course materials drawn from MIT subjects, including lecture notes, assignments, reading lists, and selected course resources.",
            resourceDescription: "Open courseware",
            access: "Free course materials",
            certificateStatus: "no-certificate",
            credentialDetails:
                "MIT OpenCourseWare provides materials for independent study. It does not award certificates or academic credit.",
            url: "https://ocw.mit.edu/",
            featured: true
        },
        {
            id: "yale-open-courses",
            name: "Open Yale Courses",
            institution: "Yale University",
            country: "United States",
            region: "north-america",
            resourceType: "open-lectures",
            subjects: [
                "humanities",
                "science",
                "business",
                "multiple"
            ],
            description:
                "Access selected Yale lectures, transcripts, and course materials covering subjects across the humanities, social sciences, and sciences.",
            resourceDescription: "Open lectures and course materials",
            access: "Free public access",
            certificateStatus: "no-certificate",
            credentialDetails:
                "Open Yale Courses is intended for independent learning and does not provide course credit, a degree, or a completion certificate.",
            url: "https://oyc.yale.edu/",
            featured: true
        },
        {
            id: "harvard-free-courses",
            name: "Harvard University",
            institution: "Harvard University",
            country: "United States",
            region: "north-america",
            resourceType: "online-courses",
            subjects: [
                "technology",
                "business",
                "science",
                "health",
                "humanities",
                "multiple"
            ],
            description:
                "Explore Harvard's official catalogue of free online courses across subjects such as computer science, business, health, and the humanities.",
            resourceDescription: "Online courses",
            access: "Free courses available",
            certificateStatus: "unknown",
            credentialDetails:
                "Course conditions vary. A free course may not include a certificate, and some certificate options require payment. Check each course listing.",
            url: "https://pll.harvard.edu/catalog/free",
            featured: true
        },
        {
            id: "open-university-openlearn",
            name: "The Open University — OpenLearn",
            institution: "The Open University",
            country: "United Kingdom",
            region: "europe",
            resourceType: "online-courses",
            subjects: [
                "technology",
                "business",
                "science",
                "health",
                "humanities",
                "multiple"
            ],
            description:
                "Discover free online courses covering a wide range of topics, with learning activities and options for independent study.",
            resourceDescription: "Free online courses",
            access: "Free course access",
            certificateStatus: "certificate",
            credentialDetails:
                "Eligible OpenLearn courses may offer a free statement of participation or digital badge. These are not the same as an accredited university qualification.",
            url: "https://www.open.edu/openlearn/",
            featured: true
        },
        {
            id: "stanford-online",
            name: "Stanford Online",
            institution: "Stanford University",
            country: "United States",
            region: "north-america",
            resourceType: "online-courses",
            subjects: [
                "technology",
                "business",
                "science",
                "engineering",
                "multiple"
            ],
            description:
                "Explore Stanford's online learning catalogue, including selected free courses and educational opportunities across multiple disciplines.",
            resourceDescription: "Online courses",
            access: "Free options available",
            certificateStatus: "unknown",
            credentialDetails:
                "Availability, fees, certificates, and eligibility vary by course. Confirm the terms on the official course page.",
            url: "https://online.stanford.edu/",
            featured: true
        },
        {
            id: "edinburgh-open",
            name: "University of Edinburgh",
            institution: "The University of Edinburgh",
            country: "United Kingdom",
            region: "europe",
            resourceType: "mixed",
            subjects: [
                "technology",
                "science",
                "humanities",
                "health",
                "multiple"
            ],
            description:
                "Explore the university's digital learning and open educational initiatives to find publicly accessible learning resources and online course opportunities.",
            resourceDescription: "Online learning and open resources",
            access: "Check individual resources",
            certificateStatus: "unknown",
            credentialDetails:
                "Access arrangements and credential options depend on the specific resource or course. Check its official details before enrolling.",
            url: "https://www.ed.ac.uk/",
            featured: false
        },
        {
            id: "uct-openuct",
            name: "University of Cape Town — OpenUCT",
            institution: "University of Cape Town",
            country: "South Africa",
            region: "africa",
            resourceType: "open-courseware",
            subjects: [
                "technology",
                "science",
                "health",
                "humanities",
                "multiple"
            ],
            description:
                "Explore UCT's open-access research and educational repository for publicly available scholarly and learning resources.",
            resourceDescription: "Open-access educational resources",
            access: "Open resources available",
            certificateStatus: "unknown",
            credentialDetails:
                "Open-access repository materials are not necessarily structured courses and do not automatically include a certificate or academic credit.",
            url: "https://open.uct.ac.za/",
            featured: true
        },
        {
            id: "carnegie-mellon-oli",
            name: "Open Learning Initiative",
            institution: "Carnegie Mellon University",
            country: "United States",
            region: "north-america",
            resourceType: "online-courses",
            subjects: [
                "technology",
                "science",
                "business",
                "multiple"
            ],
            description:
                "Discover research-informed online learning resources and courses developed through Carnegie Mellon University's Open Learning Initiative.",
            resourceDescription: "Online courses and learning resources",
            access: "Check individual courses",
            certificateStatus: "unknown",
            credentialDetails:
                "Course access, availability, and any credential options depend on the individual offering. Check the current course information.",
            url: "https://oli.cmu.edu/",
            featured: false
        }
    ];

    /* ---------- LABELS ---------- */

    const regionLabels = {
        africa: "Africa",
        "north-america": "North America",
        europe: "Europe",
        asia: "Asia",
        oceania: "Oceania",
        global: "Global"
    };

    const subjectLabels = {
        technology: "Technology & computing",
        business: "Business & economics",
        science: "Science & mathematics",
        humanities: "Humanities & social sciences",
        health: "Health & medicine",
        engineering: "Engineering",
        multiple: "Multiple subjects"
    };

    const resourceTypeLabels = {
        "open-courseware": "Open courseware",
        "online-courses": "Online courses",
        "open-lectures": "Open lectures",
        mixed: "Multiple resource types"
    };

    const certificateLabels = {
        certificate: "Certificate or badge option",
        "no-certificate": "No certificate offered",
        credit: "Academic credit option",
        unknown: "Check provider details"
    };

    /* ---------- HELPER FUNCTIONS ---------- */

    function normalise(value) {
        return String(value || "")
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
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

    function getRegionLabel(region) {
        return regionLabels[region] || "Region not specified";
    }

    function getSubjectLabel(subject) {
        return subjectLabels[subject] || subject;
    }

    function getResourceTypeLabel(type) {
        return resourceTypeLabels[type] || "Learning resources";
    }

    function getCertificateLabel(status) {
        return certificateLabels[status] || "Check provider details";
    }

    function getSearchText(university) {
        return normalise([
            university.name,
            university.institution,
            university.country,
            university.region,
            getRegionLabel(university.region),
            university.description,
            university.resourceDescription,
            university.access,
            university.credentialDetails,
            university.certificateStatus,
            getCertificateLabel(university.certificateStatus),
            getResourceTypeLabel(university.resourceType),
            ...(university.subjects || []).map(getSubjectLabel),
            ...(university.subjects || [])
        ].join(" "));
    }

    /* ---------- BUILD UNIVERSITY CARDS ---------- */

    function createUniversityCard(university) {
        const subjectsHTML = university.subjects
            .map(subject => `
                <span class="university-subject-tag">
                    ${escapeHTML(getSubjectLabel(subject))}
                </span>
            `)
            .join("");

        return `
            <article class="university-card">

                <div class="university-card-top">
                    <span class="university-region">
                        ${escapeHTML(getRegionLabel(university.region))}
                    </span>

                    <span class="university-access">
                        ${escapeHTML(university.access)}
                    </span>
                </div>

                <h3>${escapeHTML(university.name)}</h3>

                <p class="university-location">
                    ${escapeHTML(university.institution)}
                    · ${escapeHTML(university.country)}
                </p>

                <p class="university-description">
                    ${escapeHTML(university.description)}
                </p>

                <h4>Subject areas</h4>

                <div class="university-subjects">
                    ${subjectsHTML}
                </div>

                <p class="university-resource-type">
                    Resource type:
                    ${escapeHTML(
                        getResourceTypeLabel(university.resourceType)
                    )}
                </p>

                <p class="university-credential-note">
                    <strong>
                        ${escapeHTML(
                            getCertificateLabel(
                                university.certificateStatus
                            )
                        )}
                    </strong>
                    <br>
                    ${escapeHTML(university.credentialDetails)}
                </p>

                <a
                    class="university-link"
                    href="${escapeHTML(university.url)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit the official learning resources for ${escapeHTML(university.name)}"
                >
                    Explore official resources
                    <span aria-hidden="true">↗</span>
                </a>

            </article>
        `;
    }

    /* ---------- FILTER THE DIRECTORY ---------- */

    function getFilteredUniversities() {
        const query = normalise(searchInput?.value || "");
        const region = regionFilter?.value || "all";
        const resourceType = resourceTypeFilter?.value || "all";
        const subjectArea = subjectAreaFilter?.value || "all";
        const certificate = certificateFilter?.value || "all";
        const sort = universitySort?.value || "featured";

        let results = universities.filter(university => {
            const matchesSearch =
                !query || getSearchText(university).includes(query);

            const matchesRegion =
                region === "all" || university.region === region;

            const matchesResourceType =
                resourceType === "all" ||
                university.resourceType === resourceType;

            const matchesSubject =
                subjectArea === "all" ||
                university.subjects.includes(subjectArea);

            const matchesCertificate =
                certificate === "all" ||
                university.certificateStatus === certificate;

            return (
                matchesSearch &&
                matchesRegion &&
                matchesResourceType &&
                matchesSubject &&
                matchesCertificate
            );
        });

        if (sort === "name-asc") {
            results.sort((a, b) => a.name.localeCompare(b.name));
        } else if (sort === "name-desc") {
            results.sort((a, b) => b.name.localeCompare(a.name));
        } else if (sort === "region") {
            results.sort((a, b) =>
                getRegionLabel(a.region).localeCompare(
                    getRegionLabel(b.region)
                ) || a.name.localeCompare(b.name)
            );
        } else {
            results.sort((a, b) =>
                Number(b.featured) - Number(a.featured) ||
                a.name.localeCompare(b.name)
            );
        }

        return results;
    }

    /* ---------- RENDER RESULTS ---------- */

    function renderUniversities() {
        if (!universityGrid) return;

        const results = getFilteredUniversities();

        universityGrid.innerHTML = results
            .map(createUniversityCard)
            .join("");

        universityGrid.hidden = results.length === 0;

        if (resultsCount) {
            const count = results.length;

            resultsCount.textContent =
                `${count} ${count === 1 ? "university or institution" : "universities and institutions"} found`;
        }

        if (emptyState) {
            emptyState.hidden = results.length !== 0;
        }
    }

    /* ---------- UPDATE URL SEARCH ---------- */

    function updateURLSearch() {
        const url = new URL(window.location.href);
        const query = searchInput?.value.trim() || "";

        if (query) {
            url.searchParams.set("search", query);
        } else {
            url.searchParams.delete("search");
        }

        window.history.replaceState({}, "", url);
    }

    /* ---------- RESET FILTERS ---------- */

    function resetAllFilters() {
        if (searchInput) searchInput.value = "";
        if (regionFilter) regionFilter.value = "all";
        if (resourceTypeFilter) resourceTypeFilter.value = "all";
        if (subjectAreaFilter) subjectAreaFilter.value = "all";
        if (certificateFilter) certificateFilter.value = "all";
        if (universitySort) universitySort.value = "featured";

        const url = new URL(window.location.href);
        url.searchParams.delete("search");
        url.searchParams.delete("region");
        url.searchParams.delete("subject");

        window.history.replaceState({}, "", url);

        renderUniversities();
    }

    /* ---------- INITIALISE URL PARAMETERS ---------- */

    const initialURL = new URL(window.location.href);
    const initialSearch = initialURL.searchParams.get("search") || "";
    const initialRegion = initialURL.searchParams.get("region") || "";
    const initialSubject = initialURL.searchParams.get("subject") || "";

    if (searchInput) {
        searchInput.value = initialSearch;
    }

    if (
        regionFilter &&
        Array.from(regionFilter.options).some(
            option => option.value === initialRegion
        )
    ) {
        regionFilter.value = initialRegion;
    }

    if (
        subjectAreaFilter &&
        Array.from(subjectAreaFilter.options).some(
            option => option.value === initialSubject
        )
    ) {
        subjectAreaFilter.value = initialSubject;
    }

    /* ---------- SEARCH EVENTS ---------- */

    if (searchForm) {
        searchForm.addEventListener("submit", event => {
            event.preventDefault();
            updateURLSearch();
            renderUniversities();
        });
    }

    if (searchInput) {
        searchInput.addEventListener("input", () => {
            renderUniversities();
        });

        searchInput.addEventListener("change", updateURLSearch);
    }

    /* ---------- FILTER EVENTS ---------- */

    [
        regionFilter,
        resourceTypeFilter,
        subjectAreaFilter,
        certificateFilter,
        universitySort
    ].forEach(control => {
        if (control) {
            control.addEventListener("change", renderUniversities);
        }
    });

    if (resetButton) {
        resetButton.addEventListener("click", resetAllFilters);
    }

    if (clearSearchButton) {
        clearSearchButton.addEventListener("click", resetAllFilters);
    }

    /* ---------- MOBILE NAVIGATION ---------- */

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

    /* ---------- FIRST RENDER ---------- */

    renderUniversities();
});
