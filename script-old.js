// ============================
// TECHNOLOGY STACK DATA
// ============================

const techStackData = {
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

  // Function to calculate average proficiency
  getAverageProficiency() {
    const sum = this.technologies.reduce(
      (acc, tech) => acc + tech.proficiency,
      0,
    );
    return Math.round(sum / this.technologies.length);
  },

  // Function to update a specific technology's proficiency
  updateProficiency(techName, newProficiency) {
    const tech = this.technologies.find((t) => t.name === techName);
    if (tech) {
      tech.proficiency = Math.min(100, Math.max(0, newProficiency));
      updateCircularProgress();
    }
  },
};

// ============================
// TYPING ANIMATION
// ============================

const typingPhrases = ["I'm a BSIT Student", "I'm a Front End Developer"];
let currentPhraseIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;
let typingSpeed = 100;
let deletingSpeed = 50;
let pauseBetweenPhrases = 2000;

function typeAnimation() {
  const typingElement = document.getElementById("typingText");
  const currentPhrase = typingPhrases[currentPhraseIndex];

  if (isDeleting) {
    // Deleting characters
    currentCharIndex--;
    if (currentCharIndex < 0) {
      isDeleting = false;
      currentPhraseIndex = (currentPhraseIndex + 1) % typingPhrases.length;
      currentCharIndex = 0;
      setTimeout(typeAnimation, pauseBetweenPhrases);
      return;
    }
  } else {
    // Adding characters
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

// Start typing animation when page loads
document.addEventListener("DOMContentLoaded", () => {
  typeAnimation();
});

// ============================
// THEME TOGGLE (LIGHT/DARK MODE)
// ============================

const themeToggle = document.getElementById("themeToggle");
const htmlElement = document.documentElement;

// Check for saved theme preference or default to 'light'
const savedTheme = localStorage.getItem("theme") || "light";
htmlElement.setAttribute("data-theme", savedTheme);

// Theme toggle event listener
themeToggle.addEventListener("click", () => {
  const currentTheme = htmlElement.getAttribute("data-theme");
  const newTheme = currentTheme === "light" ? "dark" : "light";

  htmlElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
});

// ============================
// FLOATING LOGOS CLICK-TO-SCROLL
// ============================

const floatingLogos = document.querySelectorAll(".floating-logo");

floatingLogos.forEach((logo) => {
  logo.addEventListener("click", (e) => {
    const scrollTarget = logo.getAttribute("data-scroll-target");
    if (scrollTarget) {
      const targetElement = document.querySelector(scrollTarget);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" });
      }
    }
  });

  // Add visual feedback on hover
  logo.addEventListener("mouseenter", () => {
    logo.style.cursor = "pointer";
  });
});

// ============================
// CAROUSEL FUNCTIONALITY
// ============================

const carousel = document.getElementById("carousel");
const carouselSlides = document.querySelectorAll(".carousel-slide");
const carouselPrev = document.getElementById("carouselPrev");
const carouselNext = document.getElementById("carouselNext");
const indicators = document.querySelectorAll(".indicator");

let currentSlide = 0;
let carouselAutoAdvance;

function showSlide(n) {
  currentSlide = (n + carouselSlides.length) % carouselSlides.length;
  carousel.style.transform = `translateX(-${currentSlide * 100}%)`;

  // Update indicators
  indicators.forEach((ind, index) => {
    ind.classList.toggle("active", index === currentSlide);
  });
}

function nextSlide() {
  showSlide(currentSlide + 1);
  resetAutoAdvance();
}

function prevSlide() {
  showSlide(currentSlide - 1);
  resetAutoAdvance();
}

function autoAdvanceCarousel() {
  nextSlide();
}

function resetAutoAdvance() {
  clearInterval(carouselAutoAdvance);
  carouselAutoAdvance = setInterval(autoAdvanceCarousel, 4000);
}

// Carousel control event listeners
carouselPrev.addEventListener("click", prevSlide);
carouselNext.addEventListener("click", nextSlide);

// Indicator click handlers
indicators.forEach((indicator, index) => {
  indicator.addEventListener("click", () => {
    showSlide(index);
    resetAutoAdvance();
  });
});

// Click on carousel slide to scroll to project details
carouselSlides.forEach((slide) => {
  slide.addEventListener("click", () => {
    const projectId = slide.getAttribute("data-project-id");
    const projectDetail = document.getElementById(`project-${projectId}`);
    if (projectDetail) {
      projectDetail.scrollIntoView({ behavior: "smooth" });
      showProjectDetail(projectId);
    }
  });
});

// Start auto-advancing carousel
document.addEventListener("DOMContentLoaded", () => {
  carouselAutoAdvance = setInterval(autoAdvanceCarousel, 4000);
});

// ============================
// PROJECT DETAILS DISPLAY
// ============================

function showProjectDetail(projectId) {
  // Hide all project details
  const allDetails = document.querySelectorAll(".project-detail");
  allDetails.forEach((detail) => {
    detail.classList.remove("active");
  });

  // Show selected project detail
  const selectedDetail = document.getElementById(`project-${projectId}`);
  if (selectedDetail) {
    selectedDetail.classList.add("active");
  }
}

// Initialize first project as active on page load
document.addEventListener("DOMContentLoaded", () => {
  showProjectDetail("sonarsight");
});

// ============================
// CIRCULAR PROGRESS INDICATOR
// ============================

function updateCircularProgress() {
  const avgProficiency = techStackData.getAverageProficiency();
  const progressCircle = document.querySelector(".progress-ring-circle");
  const progressPercentage = document.getElementById("avgProficiency");

  // Update the percentage text
  progressPercentage.textContent = `${avgProficiency}%`;

  // Calculate stroke-dashoffset for circular progress
  const radius = 82;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (avgProficiency / 100) * circumference;

  progressCircle.style.strokeDashoffset = offset;
}

// Initialize circular progress on page load
document.addEventListener("DOMContentLoaded", () => {
  updateCircularProgress();
});

// ============================
// CONTACT FORM HANDLING
// ============================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // Basic validation
  if (!name || !email || !message) {
    alert("Please fill in all fields");
    return;
  }

  if (!isValidEmail(email)) {
    alert("Please enter a valid email address");
    return;
  }

  // In a production app, you would send this data to a server
  console.log("Form submitted:", { name, email, message });
  alert("Thank you for your message! I will get back to you soon.");

  // Reset form
  contactForm.reset();
});

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// ============================
// SMOOTH SCROLL BEHAVIOR
// ============================

