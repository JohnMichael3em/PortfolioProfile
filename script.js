// ============================================
// MINIMALIST FLAT DESIGN PORTFOLIO - JAVASCRIPT
// ============================================

// Tech Stack Data
const techStack = [
  { name: "HTML", proficiency: 80, icon: "html.png" },
  { name: "CSS", proficiency: 70, icon: "css.png" },
  { name: "JavaScript", proficiency: 60, icon: "javascript.png" },
  { name: "Python", proficiency: 60, icon: "python.jpg" },
  { name: "SQL", proficiency: 60, icon: "sql.png" },
  { name: "MySQL", proficiency: 50, icon: "Mysql.png" },
  { name: "PostgreSQL", proficiency: 40, icon: "Postgresql.png" },
  { name: "Laravel", proficiency: 30, icon: "laravel.png" },
  { name: "SQLite", proficiency: 30, icon: "Sqlite.jpg" },
];

const typingPhrases = [
  "I'm a BSIT Student",
  "Aspiring Front End Developer",
  "Aspiring UI/UX Designer",
  "Aspiring QA Tester",
  "Aspiring QA Lead",
];

// Projects Data
const projects = [
  {
    id: "sonarsight",
    title: "SonarSight",
    subtitle: "Audio Visualization",
    description:
      "A full-stack audio visualization web application built with HTML5, CSS3, and JavaScript. This project demonstrates real-time audio processing and dynamic visual representation of sound frequencies. Features include a responsive interface, smooth animations, and interactive controls for playback management.",
    images: ["sonar1.jpg", "sonar2.jpg", "sonar3.jpg", "sonar4.jpg"],
  },
  {
    id: "aerofeedback",
    title: "AeroFeedback",
    subtitle: "Customer Feedback System",
    description:
      "A modern customer feedback and review platform designed for aerospace companies. Built with React and Node.js, this system enables real-time feedback collection, automated analysis, and comprehensive reporting. Features include sentiment analysis, trend tracking, and visual analytics dashboards for actionable insights.",
    images: ["af1.png", "af2.png", "af3.png", "af4.png", "af5.png", "af6.png"],
  },
  {
    id: "ecommerce",
    title: "E-Commerce",
    subtitle: "Online Store Platform",
    description:
      "A full-featured e-commerce platform with product catalog, shopping cart, and secure payment integration. Built with modern web technologies including frontend frameworks and backend APIs. Features include inventory management, order tracking, user authentication, and responsive mobile design for seamless shopping experience.",
    images: ["e-commerce_1.png", "e-commerce_2.png", "e-commerce_3.png", "e-commerce_4.png"],
  },
  {
    id: "vits",
    title: "VITS",
    subtitle: "Vehicle Inspection Tracking System",
    description:
      "A comprehensive vehicle inspection and tracking system for fleet management. Developed with a focus on reliability and efficiency, this system manages inspection schedules, maintenance records, and compliance reports. Features include real-time notifications, automated scheduling, and detailed analytics for fleet optimization.",
    images: ["vits_1.jpg", "vits_2.jpg", "vits_3.jpg"],
  },
  {
    id: "balitech",
    title: "Balitech",
    subtitle: "Technology Solutions Platform",
    description:
      "An innovative technology solutions platform providing comprehensive IT services and consulting. Built with modern cloud technologies, this platform delivers scalable solutions for businesses of all sizes. Features include service catalog management, client collaboration tools, project tracking, and real-time communication dashboards.",
    images: ["balitech1.png", "balitech_2.png", "balitech_3.png", "balitech_4.png", "balitech_5.png"],
  },
];

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener("DOMContentLoaded", () => {
  initializeTheme();
  initializeSidebar();
  initializeScrollOpacity();
  initializeTypingAnimation();
  initializeTechStack();
  initializeCircularProgress();
  initializeProjects();
  initializeFloatingIcons();
  initializeContactForm();
  initializeSmoothScrolling();
});

// ============================================
// THEME TOGGLE
// ============================================

function initializeTheme() {
  const themeToggle = document.getElementById("themeToggle");
  const htmlElement = document.documentElement;

  // Load theme from localStorage
  const savedTheme = localStorage.getItem("theme") || "dark";
  htmlElement.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);
  updateProfileImage(savedTheme);

  themeToggle.addEventListener("click", () => {
    const currentTheme = htmlElement.getAttribute("data-theme");
    const newTheme = currentTheme === "light" ? "dark" : "light";

    htmlElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    updateThemeIcon(newTheme);
    updateProfileImage(newTheme);
  });
}

