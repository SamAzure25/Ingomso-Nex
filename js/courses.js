/*
 * INGOMSONEXA — COURSE DIRECTORY DATA
 *
 * Verify course availability, prices, certificates and links
 * with each official provider before publishing.
 */

const courses = [
    {
        id: "cisco-intro-cybersecurity",
        title: "Introduction to Cybersecurity",
        provider: "Cisco Networking Academy",
        category: "Technology",
        priceType: "free",
        price: "Free",
        level: "Beginner",
        duration: "Check provider",
        description:
            "Explore cybersecurity concepts, common online threats and ways to protect digital information.",
        url: "https://www.netacad.com/",
        initials: "CS",
        tone: "tone-blue"
    },
    {
        id: "cisco-python",
        title: "Python Essentials",
        provider: "Cisco Networking Academy",
        category: "Programming",
        priceType: "free",
        price: "Free",
        level: "Beginner",
        duration: "Check provider",
        description:
            "Start exploring Python programming, fundamental concepts and practical coding skills.",
        url: "https://www.netacad.com/",
        initials: "Py",
        tone: "tone-green"
    },
    {
        id: "microsoft-learn-azure",
        title: "Azure Learning Paths",
        provider: "Microsoft Learn",
        category: "Technology",
        priceType: "free",
        price: "Free learning content",
        level: "Beginner–Advanced",
        duration: "Self-paced",
        description:
            "Explore guided learning paths covering cloud concepts, Azure services and Microsoft technologies.",
        url: "https://learn.microsoft.com/training/",
        initials: "MS",
        tone: "tone-blue"
    },
    {
        id: "freecodecamp-web",
        title: "Web Development Learning",
        provider: "freeCodeCamp",
        category: "Programming",
        priceType: "free",
        price: "Free",
        level: "Beginner",
        duration: "Self-paced",
        description:
            "Develop your understanding of web development through interactive lessons and coding projects.",
        url: "https://www.freecodecamp.org/learn/",
        initials: "</>",
        tone: "tone-purple"
    },
    {
        id: "ibm-skillsbuild",
        title: "Digital Skills and AI",
        provider: "IBM SkillsBuild",
        category: "Technology",
        priceType: "free",
        price: "Free learning options",
        level: "Varies",
        duration: "Check provider",
        description:
            "Explore digital skills, artificial intelligence and career learning opportunities.",
        url: "https://skillsbuild.org/",
        initials: "IBM",
        tone: "tone-orange"
    },
    {
        id: "google-skillshop",
        title: "Digital Marketing Learning",
        provider: "Google Skillshop",
        category: "Marketing",
        priceType: "free",
        price: "Check individual course",
        level: "Varies",
        duration: "Self-paced options",
        description:
            "Discover training on Google's advertising and marketing tools, with assessments where available.",
        url: "https://skillshop.withgoogle.com/",
        initials: "G",
        tone: "tone-green"
    },
    {
        id: "coursera-data-analytics",
        title: "Professional Data Analytics",
        provider: "Coursera",
        category: "Data & Analytics",
        priceType: "paid",
        price: "Price varies",
        level: "Beginner",
        duration: "Check provider",
        description:
            "Explore structured data analytics programmes and professional learning options.",
        url: "https://www.coursera.org/",
        initials: "DA",
        tone: "tone-blue"
    },
    {
        id: "coursera-project-management",
        title: "Project Management",
        provider: "Coursera",
        category: "Business",
        priceType: "paid",
        price: "Price varies",
        level: "Beginner",
        duration: "Check provider",
        description:
            "Explore project planning, team coordination and project management learning pathways.",
        url: "https://www.coursera.org/",
        initials: "PM",
        tone: "tone-orange"
    },
    {
        id: "coursera-ux-design",
        title: "UX Design Learning",
        provider: "Coursera",
        category: "Design",
        priceType: "paid",
        price: "Price varies",
        level: "Beginner",
        duration: "Check provider",
        description:
            "Explore user experience principles, design workflows and user-centred product development.",
        url: "https://www.coursera.org/",
        initials: "UX",
        tone: "tone-purple"
    }
];

/*
 * These records are directory suggestions, not a guarantee
 * that every course is currently available at the displayed price.
 *
 * Replace generic provider links with the exact official course URL
 * after verifying the specific course.
 */