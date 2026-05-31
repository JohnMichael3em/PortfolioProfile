// ============================================
// PORTFOLIO - COMPLETE SCRIPTS
// Vanilla JavaScript | ES6+
// ============================================

// ============================================
// ELEMENT REFERENCES
// ============================================

const htmlElement = document.documentElement;
const body = document.body;
const header = document.getElementById("header");
const logo = document.querySelector(".logo");
const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.querySelector(".sidebar-overlay");
const themeToggle = document.querySelector(".theme-toggle");
const profileImg = document.getElementById("profile-img");

// Hero elements
const typingText = document.getElementById("typing-text");
const cursor = document.querySelector(".cursor");
const htmlIcon = document.getElementById("htmlIcon");
const cssIcon = document.getElementById("cssIcon");
const javaIcon = document.getElementById("javaIcon");

// Tech stack elements
const techGrid = document.getElementById("techGrid");
const proficiencyCircle = document.getElementById("proficiencyCircle");
const averagePercentage = document.getElementById("averagePercentage");

// Academic projects elements
const carouselTrack = document.getElementById("carouselTrack");
const carouselContainer = document.getElementById("carouselContainer");
const carouselBtnLeft = document.getElementById("carouselBtnLeft");
const carouselBtnRight = document.getElementById("carouselBtnRight");
const heroBackground = document.getElementById("heroBackground");
const heroTitle = document.getElementById("heroTitle");
const heroDescription = document.getElementById("heroDescription");

// Modal elements
const modalBackdrop = document.getElementById("modalBackdrop");
const projectModal = document.getElementById("projectModal");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const modalNavLeft = document.getElementById("modalNavLeft");
const modalNavRight = document.getElementById("modalNavRight");
const modalImage = document.getElementById("modalImage");
const modalProjectTitle = document.getElementById("modalProjectTitle");
const modalImageCounter = document.getElementById("modalImageCounter");

// Contact elements
const contactForm = document.getElementById("contactForm");
const contactName = document.getElementById("contactName");
const contactEmail = document.getElementById("contactEmail");
const contactMessage = document.getElementById("contactMessage");

// ============================================
// THEME SYSTEM
// ============================================

class ThemeManager {
  constructor() {
    this.currentTheme = localStorage.getItem("theme") || "dark";
    this.init();
  }

  init() {
    this.applyTheme(this.currentTheme);
    if (themeToggle) {
      themeToggle.addEventListener("click", () => this.toggle());
    }
  }

  applyTheme(theme) {
    htmlElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
    this.currentTheme = theme;

    // Swap profile image based on theme
    if (profileImg) {
      profileImg.src = theme === "light" ? "glass-profile.png" : "profile.png";
    }

    // Update theme toggle button text
    if (themeToggle) {
      themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
    }
  }

  toggle() {
    const newTheme = this.currentTheme === "dark" ? "light" : "dark";
    this.applyTheme(newTheme);
  }
}

const themeManager = new ThemeManager();

// ============================================
// HEADER SCROLL EFFECT
// ============================================

class HeaderManager {
  constructor() {
    window.addEventListener("scroll", () => this.handleScroll());
  }

  handleScroll() {
    const scrollPosition = window.scrollY;
    if (scrollPosition > 50) {
      header.classList.add("scroll-transparent");
    } else {
      header.classList.remove("scroll-transparent");
    }
  }
}

const headerManager = new HeaderManager();

// ============================================
// SIDEBAR MANAGEMENT
// ============================================

class SidebarManager {
  constructor() {
    this.isOpen = false;
    this.init();
  }

  init() {
    // Logo click to toggle sidebar
    if (logo) {
      logo.addEventListener("click", () => this.toggle());
    }

    // Close button
    const closeBtn = document.querySelector(".sidebar-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => this.close());
    }

    // Overlay click to close
    if (sidebarOverlay) {
      sidebarOverlay.addEventListener("click", () => this.close());
    }

    // Nav links click to close
    const navLinks = document.querySelectorAll(".sidebar-nav-link");
    navLinks.forEach((link) => {
      link.addEventListener("click", () => this.close());
    });
  }

  toggle() {
    if (this.isOpen) {
      this.close();
    } else {
      this.open();
    }
  }

  open() {
    if (sidebar) sidebar.classList.add("active");
    if (sidebarOverlay) sidebarOverlay.classList.add("active");
    header.classList.add("sidebar-open");
    this.isOpen = true;
  }

  close() {
    if (sidebar) sidebar.classList.remove("active");
    if (sidebarOverlay) sidebarOverlay.classList.remove("active");
    header.classList.remove("sidebar-open");
    this.isOpen = false;
  }
}

const sidebarManager = new SidebarManager();