function updateThemeIcon(theme) {
  const themeToggle = document.getElementById("themeToggle");
  themeToggle.textContent = theme === "light" ? "🌙" : "☀️";
}

function updateProfileImage(theme) {
  const profileImg = document.getElementById("profileImg");

  if (profileImg) {
    profileImg.src = theme === "light" ? "glass-profile.png" : "profile.png";
  }
}

// ============================================
// SIDEBAR TOGGLE
// ============================================

function initializeSidebar() {
  const logoToggle = document.getElementById("logoToggle");
  const sidebar = document.getElementById("sidebar");
  const sidebarClose = document.getElementById("sidebarClose");
  const sidebarOverlay = document.querySelector(".sidebar-overlay");
  const navMain = document.getElementById("navMain");
  const sidebarLinks = document.querySelectorAll(".sidebar-nav-link");

  // Open sidebar on logo click
  logoToggle.addEventListener("click", () => {
    sidebar.classList.add("active");
    sidebarOverlay.classList.add("active");
    navMain.style.display = "none";
  });

  // Close sidebar on close button
  sidebarClose.addEventListener("click", closeSidebar);

  // Close sidebar on overlay click
  sidebarOverlay.addEventListener("click", closeSidebar);

  // Close sidebar when clicking a link
  sidebarLinks.forEach((link) => {
    link.addEventListener("click", closeSidebar);
  });

  function closeSidebar() {
    sidebar.classList.remove("active");
    sidebarOverlay.classList.remove("active");
    navMain.style.display = "flex";
  }
}

// ============================================
// SCROLL OPACITY EFFECT
// ============================================

function initializeScrollOpacity() {
  const header = document.getElementById("header");
  const sidebar = document.getElementById("sidebar");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 0) {
      header.classList.add("scroll-transparent");
      if (sidebar.classList.contains("active")) {
        sidebar.classList.add("scroll-transparent");
      }
    } else {
      header.classList.remove("scroll-transparent");
      if (sidebar.classList.contains("active")) {
        sidebar.classList.remove("scroll-transparent");
      }
    }
  });
}

// ============================================
// TYPING ANIMATION
// ============================================

function initializeTypingAnimation() {
  const typingContainer = document.querySelector(".typing-container");
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let currentPhrase = "";

  function typeText() {
    const phrase = typingPhrases[phraseIndex];

    if (isDeleting) {
      charIndex--;
      currentPhrase = phrase.substring(0, charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % typingPhrases.length;
      }
      typingContainer.innerHTML = `<span class="typing-text">${currentPhrase}</span><span class="cursor"></span>`;
      setTimeout(typeText, 100);
    } else {
      charIndex++;
      currentPhrase = phrase.substring(0, charIndex);
      typingContainer.innerHTML = `<span class="typing-text">${currentPhrase}</span><span class="cursor"></span>`;

      if (charIndex === phrase.length) {
        setTimeout(() => {
          isDeleting = true;
          typeText();
        }, 2000); // Pause before deleting
      } else {
        setTimeout(typeText, 100);
      }
    }
  }

  typeText();
}

// ============================================
// TECH STACK GRID
// ============================================

function initializeTechStack() {
  const techGrid = document.getElementById("techGrid");

  techStack.forEach((tech) => {
    const techItem = document.createElement("div");
    techItem.className = "tech-item";
    techItem.innerHTML = `
            <img src="${tech.icon}" alt="${tech.name}" class="tech-icon">
            <h3>${tech.name}</h3>
            <div class="proficiency-bar">
                <div class="proficiency-fill" style="width: ${tech.proficiency}%"></div>
            </div>
            <div class="proficiency-text">${tech.proficiency}%</div>
        `;
    techGrid.appendChild(techItem);
  });
}

// ============================================
// CIRCULAR PROGRESS
// ============================================

function initializeCircularProgress() {
  updateCircularProgress();
}

function updateCircularProgress() {
  const avgProficiency = calculateAverageProficiency();
  const circle = document.getElementById("progressCircle");
  const percentage = document.getElementById("avgPercentage");

  if (circle) {
    const radius = circle.r.baseVal.value;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (avgProficiency / 100) * circumference;

    circle.style.strokeDashoffset = offset;
    percentage.textContent = `${avgProficiency}%`;
  }
}

function calculateAverageProficiency() {
  const total = techStack.reduce((sum, tech) => sum + tech.proficiency, 0);
  return Math.round(total / techStack.length);
}

// ============================================
// PROJECTS & MODALS
// ============================================

function initializeProjects() {
  renderProjectsGrid();
  renderProjectModals();
  setupModalListeners();
}

