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
  initializeCarousel();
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
  const savedTheme = localStorage.getItem("theme") || "light";
  htmlElement.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);

  themeToggle.addEventListener("click", () => {
    const currentTheme = htmlElement.getAttribute("data-theme");
    const newTheme = currentTheme === "light" ? "dark" : "light";

    htmlElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    updateThemeIcon(newTheme);
  });
}

function updateThemeIcon(theme) {
  const themeToggle = document.getElementById("themeToggle");
  themeToggle.textContent = theme === "light" ? "🌙" : "☀️";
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
// CAROUSEL
// ============================================

function initializeCarousel() {
  const carousel = document.getElementById("carousel");
  const prevBtn = document.getElementById("carouselPrev");
  const nextBtn = document.getElementById("carouselNext");
  const indicators = document.querySelectorAll(".indicator");
  let currentSlide = 0;
  const totalSlides = 3;
  let autoplayInterval;

  function showSlide(index) {
    if (index >= totalSlides) {
      currentSlide = 0;
    } else if (index < 0) {
      currentSlide = totalSlides - 1;
    } else {
      currentSlide = index;
    }

    carousel.style.transform = `translateX(-${currentSlide * 100}%)`;

    // Update indicators
    indicators.forEach((indicator) => indicator.classList.remove("active"));
    indicators[currentSlide].classList.add("active");

    // Update project details
    showProjectDetail(currentSlide);

    // Reset autoplay
    clearInterval(autoplayInterval);
    startAutoplay();
  }

  function startAutoplay() {
    autoplayInterval = setInterval(() => {
      showSlide(currentSlide + 1);
    }, 4000);
  }

  // Event listeners
  prevBtn.addEventListener("click", () => showSlide(currentSlide - 1));
  nextBtn.addEventListener("click", () => showSlide(currentSlide + 1));

  indicators.forEach((indicator, index) => {
    indicator.addEventListener("click", () => showSlide(index));
  });

  // Carousel slide click to scroll to details
  document.querySelectorAll(".carousel-slide").forEach((slide, index) => {
    slide.addEventListener("click", () => {
      showSlide(index);
      setTimeout(() => {
        document
          .querySelector(".project-details")
          .scrollIntoView({ behavior: "smooth" });
      }, 300);
    });
  });

  startAutoplay();
}

function showProjectDetail(index) {
  const projectDetails = document.querySelectorAll(".project-detail");
  projectDetails.forEach((detail) => detail.classList.remove("active"));
  projectDetails[index].classList.add("active");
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

function typeAnimation() {
  const typingElement = document.getElementById("typingText");
  const currentPhrase = typingPhrases[currentPhraseIndex];

  if (isDeleting) {
    currentCharIndex--;
    if (currentCharIndex < 0) {
      isDeleting = false;
      currentPhraseIndex = (currentPhraseIndex + 1) % typingPhrases.length;
      currentCharIndex = 0;
      setTimeout(typeAnimation, pauseBetweenPhrases);
      return;
    }
  } else {
    currentCharIndex++;
    if (currentCharIndex > currentPhrase.length) {
      isDeleting = true;
      setTimeout(typeAnimation, pauseBetweenPhrases);
      return;
    }
  }

  typingElement.textContent = currentPhrase.substring(0, currentCharIndex);
  const speed = isDeleting ? deletingSpeed : typingSpeed;
  setTimeout(typeAnimation, speed);
}

// Start typing animation
document.addEventListener("DOMContentLoaded", () => {
  typeAnimation();
  renderTechStack();
  updateCircularProgress();
  initializeCarousel();
});

// ============================================
// RENDER TECH STACK
// ============================================

function renderTechStack() {
  const techGrid = document.getElementById("techGrid");
  techGrid.innerHTML = "";

  const colors = [
    "#FF6B35",
    "#E34C26",
    "#264BDD",
    "#3776AB",
    "#336791",
    "#13C3A9",
    "#336791",
    "#FF2D20",
    "#B3B3B3",
  ];

  techStackData.technologies.forEach((tech, index) => {
    const techItem = document.createElement("div");
    techItem.className = "tech-item";

    const iconColor = colors[index % colors.length];

    techItem.innerHTML = `
            <div class="tech-icon" style="background: linear-gradient(135deg, ${iconColor}, #667eea);">
                ${tech.name.charAt(0).toUpperCase()}
            </div>
            <h3>${tech.name}</h3>
            <div class="proficiency-bar">
                <div class="proficiency-fill" style="width: ${tech.proficiency}%; background: linear-gradient(90deg, #667eea, #f59e0b);"></div>
            </div>
            <span class="proficiency-text">${tech.proficiency}%</span>
        `;

    techGrid.appendChild(techItem);
  });
}

// ============================================
// CIRCULAR PROGRESS INDICATOR
// ============================================

function updateCircularProgress() {
  const avg = techStackData.getAverageProficiency();
  const percentageText = document.getElementById("avgProficiency");
  const progressCircle = document.querySelector(".progress-ring-circle");

  if (percentageText) {
    percentageText.textContent = `${avg}%`;
  }

  if (progressCircle) {
    const radius = 90;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (avg / 100) * circumference;
    progressCircle.style.strokeDashoffset = offset;
  }
}

// ============================================
// CAROUSEL FUNCTIONALITY
// ============================================

let currentSlide = 0;
let carouselInterval;

function initializeCarousel() {
  const carousel = document.getElementById("carousel");
  const slides = document.querySelectorAll(".carousel-slide");
  const prevBtn = document.getElementById("carouselPrev");
  const nextBtn = document.getElementById("carouselNext");
  const indicators = document.querySelectorAll(".indicator");

  function showSlide(n) {
    currentSlide = (n + slides.length) % slides.length;
    carousel.style.transform = `translateX(-${currentSlide * 100}%)`;

    indicators.forEach((ind) => ind.classList.remove("active"));
    indicators[currentSlide].classList.add("active");
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
    resetAutoAdvance();
  }

  function prevSlide() {
    showSlide(currentSlide - 1);
    resetAutoAdvance();
  }

  function autoAdvance() {
    nextSlide();
  }

  function resetAutoAdvance() {
    clearInterval(carouselInterval);
    carouselInterval = setInterval(autoAdvance, 4000);
  }

  // Event listeners
  prevBtn.addEventListener("click", prevSlide);
  nextBtn.addEventListener("click", nextSlide);

  indicators.forEach((indicator, index) => {
    indicator.addEventListener("click", () => {
      showSlide(index);
      resetAutoAdvance();
    });
  });

  // Click slide to scroll to project details
  slides.forEach((slide) => {
    slide.addEventListener("click", () => {
      const projectId = slide.getAttribute("data-project-id");
      const projectDetail = document.getElementById(`project-${projectId}`);

      if (projectDetail) {
        // Hide all project details
        document
          .querySelectorAll(".project-detail")
          .forEach((p) => p.classList.remove("active"));
        // Show selected project
        projectDetail.classList.add("active");
        // Scroll to it
        projectDetail.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Start auto-advance
  resetAutoAdvance();
}

// ============================================
// KEYBOARD CAROUSEL NAVIGATION
// ============================================

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") {
    document.getElementById("carouselPrev").click();
  } else if (e.key === "ArrowRight") {
    document.getElementById("carouselNext").click();
  }
});

// ============================================
// FLOATING ICONS CLICK-TO-SCROLL
// ============================================

document.querySelectorAll(".floating-icon").forEach((icon) => {
  icon.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.getElementById("tech-stack");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// ============================================
// CONTACT FORM HANDLING
// ============================================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // Validation
  if (!name || !email || !message) {
    alert("Please fill in all fields");
    return;
  }

  if (!isValidEmail(email)) {
    alert("Please enter a valid email address");
    return;
  }

  // Send to Formspree (free form service)
  fetch("https://formspree.io/f/mlqerrzq", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: name,
      email: email,
      message: message,
      _subject: `New Portfolio Contact from ${name}`,
      _to: "johnmichaeljavines@plv.edu.ph",
    }),
  })
    .then((response) => {
      if (response.ok) {
        alert("Message sent successfully! I will get back to you soon.");
        contactForm.reset();
      } else {
        // Fallback to mailto
        openMailtoLink(name, email, message);
      }
    })
    .catch((error) => {
      // Fallback to mailto if fetch fails
      console.log("Using mailto fallback");
      openMailtoLink(name, email, message);
    });
});

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function openMailtoLink(name, email, message) {
  const subject = `Portfolio Contact from ${name}`;
  const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
  const mailtoLink = `mailto:johnmichaeljavines@plv.edu.ph?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailtoLink;
}

// ============================================
// THEME TOGGLE
// ============================================

const themeToggle = document.getElementById("themeToggle");
const htmlElement = document.documentElement;

// Check for saved theme preference
const savedTheme = localStorage.getItem("theme") || "dark";
htmlElement.setAttribute("data-theme", savedTheme);

themeToggle.addEventListener("click", () => {
  const currentTheme = htmlElement.getAttribute("data-theme");
  const newTheme = currentTheme === "light" ? "dark" : "light";

  htmlElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
});

// ============================================
// SMOOTH SCROLL BEHAVIOR (CSS handles it)
// ============================================

// Additional smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href === "#") return;

    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// ============================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ============================================

const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe tech items for fade-in
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    const techItems = document.querySelectorAll(".tech-item");
    techItems.forEach((item) => {
      item.style.opacity = "0";
      item.style.transform = "translateY(20px)";
      item.style.transition = "all 0.5s ease";
      observer.observe(item);
    });
  }, 100);
});

// ============================================
// PROFICIENCY BARS ANIMATION
// ============================================

document.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    const fills = document.querySelectorAll(".proficiency-fill");
    fills.forEach((fill, index) => {
      const width = fill.style.width;
      fill.style.width = "0%";
      setTimeout(() => {
        fill.style.width = width;
      }, index * 100);
    });
  }, 300);
});

// ============================================
// ACCESSIBILITY: SCREEN READER ANNOUNCEMENTS
// ============================================

function announceToScreenReader(message) {
  const announcement = document.createElement("div");
  announcement.setAttribute("role", "status");
  announcement.setAttribute("aria-live", "polite");
  announcement.style.position = "absolute";
  announcement.style.left = "-10000px";
  announcement.textContent = message;
  document.body.appendChild(announcement);

  setTimeout(() => {
    announcement.remove();
  }, 1000);
}

// ============================================
// RESPONSIVE NAVIGATION MENU
// ============================================

// Add hover detection for navigation links active state
window.addEventListener("scroll", () => {
  let current = "";
  const sections = [
    { id: "hero", name: "Home" },
    { id: "tech-stack", name: "Tech Stack" },
    { id: "projects", name: "Projects" },
    { id: "contact", name: "Contact" },
  ];

  sections.forEach((section) => {
    const element = document.getElementById(section.id);
    if (element && element.offsetTop <= window.scrollY + 200) {
      current = section.name;
    }
  });
});

console.log("Portfolio script loaded successfully");