// ============================================
// TYPING ANIMATION
// ============================================

class TypingAnimation {
  constructor() {
    this.phrases = [
      "I'm a BSIT Student",
      "Aspiring Front End Developer",
      "Aspiring UI/UX Designer",
      "Aspiring QA Tester",
      "Aspiring QA Lead",
    ];
    this.currentPhrase = 0;
    this.currentChar = 0;
    this.isDeleting = false;
    this.speed = 100;
    this.delayBetweenPhrases = 2000;
    this.startTyping();
  }

  startTyping() {
    setTimeout(() => this.type(), 500);
  }

  type() {
    const phrase = this.phrases[this.currentPhrase];

    if (!this.isDeleting) {
      // Typing
      if (this.currentChar < phrase.length) {
        typingText.textContent = phrase.substring(0, this.currentChar + 1);
        this.currentChar++;
        setTimeout(() => this.type(), this.speed);
      } else {
        // Finished typing, wait then start deleting
        this.isDeleting = true;
        setTimeout(() => this.type(), this.delayBetweenPhrases);
      }
    } else {
      // Deleting
      if (this.currentChar > 0) {
        typingText.textContent = phrase.substring(0, this.currentChar - 1);
        this.currentChar--;
        setTimeout(() => this.type(), this.speed / 2);
      } else {
        // Finished deleting, move to next phrase
        this.isDeleting = false;
        this.currentPhrase = (this.currentPhrase + 1) % this.phrases.length;
        setTimeout(() => this.type(), 500);
      }
    }
  }
}

const typing = new TypingAnimation();

// ============================================
// FLOATING ICONS & CLICK HANDLERS
// ============================================

class FloatingIconsManager {
  constructor() {
    this.init();
  }

  init() {
    const icons = [htmlIcon, cssIcon, javaIcon];
    icons.forEach((icon) => {
      if (icon) {
        icon.addEventListener("click", () => this.scrollToTechStack());
      }
    });
  }

  scrollToTechStack() {
    const techStackSection = document.getElementById("tech-stack");
    if (techStackSection) {
      techStackSection.scrollIntoView({ behavior: "smooth" });
    }
  }
}

const floatingIcons = new FloatingIconsManager();

// ============================================
// TECH STACK
// ============================================

class TechStackManager {
  constructor() {
    this.techItems = [
      {
        name: "HTML",
        proficiency: 80,
        icon: "html.png",
        description: "Expert in semantic HTML5",
      },
      {
        name: "CSS",
        proficiency: 70,
        icon: "css.png",
        description: "Proficient in responsive design",
      },
      {
        name: "JavaScript",
        proficiency: 60,
        icon: "javascript.png",
        description: "Intermediate ES6+ skills",
      },
      {
        name: "Python",
        proficiency: 60,
        icon: "python.png",
        description: "Comfortable with backend tasks",
      },
      {
        name: "SQL",
        proficiency: 60,
        icon: "sql.png",
        description: "Database query expertise",
      },
      {
        name: "MySQL",
        proficiency: 50,
        icon: "Mysql.png",
        description: "Database management",
      },
      {
        name: "PostgreSQL",
        proficiency: 40,
        icon: "Postgresql.png",
        description: "Advanced SQL concepts",
      },
      {
        name: "Laravel",
        proficiency: 30,
        icon: "laravel.png",
        description: "Web framework basics",
      },
      {
        name: "SQLite",
        proficiency: 30,
        icon: "Sqlite.png",
        description: "Embedded database",
      },
    ];
    this.init();
  }

  init() {
    this.renderTechCards();
    this.calculateAverageProficiency();
  }

  renderTechCards() {
    if (!techGrid) return;

    techGrid.innerHTML = "";
    this.techItems.forEach((item) => {
      const card = document.createElement("div");
      card.className = "tech-card";
      card.innerHTML = `
        <div class="tech-card-front">
          <img src="${item.icon}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: contain;">
          <div class="tech-name">${item.name}</div>
          <div class="progress-bar">
            <div class="progress-fill" style="width: ${item.proficiency}%"></div>
          </div>
          <div style="font-size: 0.85rem; color: var(--accent-color); font-weight: 600;">${item.proficiency}%</div>
        </div>
        <div class="tech-card-back">
          <span>${item.description}</span>
        </div>
      `;

      card.addEventListener("click", () => this.flipCard(card));
      card.addEventListener("mouseenter", () => this.flipCard(card));
      card.addEventListener("mouseleave", () => this.unflipCard(card));

      techGrid.appendChild(card);
    });
  }

  flipCard(card) {
    card.classList.add("flipped");
  }

  unflipCard(card) {
    card.classList.remove("flipped");
  }

