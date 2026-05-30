/**
 * Academic Projects - Interactive Section
 * Netflix-Style Layout with Modal Slideshow
 * Features:
 * - Carousel with mouse drag & scroll buttons
 * - Hero area dynamic updates on hover/select
 * - Modal slideshow with image navigation
 * - Keyboard support for accessibility
 */

class AcademicProjects {
  constructor() {
    // Project Data Structure
    this.projects = [
      {
        id: "sonarsight",
        name: "SonarSight",
        year: 2024,
        description:
          "Advanced data visualization platform with real-time analytics and interactive dashboards for acoustic monitoring systems.",
        color: "#1e3a5f",
        images: ["sonarsight_1.jpg", "sonarsight_2.jpg", "sonarsight_3.jpg"],
      },
      {
        id: "aerofeedback",
        name: "AeroFeedback",
        year: 2024,
        description:
          "Customer feedback system for aerospace industry with sentiment analysis and automated reporting capabilities.",
        color: "#2a4a6a",
        images: [
          "aerofeedback_1.jpg",
          "aerofeedback_2.jpg",
          "aerofeedback_3.jpg",
        ],
      },
      {
        id: "ecommerce",
        name: "E-Commerce",
        year: 2023,
        description:
          "Full-stack e-commerce platform with inventory management, payment processing, and user authentication.",
        color: "#1a3a4a",
        images: ["ecommerce_1.jpg", "ecommerce_2.jpg", "ecommerce_3.jpg"],
      },
      {
        id: "vits",
        name: "VITS",
        year: 2023,
        description:
          "Vehicle Information Tracking System with GPS integration, maintenance scheduling, and fleet analytics.",
        color: "#3a2a4a",
        images: ["vits_1.jpg", "vits_2.jpg", "vits_3.jpg"],
      },
      {
        id: "balitech",
        name: "Balitech",
        year: 2022,
        description:
          "Digital transformation platform for tourism industry with booking management and customer engagement tools.",
        color: "#4a3a2a",
        images: ["balitech_1.jpg", "balitech_2.jpg", "balitech_3.jpg"],
      },
    ];

    // DOM Elements
    this.carouselTrack = document.getElementById("carouselTrack");
    this.carouselContainer = document.getElementById("carouselContainer");
    this.carouselBtnLeft = document.getElementById("carouselBtnLeft");
    this.carouselBtnRight = document.getElementById("carouselBtnRight");
    this.heroTitle = document.getElementById("heroTitle");
    this.heroYear = document.getElementById("heroYear");
    this.heroDescription = document.getElementById("heroDescription");
    this.heroBackground = document.getElementById("heroBackground");
    this.heroCtaBtn = document.getElementById("heroCtaBtn");
    this.modalBackdrop = document.getElementById("modalBackdrop");
    this.modal = document.getElementById("projectModal");
    this.modalCloseBtn = document.getElementById("modalCloseBtn");
    this.modalNavLeft = document.getElementById("modalNavLeft");
    this.modalNavRight = document.getElementById("modalNavRight");
    this.modalImage = document.getElementById("modalImage");
    this.modalProjectTitle = document.getElementById("modalProjectTitle");
    this.modalImageCounter = document.getElementById("modalImageCounter");

    // State Management
    this.currentCarouselPosition = 0;
    this.carouselItemWidth = 0;
    this.isDragging = false;
    this.dragStartX = 0;
    this.dragOffset = 0;
    this.activeProject = null;
    this.currentImageIndex = 0;
    this.isModalOpen = false;

    // Initialize
    this.init();
  }

  /**
   * Initialize the entire section
   */
  init() {
    this.renderCarouselItems();
    this.attachEventListeners();
    this.updateCarouselItemWidth();
    this.setDefaultProject();
    window.addEventListener("resize", () => this.updateCarouselItemWidth());
  }

  /**
   * Render carousel items from project data
   */
  renderCarouselItems() {
    this.carouselTrack.innerHTML = "";
    this.projects.forEach((project) => {
      const item = document.createElement("div");
      item.className = "carousel-item";
      item.dataset.projectId = project.id;
      item.innerHTML = `
        <img 
          src="${project.images[0]}" 
          alt="${project.name}" 
          class="carousel-item-image"
          onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22280%22%3E%3Crect fill=%22%232a2a2a%22 width=%22200%22 height=%22280%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-family=%22Arial%22 font-size=%2216%22 fill=%22%23666%22%3E${project.name}%3C/text%3E%3C/svg%3E'"
        />
        <div class="carousel-item-overlay">
          ${project.name}
        </div>
      `;

      item.addEventListener("mouseenter", () => this.updateHeroArea(project));
      item.addEventListener("click", () => this.openProjectModal(project));

      this.carouselTrack.appendChild(item);
    });
  }

  /**
   * Update hero area with project information
   */
  updateHeroArea(project) {
    this.activeProject = project;
    this.heroTitle.textContent = project.name;
    this.heroYear.textContent = project.year;
    this.heroDescription.textContent = project.description;
    this.heroBackground.style.backgroundColor = project.color;

    // Update active state in carousel
    const items = this.carouselTrack.querySelectorAll(".carousel-item");
    items.forEach((item) => {
      if (item.dataset.projectId === project.id) {
        item.classList.add("active");
      } else {
        item.classList.remove("active");
      }
    });
  }