function renderProjectsGrid() {
  const projectsGrid = document.getElementById("projectsGrid");
  projectsGrid.innerHTML = "";

  projects.forEach((project) => {
    const projectCard = document.createElement("div");
    projectCard.className = "project-card";
    projectCard.innerHTML = `
      <div class="project-card-content">
        <h3>${project.title}</h3>
        <p>${project.subtitle}</p>
        <button class="project-btn" data-project-id="${project.id}">View Details</button>
      </div>
    `;
    projectsGrid.appendChild(projectCard);
  });
}

function renderProjectModals() {
  const modalsContainer = document.getElementById("projectModals");
  modalsContainer.innerHTML = "";

  projects.forEach((project) => {
    const modal = document.createElement("div");
    modal.className = "project-modal";
    modal.id = `modal-${project.id}`;
    modal.innerHTML = `
      <div class="modal-backdrop" data-project-id="${project.id}"></div>
      <div class="modal-content">
        <button class="modal-close" data-project-id="${project.id}">✕</button>
        
        <div class="modal-body">
          <div class="modal-left">
            <div class="project-slider">
              <div class="slider-images" id="slider-${project.id}">
                ${project.images
                  .map(
                    (img, idx) => `
                  <img src="${img}" alt="${project.title} ${idx + 1}" class="${idx === 0 ? "active" : ""}">
                `,
                  )
                  .join("")}
              </div>
              <button class="slider-btn slider-prev" data-project-id="${project.id}">❮</button>
              <button class="slider-btn slider-next" data-project-id="${project.id}">❯</button>
            </div>
          </div>
          
          <div class="modal-right">
            <h2>${project.title}</h2>
            <p class="project-subtitle">${project.subtitle}</p>
            <p class="project-description">${project.description}</p>
          </div>
        </div>
      </div>
    `;
    modalsContainer.appendChild(modal);
  });
}

function setupModalListeners() {
  // Open modal
  document.querySelectorAll(".project-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const projectId = e.target.dataset.projectId;
      openModal(projectId);
    });
  });

  // Close modal - X button
  document.querySelectorAll(".modal-close").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const projectId = e.target.dataset.projectId;
      closeModal(projectId);
    });
  });

  // Close modal - backdrop click
  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      const projectId = e.target.dataset.projectId;
      closeModal(projectId);
    });
  });

  // Image slider navigation
  document.querySelectorAll(".slider-next").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const projectId = e.target.dataset.projectId;
      advanceSlide(projectId, 1);
    });
  });

  document.querySelectorAll(".slider-prev").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const projectId = e.target.dataset.projectId;
      advanceSlide(projectId, -1);
    });
  });
}

function openModal(projectId) {
  const modal = document.getElementById(`modal-${projectId}`);
  if (modal) {
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  }
}

function closeModal(projectId) {
  const modal = document.getElementById(`modal-${projectId}`);
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "auto";
  }
}

function advanceSlide(projectId, direction) {
  const sliderContainer = document.getElementById(`slider-${projectId}`);
  const images = sliderContainer.querySelectorAll("img");
  const activeIndex = Array.from(images).findIndex((img) =>
    img.classList.contains("active"),
  );

  let newIndex = activeIndex + direction;
  if (newIndex >= images.length) newIndex = 0;
  if (newIndex < 0) newIndex = images.length - 1;

  images.forEach((img) => img.classList.remove("active"));
  images[newIndex].classList.add("active");
}

// ============================================
// FLOATING ICONS
// ============================================

function initializeFloatingIcons() {
  const floatingIcons = document.querySelectorAll(".floating-icon");

  floatingIcons.forEach((icon) => {
    icon.addEventListener("click", () => {
      document
        .getElementById("tech-stack")
        .scrollIntoView({ behavior: "smooth" });
    });
  });
}

// ============================================
// CONTACT FORM
// ============================================

function initializeContactForm() {
  const contactForm = document.getElementById("contactForm");

  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    // Validate fields
    if (!name || !email || !message) {
      alert("Please fill in all fields.");
      return;
    }

    if (!isValidEmail(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    // Submit using Formspree
    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("message", message);

    try {
      const response = await fetch("https://formspree.io/f/xyzabrpk", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        alert("Message sent successfully! Thank you for contacting me.");
        contactForm.reset();
      } else {
        alert("There was an error sending your message. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("There was an error sending your message. Please try again.");
    }
  });
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// ============================================
// SMOOTH SCROLLING
// ============================================

function initializeSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");

      // Don't prevent default for the logo
      if (href !== "#" && !this.classList.contains("logo")) {
        const targetElement = document.querySelector(href);

        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }
    });
  });
}