  calculateAverageProficiency() {
    // Calculate the average proficiency
    const average = Math.round(
      this.techItems.reduce((sum, item) => sum + item.proficiency, 0) /
        this.techItems.length,
    );

    // Update the percentage text
    if (averagePercentage) {
      averagePercentage.textContent = `${average}%`;
    }

    // Update the circular progress bar
    if (proficiencyCircle) {
      // SVG circle radius is 90px (as per viewBox="0 0 200 200" with cx="100" cy="100" r="90")
      const radius = 90;
      const circumference = 2 * Math.PI * radius; // ~565.48px

      // Calculate the offset: start at full (empty), move backward based on percentage
      // strokeDasharray shows the full circle, strokeDashoffset hides part of it
      const offset = circumference - (average / 100) * circumference;

      // Smoothly animate the stroke offset
      proficiencyCircle.style.strokeDashoffset = offset;

      // Optional: Log for debugging
      console.log(
        `Average Proficiency: ${average}% | Offset: ${offset.toFixed(2)}px`,
      );
    }
  }
}

const techStack = new TechStackManager();

// ============================================
// ACADEMIC PROJECTS (CAROUSEL & MODAL)
// ============================================

class AcademicProjectsManager {
  constructor() {
    this.projects = [
      {
        name: "SonarSight",
        description:
          "An AI-powered mobile system that recognizes Philippine currency and announces it via TTS for the visually impaired.",
        folder: "sonarsight",
        image: "Sonarsight/sonar1.jpg",
      },
      {
        name: "AeroFeedback",
        description:
          "A dedicated feedback and passenger satisfaction website designed exclusively for Aero Airlines to monitor and elevate their flight services.",
        folder: "aerofeedback",
        image: "Aerofeedback/af1.png",
      },
      {
        name: "E-Commerce",
        description:
          "A robust e-commerce platform tailored for our client to maximize their audience reach, streamline online sales, and enhance the digital shopping experience.",
        folder: "e-commerce",
        image: "E-Commerce/e-commerce_1.png",
      },
      {
        name: "VITS",
        description:
          "A centralized website for our organization that efficiently handles event scheduling, merchandising operations, and official announcements.",
        folder: "vits",
        image: "Vits/vits1.png",
      },
      {
        name: "Balitech",
        description:
          "A comprehensive public feedback website where all users are accepted. It is designed to gather in-depth insights, track user satisfaction, and foster open communication between the platform and its diverse community.",
        folder: "balitech",
        image: "Balitech/balitech1.png",
      },
    ];

    this.currentProjectIndex = 0;
    this.currentImageIndex = 0;
    this.projectImages = {};
    this.init();
  }

  init() {
    this.renderProjectCards();
    this.setupModalButtons();
    this.setupKeyboardShortcuts();
  }

  renderProjectCards() {
    const projectsGrid = document.getElementById("projectsGrid");
    if (!projectsGrid) return;

    projectsGrid.innerHTML = "";
    this.projects.forEach((project, index) => {
      const card = document.createElement("div");
      card.className = "project-card";
      card.dataset.projectIndex = index;
      card.innerHTML = `
        <div class="project-card-bg" style="background-image: url('${project.image}')"></div>
        <div class="project-card-overlay"></div>
        <div class="project-card-content">
          <h3 class="project-card-title">${project.name}</h3>
          <p class="project-card-description">${project.description}</p>
        </div>
      `;
      card.addEventListener("click", () => this.openProjectModal(index));
      projectsGrid.appendChild(card);
    });
  }

