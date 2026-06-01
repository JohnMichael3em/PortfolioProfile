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
const pythonIcon = document.getElementById("pythonIcon");
const sqlIcon = document.getElementById("sqlIcon");
const mysqlIcon = document.getElementById("mysqlIcon");
const postgresqlIcon = document.getElementById("postgresqlIcon");
const laravelIcon = document.getElementById("laravelIcon");
const sqliteIcon = document.getElementById("sqliteIcon");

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
    const icons = [
      htmlIcon,
      cssIcon,
      javaIcon,
      pythonIcon,
      sqlIcon,
      mysqlIcon,
      postgresqlIcon,
      laravelIcon,
      sqliteIcon,
    ];
    icons.forEach((icon) => {
      if (icon) {
        icon.addEventListener("click", () => this.scrollToTechStack());
        icon.style.cursor = "pointer";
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

    // Update circular progress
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

class AcademicProjectsManager {
  constructor() {
    this.projects = [
      {
        name: "SonarSight",
        description:
          "AI-powered mobile system designed to provide real-time audio navigation and obstacle detection for the visually impaired",
        folder: "sonarsight",
        color: "#1e3a5f",
      },
      {
        name: "AeroFeedback",
        description:
          "A dedicated feedback collection platform tailored for Aero Airlines to gather passenger insights and improve service quality",
        folder: "aerofeedback",
        color: "#2d5a3d",
      },
      {
        name: "E-Commerce",
        description:
          "A robust e-commerce platform with comprehensive features for product catalog management, shopping cart functionality, and secure transactions to streamline online sales",
        folder: "e-commerce",
        color: "#3d3a5a",
      },
      {
        name: "VITS",
        description:
          "A centralized website for student events, featuring comprehensive event discovery, ticket booking, and event scheduling capabilities",
        folder: "vits",
        color: "#5a3d2d",
      },
      {
        name: "Balitech",
        description:
          "A comprehensive public feedback website designed to gather insights and suggestions from the community to improve community services",
        folder: "balitech",
        color: "#3d5a4d",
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
    this.updateHeroArea();
  }

  renderProjectCards() {
    const projectsGrid = document.getElementById("projectsGrid");
    if (!projectsGrid) return;

    projectsGrid.innerHTML = "";
    this.projects.forEach((project, index) => {
      const card = document.createElement("div");
      card.className = "project-card";
      card.dataset.projectId = project.folder;

      // Build background element and overlay to keep CSS separation
      const previewImages = this.loadProjectImages(project.folder) || [];
      const preview = previewImages.length > 0 ? previewImages[0] : "";

      const bg = document.createElement("div");
      bg.className = "project-card-bg";
      if (preview) {
        bg.style.backgroundImage = `url('${preview}')`;
      } else {
        // fallback to gradient using project color
        bg.style.backgroundImage = `linear-gradient(135deg, ${project.color}, rgba(0,0,0,0.3))`;
      }

      const overlay = document.createElement("div");
      overlay.className = "project-card-overlay";

      const content = document.createElement("div");
      content.className = "project-card-content";
      content.innerHTML = `
        <h3 class="project-card-title">${project.name}</h3>
        <p class="project-card-description">${project.description}</p>
      `;

      card.appendChild(bg);
      card.appendChild(overlay);
      card.appendChild(content);

      card.addEventListener("click", () => this.openProjectModal(index));
      projectsGrid.appendChild(card);
    });
  }

  setupCarouselButtons() {
    if (carouselBtnLeft) {
      carouselBtnLeft.addEventListener("click", () => this.previousProject());
    }
    if (carouselBtnRight) {
      carouselBtnRight.addEventListener("click", () => this.nextProject());
    }
  }

  startAutoRotation() {
    // Auto-rotate carousel every 4 seconds
    setInterval(() => {
      this.nextProject();
    }, 4000);
  }

  selectProject(index) {
    this.currentProjectIndex = index;
    this.currentImageIndex = 0;
    this.updateCarouselUI();
    this.updateHeroArea();
    this.preloadProjectImages();
  }

  previousProject() {
    this.currentProjectIndex =
      (this.currentProjectIndex - 1 + this.projects.length) %
      this.projects.length;
    this.currentImageIndex = 0;
    this.updateCarouselUI();
    this.updateHeroArea();
  }

  nextProject() {
    this.currentProjectIndex =
      (this.currentProjectIndex + 1) % this.projects.length;
    this.currentImageIndex = 0;
    this.updateCarouselUI();
    this.updateHeroArea();
  }

  updateCarouselUI() {
    const items = document.querySelectorAll(".carousel-item");
    items.forEach((item, index) => {
      if (index === this.currentProjectIndex) {
        item.classList.add("active");
      } else {
        item.classList.remove("active");
      }
    });
  }

  updateHeroArea() {
    const project = this.projects[this.currentProjectIndex];
    if (heroBackground) {
      heroBackground.style.backgroundColor = project.color;
    }
    if (heroTitle) {
      heroTitle.textContent = project.name;
    }
    if (heroDescription) {
      heroDescription.textContent = project.description;
    }
  }

  preloadProjectImages() {
    const folder = this.projects[this.currentProjectIndex].folder;
    this.projectImages[folder] = this.projectImages[folder] || [];
  }

  openProjectModal(index) {
    this.currentProjectIndex = index;
    this.currentImageIndex = 0;
    this.openModal();
  }

  async openModal() {
    const project = this.projects[this.currentProjectIndex];
    const folder = project.folder;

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
      const totalImages = images.length;
      if (totalImages > 0) {
        modalImageCounter.textContent = `Image ${this.currentImageIndex + 1} of ${totalImages}`;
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