// This is handled by CSS scroll-behavior: smooth

// ============================
// NAVIGATION LINK HIGHLIGHTING
// ============================

const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";

  // Define sections to track
  const sections = [
    { id: "hero", name: "home" },
    { id: "tech-stack", name: "Tech Stack" },
    { id: "projects", name: "Projects" },
    { id: "contact", name: "Contact" },
  ];

  sections.forEach((section) => {
    const element = document.getElementById(section.id);
    if (element && element.offsetTop <= window.scrollY + 100) {
      current = section.name;
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.textContent === current) {
      link.classList.add("active");
    }
  });
});

// ============================
// ADAPTIVE CAROUSEL SPEED (Optional)
// ============================

// Pause carousel when hovering over it
const carouselContainer = document.querySelector(".carousel-container");

if (carouselContainer) {
  carouselContainer.addEventListener("mouseenter", () => {
    clearInterval(carouselAutoAdvance);
  });

  carouselContainer.addEventListener("mouseleave", () => {
    carouselAutoAdvance = setInterval(autoAdvanceCarousel, 4000);
  });
}

// ============================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ============================

const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe all tech items for fade-in animation
document.addEventListener("DOMContentLoaded", () => {
  const techItems = document.querySelectorAll(".tech-item");
  techItems.forEach((item) => {
    item.style.opacity = "0";
    item.style.transform = "translateY(20px)";
    item.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(item);
  });
});

// ============================
// UTILITY: UPDATE TECH PROFICIENCY (Example Usage)
// ============================

// Example: techStackData.updateProficiency('Python', 95);
// This would update Python's proficiency to 95% and refresh the circular indicator

// ============================
// INITIALIZE PROFICIENCY BARS WITH ANIMATION
// ============================

document.addEventListener("DOMContentLoaded", () => {
  const proficiencyBars = document.querySelectorAll(".proficiency-fill");
  proficiencyBars.forEach((bar, index) => {
    const width = bar.style.width;
    bar.style.width = "0%";
    setTimeout(() => {
      bar.style.width = width;
    }, index * 100);
  });
});

// ============================
// KEYBOARD NAVIGATION FOR CAROUSEL
// ============================

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") {
    prevSlide();
  } else if (e.key === "ArrowRight") {
    nextSlide();
  }
});

// ============================
// SCREEN READER ANNOUNCEMENTS
// ============================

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

// Usage example in carousel navigation
carouselPrev.addEventListener("click", () => {
  const slideNumber = (currentSlide % carouselSlides.length) + 1;
  announceToScreenReader(
    `Showing slide ${slideNumber} of ${carouselSlides.length}`,
  );
});

// ============================
// DEBOUNCE HELPER (For resize/scroll events)
// ============================

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// ============================
// PERFORMANCE OPTIMIZATION
// ============================

// Lazy load images (if using real images instead of placeholders)
if ("IntersectionObserver" in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.add("loaded");
        observer.unobserve(img);
      }
    });
  });

  const images = document.querySelectorAll("img[data-src]");
  images.forEach((img) => imageObserver.observe(img));
}
