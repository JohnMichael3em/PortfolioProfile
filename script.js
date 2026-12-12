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
const modalImageBackdrop = document.getElementById("modalImageBackdrop");
const modalProjectTitle = document.getElementById("modalProjectTitle");
const modalProjectDescription = document.getElementById(
  "modalProjectDescription",
);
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
      "I'm a 4th Year BSIT Student",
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
        proficiency: 50,
        icon: "html.png",
        description: "Expert in semantic HTML5",
      },
      {
        name: "CSS",
        proficiency: 40,
        icon: "css.png",
        description: "Proficient in responsive design",
      },
      {
        name: "JavaScript",
        proficiency: 40,
        icon: "javascript.png",
        description: "Intermediate ES6+ skills",
      },
      {
        name: "Python",
        proficiency: 50,
        icon: "python.png",
        description: "Comfortable with backend tasks",
      },
      {
        name: "SQL",
        proficiency: 50,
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
        proficiency: 30,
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
    this.projects = window.portfolioProjects;
    this.currentProjectIndex = 0;
    this.currentImageIndex = 0;
    this.activeGallery = [];
    this.viewerTrigger = null;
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
      card.dataset.projectId = project.id;
      card.setAttribute("role", "button");
      card.tabIndex = 0;
      card.setAttribute("aria-label", `Open ${project.name} project`);

      const preview = project.images[0];

      const bg = document.createElement("img");
      bg.className = "project-card-bg";
      bg.src = preview;
      bg.alt = `${project.name} project preview`;
      bg.loading = "lazy";
      bg.decoding = "async";

      const overlay = document.createElement("div");
      overlay.className = "project-card-overlay";

      const content = document.createElement("div");
      content.className = "project-card-content";
      const title = document.createElement("h3");
      title.className = "project-card-title";
      title.textContent = project.name;
      const description = document.createElement("p");
      description.className = "project-card-description";
      description.textContent = project.description;
      content.append(title, description);

      card.appendChild(bg);
      card.appendChild(overlay);
      card.appendChild(content);

      card.addEventListener("click", () => this.openProjectModal(index));
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          this.openProjectModal(index);
        }
      });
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

  openProjectModal(index) {
    this.currentProjectIndex = index;
    this.viewerTrigger = document.activeElement;
    this.currentImageIndex = 0;
    const project = this.projects[index];
    this.activeGallery = project.images.map((src, imageIndex) => ({
      src,
      title: project.name,
      description: project.description,
      alt: `${project.name} screenshot ${imageIndex + 1}`,
    }));
    this.openActiveGallery();
  }

  openMediaViewer(items, index = 0) {
    this.viewerTrigger = document.activeElement;
    this.activeGallery = items;
    this.currentImageIndex = index;
    this.openActiveGallery();
  }

  openActiveGallery() {
    if (this.activeGallery.length === 0) return;
    this.showModalImage();
    if (projectModal) projectModal.classList.add("active");
    if (modalBackdrop) modalBackdrop.classList.add("active");
    document.body.style.overflow = "hidden";
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  closeModal() {
    if (projectModal) projectModal.classList.remove("active");
    if (modalBackdrop) modalBackdrop.classList.remove("active");
    document.body.style.overflow = "auto";
    if (this.viewerTrigger instanceof HTMLElement) this.viewerTrigger.focus();
  }

  showModalImage() {
    const image = this.activeGallery[this.currentImageIndex];
    if (!image) return;
    if (modalImage) {
      modalImage.src = image.src;
      modalImage.alt = image.alt || image.title;
    }
    if (modalImageBackdrop) modalImageBackdrop.src = image.src;
    if (modalProjectTitle) {
      modalProjectTitle.textContent = image.title;
    }
    if (modalProjectDescription) {
      modalProjectDescription.textContent = image.description || "";
    }
    if (modalImageCounter) {
      modalImageCounter.textContent = `${this.currentImageIndex + 1} / ${this.activeGallery.length}`;
    }
  }

  nextImage() {
    if (this.activeGallery.length > 0) {
      this.currentImageIndex =
        (this.currentImageIndex + 1) % this.activeGallery.length;
      this.showModalImage();
    }
  }

  previousImage() {
    if (this.activeGallery.length > 0) {
      this.currentImageIndex =
        (this.currentImageIndex - 1 + this.activeGallery.length) %
        this.activeGallery.length;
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
        if (e.key === "Tab") {
          const controls = [modalCloseBtn, modalNavLeft, modalNavRight].filter(
            Boolean,
          );
          const firstControl = controls[0];
          const lastControl = controls[controls.length - 1];
          if (e.shiftKey && document.activeElement === firstControl) {
            e.preventDefault();
            lastControl.focus();
          } else if (!e.shiftKey && document.activeElement === lastControl) {
            e.preventDefault();
            firstControl.focus();
          }
        }
      }
    });
  }
}