  async openProjectModal(index) {
    this.currentProjectIndex = index;
    const project = this.projects[index];
    const folder = project.folder;

    // Load project images if not already loaded
    if (
      !this.projectImages[folder] ||
      this.projectImages[folder].length === 0
    ) {
      this.projectImages[folder] = await this.loadProjectImages(folder);
    }

    this.currentImageIndex = 0;
    this.showModalImage();
    if (projectModal) projectModal.classList.add("active");
    if (modalBackdrop) modalBackdrop.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  async loadProjectImages(folder) {
    // Using actual folder and file names from the project directories
    const imageMap = {
      sonarsight: [
        "Sonarsight/sonar1.jpg",
        "Sonarsight/sonar2.jpg",
        "Sonarsight/sonar3.jpg",
        "Sonarsight/sonar4.jpg",
      ],
      aerofeedback: [
        "Aerofeedback/af1.png",
        "Aerofeedback/af2.png",
        "Aerofeedback/af3.png",
        "Aerofeedback/af4.png",
        "Aerofeedback/af5.png",
        "Aerofeedback/af6.png",
      ],
      "e-commerce": [
        "E-Commerce/e-commerce_1.png",
        "E-Commerce/e-commerce_2.png",
        "E-Commerce/e-commerce_3.png",
        "E-Commerce/e-commerce_4.png",
      ],
      vits: [
        "Vits/vits1.png",
        "Vits/vits2.png",
        "Vits/vits3.png",
        "Vits/vits4.png",
        "Vits/vits5.png",
        "Vits/vits6.png",
      ],
      balitech: [
        "Balitech/balitech1.png",
        "Balitech/balitech2.png",
        "Balitech/balitech3.png",
        "Balitech/balitech4.png",
        "Balitech/balitech5.png",
      ],
    };

    return imageMap[folder] || [];
  }

  closeModal() {
    if (projectModal) projectModal.classList.remove("active");
    if (modalBackdrop) modalBackdrop.classList.remove("active");
    document.body.style.overflow = "auto";
  }

  showModalImage() {
    const project = this.projects[this.currentProjectIndex];
    const folder = project.folder;
    const images = this.projectImages[folder] || [];

    if (images.length > 0) {
      const imagePath = images[this.currentImageIndex];
      if (modalImage) {
        modalImage.src = imagePath;
      }
      if (modalProjectTitle) {
        modalProjectTitle.textContent = project.name;
      }
      const modalProjectDescription = document.getElementById(
        "modalProjectDescription",
      );
      if (modalProjectDescription) {
        modalProjectDescription.textContent = project.description;
      }
      if (modalImageCounter) {
        modalImageCounter.textContent = `Image ${this.currentImageIndex + 1} of ${images.length}`;
      }
    }
  }

  nextImage() {
    const project = this.projects[this.currentProjectIndex];
    const folder = project.folder;
    const images = this.projectImages[folder] || [];

    if (images.length > 0) {
      this.currentImageIndex = (this.currentImageIndex + 1) % images.length;
      this.showModalImage();
    }
  }

  previousImage() {
    const project = this.projects[this.currentProjectIndex];
    const folder = project.folder;
    const images = this.projectImages[folder] || [];

    if (images.length > 0) {
      this.currentImageIndex =
        (this.currentImageIndex - 1 + images.length) % images.length;
      this.showModalImage();
    }
  }

  setupModalButtons() {
    if (modalCloseBtn) {
      modalCloseBtn.addEventListener("click", () => this.closeModal());
    }
    if (modalBackdrop) {
      modalBackdrop.addEventListener("click", () => this.closeModal());
    }
    if (modalNavLeft) {
      modalNavLeft.addEventListener("click", () => this.previousImage());
    }
    if (modalNavRight) {
      modalNavRight.addEventListener("click", () => this.nextImage());
    }
  }

  setupKeyboardShortcuts() {
    document.addEventListener("keydown", (e) => {
      if (projectModal && projectModal.classList.contains("active")) {
        if (e.key === "Escape") this.closeModal();
        if (e.key === "ArrowLeft") this.previousImage();
        if (e.key === "ArrowRight") this.nextImage();
      }
    });
  }
}

const academicProjects = new AcademicProjectsManager();

// ============================================
// CONTACT FORM
// ============================================

class ContactFormManager {
  constructor() {
    this.init();
  }

  init() {
    if (contactForm) {
      contactForm.addEventListener("submit", (e) => this.handleSubmit(e));
    }
  }

  handleSubmit(e) {
    e.preventDefault();

    const name = contactName.value.trim();
    const email = contactEmail.value.trim();
    const message = contactMessage.value.trim();

    // Validate fields
    if (!name || !email || !message) {
      alert("Please fill in all fields.");
      return;
    }

    if (!this.isValidEmail(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    // Create mailto link for sending email
    const subject = encodeURIComponent("Portfolio Contact Message");
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    );
    const mailtoLink = `mailto:johnmichaeljavines@plv.edu.ph?subject=${subject}&body=${body}`;

    // Open default email client
    window.location.href = mailtoLink;

    // Show confirmation and reset form
    alert(
      "Thank you for your message! Your email client will open to send the message.",
    );
    contactForm.reset();
  }

  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}

const contactFormManager = new ContactFormManager();

// ============================================
// SMOOTH SCROLLING
// ============================================

class SmoothScrollManager {
  constructor() {
    this.init();
  }

  init() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const href = anchor.getAttribute("href");

        if (href !== "#") {
          e.preventDefault();
          const targetElement = document.querySelector(href);

          if (targetElement) {
            targetElement.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          }
        }
      });
    });
  }
}

const smoothScrollManager = new SmoothScrollManager();

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener("DOMContentLoaded", () => {
  console.log("✅ Portfolio loaded successfully!");
  console.log("🎨 Current theme:", themeManager.currentTheme);
  console.log("📊 Tech stack items:", techStack.techItems.length);
  console.log("🎬 Academic projects:", academicProjects.projects.length);
});
