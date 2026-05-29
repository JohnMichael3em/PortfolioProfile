/**
 * PORTFOLIO CONFIGURATION
 *
 * This file contains all the easy-to-edit settings for your portfolio.
 * Modify values here to customize your site without editing JavaScript directly.
 *
 * To use this configuration, import and use these settings in your main script.
 */

const portfolioConfig = {
  // ============================
  // SITE INFORMATION
  // ============================
  site: {
    title: "My Portfolio - BSIT Student & Front End Developer",
    description: "Welcome to my portfolio showcasing my projects and skills",
    author: "Your Name",
    year: 2026,
  },

  // ============================
  // HERO SECTION
  // ============================
  hero: {
    mainHeading: "Welcome to My Portfolio",
    subHeading:
      "Passionate about creating beautiful, functional web experiences",

    // Typing animation phrases - Edit these to change what appears
    typingPhrases: [
      "I'm a BSIT Student",
      "I'm a Front End Developer",
      "I'm a Full Stack Developer", // Add more phrases if desired
      "I'm a Tech Enthusiast",
    ],

    // Typing animation speed settings (in milliseconds)
    typingSpeed: {
      typeSpeed: 100, // Speed when adding characters
      deleteSpeed: 50, // Speed when deleting characters
      pauseBetween: 2000, // Pause between phrases
    },

    // Call-to-action button
    ctaButton: {
      text: "View My Work",
      link: "#projects",
    },
  },

  // ============================
  // NAVIGATION
  // ============================
  navigation: {
    brandName: "Portfolio",
    links: [
      { text: "Home", link: "#hero" },
      { text: "Tech Stack", link: "#tech-stack" },
      { text: "Projects", link: "#projects" },
      { text: "Contact", link: "#contact" },
    ],
  },

  // ============================
  // TECH STACK & PROFICIENCY
  // ============================
  techStack: {
    sectionTitle: "Tech Stack & Proficiency",

    // Technologies with proficiency levels (0-100)
    technologies: [
      { name: "Python", proficiency: 90 },
      { name: "PHP", proficiency: 85 },
      { name: "C#", proficiency: 88 },
      { name: "Laravel", proficiency: 92 },
      { name: "Flask", proficiency: 87 },
      { name: "ASP.NET Core", proficiency: 86 },
      { name: "SQLite", proficiency: 89 },
      { name: "Firebase", proficiency: 84 },
    ],
  },

  // ============================
  // PROJECTS
  // ============================
  projects: {
    sectionTitle: "Featured Projects",

    // Carousel auto-advance interval (in milliseconds)
    carouselAutoAdvanceInterval: 4000,

    // Project items
    items: [
      {
        id: "sonarsight",
        title: "SonarSight",
        image:
          "https://via.placeholder.com/600x400/FF6B35/FFFFFF?text=SonarSight",
        description:
          "An advanced audio visualization and analysis application leveraging Web Audio APIs for real-time spectral analysis.",
        technologies: ["HTML5", "CSS3", "Vanilla JavaScript", "Web Audio API"],
        features: [
          "Real-time audio visualization",
          "Frequency spectrum analysis",
          "Interactive controls",
          "Multiple visualization modes",
        ],
        challenge:
          "The main challenge was handling high-frequency updates efficiently.",
        solution:
          "I optimized rendering through RequestAnimationFrame and used typed arrays for performance.",
      },
      {
        id: "plv-onesys",
        title: "PLV OneSys",
        image:
          "https://via.placeholder.com/600x400/FF7F50/FFFFFF?text=PLV+OneSys",
        description:
          "An integrated enterprise resource planning system for comprehensive business management.",
        technologies: ["C#", "ASP.NET Core", "Laravel", "SQLite", "Firebase"],
        features: [
          "Integrated inventory management",
          "Sales and order tracking",
          "Customer relationship management",
          "Real-time analytics dashboard",
        ],
        challenge:
          "Managing complex data relationships required careful database architecture.",
        solution:
          "I implemented a microservices approach with clear separation of concerns.",
      },
      {
        id: "ojt-tracker-api",
        title: "OJT Tracker API",
        image:
          "https://via.placeholder.com/600x400/FFA500/FFFFFF?text=OJT+Tracker+API",
        description:
          "A robust RESTful API designed to manage On-the-Job Training programs.",
        technologies: ["Python", "Flask", "SQLite", "Firebase"],
        features: [
          "RESTful API design",
          "User authentication and authorization",
          "Real-time progress tracking",
          "Comprehensive logging system",
        ],
        challenge:
          "Building a scalable API required implementing proper authentication and caching.",
        solution: "I used JWT tokens and Redis for optimization.",
      },
    ],
  },

  // ============================
  // CONTACT SECTION
  // ============================
  contact: {
    sectionTitle: "Get In Touch",
    description:
      "I'm always interested in hearing about new projects and opportunities.",
    formFields: [
      {
        id: "name",
        type: "text",
        placeholder: "Your Name",
        required: true,
      },
      {
        id: "email",
        type: "email",
        placeholder: "Your Email",
        required: true,
      },
      {
        id: "message",
        type: "textarea",
        placeholder: "Your Message",
        rows: 6,
        required: true,
      },
    ],
    submitButtonText: "Send Message",
    successMessage: "Thank you for your message! I will get back to you soon.",
  },

  // ============================
  // FOOTER
  // ============================
  footer: {
    copyrightText: "© 2026 My Portfolio. All rights reserved.",
    socialLinks: [
      { text: "GitHub", url: "https://github.com/yourname" },
      { text: "LinkedIn", url: "https://linkedin.com/in/yourname" },
      { text: "Twitter", url: "https://twitter.com/yourname" },
    ],
  },

  // ============================
  // THEME & COLORS
  // ============================
  theme: {
    defaultTheme: "light", // 'light' or 'dark'

    colors: {
      light: {
        bgPrimary: "#FFFFFF",
        bgSecondary: "#F8F9FA",
        textPrimary: "#2D3436",
        textSecondary: "#636E72",
        accentPrimary: "#FF6B35",
        accentSecondary: "#FF7F50",
        borderColor: "#E0E0E0",
      },
      dark: {
        bgPrimary: "#1A1A1A",
        bgSecondary: "#2D2D2D",
        textPrimary: "#E0E0E0",
        textSecondary: "#B0B0B0",
        accentPrimary: "#FF6B35",
        accentSecondary: "#FF7F50",
        borderColor: "#404040",
      },
    },
  },

  // ============================
  // ANIMATIONS
  // ============================
  animations: {
    // Profile portrait float animation
    portraitFloat: {
      duration: 4000, // in milliseconds
      distance: 20, // in pixels
    },

    // Floating logos drift animation
    logoDrift: {
      duration: 6000, // in milliseconds
      delays: [0, 1000, 2000], // Delays for each logo
    },

    // Smooth transitions
    transitionDuration: 300, // in milliseconds
  },

  // ============================
  // DEVELOPER NOTES
  // ============================
  // To use this configuration in your script.js:
  //
  // 1. Import this file: <script src="config.js"></script>
  // 2. Access values: portfolioConfig.hero.typingPhrases
  // 3. Update dynamically: portfolioConfig.techStack.technologies.push({...})
  //
  // Example:
  // const phrases = portfolioConfig.hero.typingPhrases;
  // const avgProf = calculateAverage(portfolioConfig.techStack.technologies);
};

// ============================
// EXPORT FOR USE
// ============================

// If using modules, uncomment below:
// export default portfolioConfig;

// Otherwise, it's globally available as window.portfolioConfig