const academicProjects = new AcademicProjectsManager();

class PortfolioSectionsManager {
  constructor() {
    this.internship = window.portfolioInternship;
    this.renderCertifications();
    this.renderInternship();
  }

  renderCertifications() {
    const grid = document.getElementById("certificateGrid");
    const emptyState = document.getElementById("certificateEmptyState");
    const certificates = window.portfolioCertifications || [];
    if (!grid || !emptyState) return;

    grid.replaceChildren();
    emptyState.hidden = certificates.length > 0;
    certificates.forEach((certificate, index) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "certificate-card";
      card.setAttribute("aria-label", `View certificate: ${certificate.title}`);

      const image = document.createElement("img");
      image.className = "certificate-preview";
      image.src = certificate.image;
      image.alt = certificate.alt || `${certificate.title} certificate`;
      image.loading = "lazy";
      image.decoding = "async";

      const copy = document.createElement("div");
      copy.className = "certificate-copy";
      const title = document.createElement("h3");
      title.textContent = certificate.title;
      const organization = document.createElement("p");
      organization.textContent = certificate.organization || "";
      const date = document.createElement("p");
      date.textContent = certificate.date || "";
      copy.append(title, organization, date);
      card.append(image, copy);

      image.addEventListener("error", () => {
        card.remove();
        emptyState.hidden = grid.children.length > 0;
      });
      card.addEventListener("click", () => {
        const items = certificates.map((item) => ({
          src: item.image,
          title: item.title,
          description: [item.organization, item.date]
            .filter(Boolean)
            .join(" · "),
          alt: item.alt || `${item.title} certificate`,
        }));
        academicProjects.openMediaViewer(items, index);
      });
      grid.appendChild(card);
    });
  }

  renderInternship() {
    const data = this.internship;
    if (!data) return;

    this.setText("internshipDepartment", data.department);
    this.setText("internshipPosition", data.position);
    this.setText("internshipCompany", data.company);
    this.setText("internshipPeriod", data.period);
    this.setText("internshipSummary", data.summary);
    this.setText("auditValue", data.auditAchievement.value);
    this.setText("auditLabel", data.auditAchievement.label);
    this.setText("auditDescription", data.auditAchievement.description);

    const responsibilities = document.getElementById("responsibilityGrid");
    data.responsibilities.forEach((group) => {
      const article = document.createElement("article");
      article.className = "responsibility-group";
      const heading = document.createElement("h3");
      heading.textContent = group.title;
      const list = document.createElement("ul");
      group.items.forEach((item) => {
        const listItem = document.createElement("li");
        listItem.textContent = item;
        list.appendChild(listItem);
      });
      article.append(heading, list);
      responsibilities.appendChild(article);
    });

    this.renderList("accomplishmentList", data.accomplishments);
    this.renderList("internshipSkills", data.skills);
    this.renderOjtGallery(window.portfolioOjtGallery || []);
  }

  renderList(elementId, values) {
    const list = document.getElementById(elementId);
    if (!list) return;
    list.replaceChildren();
    values.forEach((value) => {
      const item = document.createElement("li");
      item.textContent = value;
      list.appendChild(item);
    });
  }

  renderOjtGallery(images) {
    const gallery = document.getElementById("ojtGallery");
    const emptyState = document.getElementById("ojtEmptyState");
    if (!gallery || !emptyState) return;

    gallery.replaceChildren();
    emptyState.hidden = images.length > 0;
    images.forEach((item, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "ojt-photo-button";
      button.setAttribute("aria-label", `View photo: ${item.title}`);
      const image = document.createElement("img");
      image.className = "ojt-photo-preview";
      image.src = item.image;
      image.alt = item.alt || item.title;
      image.loading = "lazy";
      image.decoding = "async";
      button.appendChild(image);
      image.addEventListener("error", () => {
        button.remove();
        emptyState.hidden = gallery.children.length > 0;
      });
      button.addEventListener("click", () => {
        academicProjects.openMediaViewer(
          images.map((photo) => ({
            src: photo.image,
            title: photo.title,
            description: photo.description || "",
            alt: photo.alt || photo.title,
          })),
          index,
        );
      });
      gallery.appendChild(button);
    });
  }

  setText(elementId, value) {
    const element = document.getElementById(elementId);
    if (element) element.textContent = value || "";
  }
}

const portfolioSections = new PortfolioSectionsManager();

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