  /**
   * Set default project on page load
   */
  setDefaultProject() {
    if (this.projects.length > 0) {
      this.updateHeroArea(this.projects[0]);
    }
  }

  /**
   * Attach event listeners to UI elements
   */
  attachEventListeners() {
    // Carousel button navigation
    this.carouselBtnLeft.addEventListener("click", () =>
      this.scrollCarousel(-1),
    );
    this.carouselBtnRight.addEventListener("click", () =>
      this.scrollCarousel(1),
    );

    // Carousel mouse drag
    this.carouselContainer.addEventListener("mousedown", (e) =>
      this.handleCarouselDragStart(e),
    );
    this.carouselContainer.addEventListener("mousemove", (e) =>
      this.handleCarouselDrag(e),
    );
    this.carouselContainer.addEventListener("mouseup", () =>
      this.handleCarouselDragEnd(),
    );
    this.carouselContainer.addEventListener("mouseleave", () =>
      this.handleCarouselDragEnd(),
    );

    // Modal controls
    this.modalCloseBtn.addEventListener("click", () => this.closeModal());
    this.modalBackdrop.addEventListener("click", () => this.closeModal());
    this.modalNavLeft.addEventListener("click", () => this.previousImage());
    this.modalNavRight.addEventListener("click", () => this.nextImage());

    // Keyboard navigation
    document.addEventListener("keydown", (e) => this.handleKeyboardNav(e));
  }

  /**
   * Update carousel item width based on viewport
   */
  updateCarouselItemWidth() {
    const firstItem = this.carouselTrack.querySelector(".carousel-item");
    if (firstItem) {
      this.carouselItemWidth = firstItem.offsetWidth + 16; // 16px is the gap
    }
  }

  /**
   * Scroll carousel left/right
   * @param {number} direction - 1 for right, -1 for left
   */
  scrollCarousel(direction) {
    const maxScroll =
      this.carouselTrack.scrollWidth - this.carouselContainer.clientWidth;
    this.currentCarouselPosition = Math.max(
      0,
      Math.min(
        maxScroll,
        this.currentCarouselPosition + direction * this.carouselItemWidth,
      ),
    );
    this.applyCarouselTransform();
  }

  /**
   * Handle carousel drag start
   */
  handleCarouselDragStart(e) {
    this.isDragging = true;
    this.dragStartX = e.clientX;
    this.dragOffset = 0;
  }

  /**
   * Handle carousel drag movement
   */
  handleCarouselDrag(e) {
    if (!this.isDragging) return;

    this.dragOffset = e.clientX - this.dragStartX;
    const transform = this.currentCarouselPosition - this.dragOffset;
    this.carouselTrack.style.transform = `translateX(-${transform}px)`;
  }

  /**
   * Handle carousel drag end
   */
  handleCarouselDragEnd() {
    if (!this.isDragging) return;
    this.isDragging = false;

    // Snap to nearest item if drag distance is significant
    const threshold = this.carouselItemWidth * 0.2; // 20% threshold
    if (Math.abs(this.dragOffset) > threshold) {
      const direction = this.dragOffset > 0 ? -1 : 1;
      this.scrollCarousel(direction);
    } else {
      this.applyCarouselTransform();
    }
  }

  /**
   * Apply transform to carousel track
   */
  applyCarouselTransform() {
    this.carouselTrack.style.transform = `translateX(-${this.currentCarouselPosition}px)`;
  }

  /**
   * Open project modal with slideshow
   */
  openProjectModal(project) {
    this.activeProject = project;
    this.currentImageIndex = 0;
    this.isModalOpen = true;

    this.modalProjectTitle.textContent = project.name;
    this.modalBackdrop.classList.add("active");
    this.modal.classList.add("active");

    this.displayModalImage();

    // Prevent body scroll when modal is open
    document.body.style.overflow = "hidden";
  }

  /**
   * Close project modal
   */
  closeModal() {
    this.isModalOpen = false;
    this.modalBackdrop.classList.remove("active");
    this.modal.classList.remove("active");

    // Restore body scroll
    document.body.style.overflow = "auto";
  }

  /**
   * Display current image in modal
   */
  displayModalImage() {
    if (!this.activeProject) return;

    const images = this.activeProject.images;
    const imageFile = images[this.currentImageIndex];
    this.modalImage.src = imageFile;

    // Update image counter
    this.modalImageCounter.textContent = `${this.currentImageIndex + 1} / ${images.length}`;
  }

  /**
   * Navigate to next image in modal
   */
  nextImage() {
    if (!this.activeProject) return;

    const images = this.activeProject.images;
    this.currentImageIndex = (this.currentImageIndex + 1) % images.length;
    this.displayModalImage();
  }

  /**
   * Navigate to previous image in modal
   */
  previousImage() {
    if (!this.activeProject) return;

    const images = this.activeProject.images;
    this.currentImageIndex =
      (this.currentImageIndex - 1 + images.length) % images.length;
    this.displayModalImage();
  }

  /**
   * Handle keyboard navigation
   */
  handleKeyboardNav(e) {
    if (!this.isModalOpen) return;

    if (e.key === "ArrowRight") {
      this.nextImage();
    } else if (e.key === "ArrowLeft") {
      this.previousImage();
    } else if (e.key === "Escape") {
      this.closeModal();
    }
  }
}

// Initialize when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  new AcademicProjects();
});
