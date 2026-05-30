// ACADEMIC PROJECTS - TECHNICAL ARCHITECTURE & API REFERENCE
// ============================================================

/**
 * PROJECT DATA STRUCTURE
 * =======================
 * Each project object contains all information needed for the carousel,
 * hero area updates, and modal slideshow.
 */

const projectStructure = {
  id: 'unique-slug',              // Used for DOM data attributes
  name: 'Project Display Name',   // Shows in hero & modal
  year: 2024,                     // Shows in hero area
  description: 'Full description of the project. This appears in the hero area when the project is hovered or selected.',
  color: '#1e3a5f',               // Hero background color (RGB hex)
  images: [
    'image1.jpg',                 // 3+ images per project
    'image2.jpg',                 // Used for modal slideshow
    'image3.jpg',                 // File names only (root folder)
  ],
};

/**
 * CLASS STRUCTURE
 * ===============
 * Single class: AcademicProjects
 * Instantiated on DOMContentLoaded
 * Manages entire section lifecycle
 */

class AcademicProjects {
  // INITIALIZATION
  constructor() { }
  init() { }
  renderCarouselItems() { }
  attachEventListeners() { }

  // HERO AREA MANAGEMENT
  updateHeroArea(project) { }        // Updates hero when hovering/selecting
  setDefaultProject() { }            // Sets first project on load

  // CAROUSEL NAVIGATION
  scrollCarousel(direction) { }      // direction: 1 (right) or -1 (left)
  updateCarouselItemWidth() { }      // Recalculates on resize

  // CAROUSEL MOUSE SUPPORT
  handleCarouselDragStart(e) { }
  handleCarouselDrag(e) { }
  handleCarouselDragEnd() { }
  applyCarouselTransform() { }

  // MODAL MANAGEMENT
  openProjectModal(project) { }
  closeModal() { }
  displayModalImage() { }

  // IMAGE NAVIGATION (Modal Slideshow)
  nextImage() { }                    // Cycles to next image
  previousImage() { }                // Cycles to previous image

  // KEYBOARD ACCESSIBILITY
  handleKeyboardNav(e) { }           // Arrow keys & Escape support
}

/**
 * EVENT FLOW & INTERACTIONS
 * ==========================
 */

// 1. PAGE LOAD
// ───────────
// DOMContentLoaded → AcademicProjects.init()
//   ├── renderCarouselItems()      - Generate 5 carousel items
//   ├── attachEventListeners()     - Wire up all events
//   ├── updateCarouselItemWidth()  - Calculate responsive size
//   └── setDefaultProject()        - Display first project in hero

// 2. HOVER PROJECT IN CAROUSEL
// ────────────────────────────
// mouseenter on carousel-item → updateHeroArea()
//   ├── Update heroTitle         - Project name
//   ├── Update heroYear          - Project year
//   ├── Update heroDescription   - Project description
//   ├── Change heroBackground    - Project color
//   └── Add .active class        - Visual indicator

// 3. SCROLL CAROUSEL
// ──────────────────
// Option A: Click scroll buttons
//   → scrollCarousel(direction) → applyCarouselTransform()

// Option B: Mouse drag
//   mousedown → handleCarouselDragStart()
//   mousemove → handleCarouselDrag()          (visual feedback)
//   mouseup/mouseleave → handleCarouselDragEnd()
//     └── Snap to nearest item if threshold met

// 4. CLICK PROJECT THUMBNAIL
// ──────────────────────────
// click on carousel-item → openProjectModal(project)
//   ├── Set activeProject
//   ├── Reset currentImageIndex to 0
//   ├── Add .active to modal and backdrop
//   ├── Prevent body scroll
//   └── displayModalImage()

// 5. NAVIGATE IMAGES IN MODAL
// ───────────────────────────
// Option A: Click arrows
//   click modal-nav-right → nextImage() → displayModalImage()
//   click modal-nav-left → previousImage() → displayModalImage()

// Option B: Keyboard
//   ArrowRight → nextImage()
//   ArrowLeft → previousImage()
//   Escape → closeModal()

// 6. CLOSE MODAL
// ──────────────
// Option A: Click X button
//   click modal-close → closeModal()

// Option B: Click backdrop
//   click modal-backdrop → closeModal()

// Option C: Keyboard
//   press Escape → closeModal()

// Result:
//   ├── Remove .active classes
//   ├── Restore body scroll
//   └── Reset state

/**
 * DOM SELECTORS REFERENCE
 * =======================
 */

const domElements = {
  // Carousel Elements
  carouselTrack: '#carouselTrack',          // Container for items
  carouselContainer: '#carouselContainer',  // Overflow container
  carouselBtnLeft: '#carouselBtnLeft',      // Left scroll button
  carouselBtnRight: '#carouselBtnRight',    // Right scroll button

  // Hero Elements
  heroTitle: '#heroTitle',                  // Project name heading
  heroYear: '#heroYear',                    // Project year text
  heroDescription: '#heroDescription',      // Project description
  heroBackground: '#heroBackground',       // Hero background color
  heroCtaBtn: '#heroCtaBtn',               // Call-to-action button

  // Modal Elements
  modalBackdrop: '#modalBackdrop',         // Dark overlay
  modal: '#projectModal',                  // Modal container
  modalCloseBtn: '#modalCloseBtn',         // X button
  modalImage: '#modalImage',               // Image element
  modalProjectTitle: '#modalProjectTitle', // Project name in modal
  modalImageCounter: '#modalImageCounter', // Image counter (e.g., "2/3")
  modalNavLeft: '#modalNavLeft',           // Back arrow button
  modalNavRight: '#modalNavRight',         // Next arrow button
};

/**
 * STATE VARIABLES
 * ===============
 */

const stateVariables = {
  // Carousel State
  currentCarouselPosition: 0,    // Horizontal scroll offset (px)
  carouselItemWidth: 0,          // Width of one carousel item + gap
  isDragging: false,             // Mouse drag in progress?
  dragStartX: 0,                 // Mouse X at drag start
  dragOffset: 0,                 // Current drag distance

  // Project State
  activeProject: null,           // Currently selected project object
  currentImageIndex: 0,          // Index in activeProject.images array
  isModalOpen: false,            // Is modal currently visible?
};

/**
 * CSS CLASSES REFERENCE
 * =====================
 */

const cssClasses = {
  // Active States
  active: '.active',                      // Applied to active items
  activeCarouselItem: '.carousel-item.active',
  activeModal: '.modal.active',
  activeBackdrop: '.modal-backdrop.active',

  // Interaction States
  carouselItemHover: '.carousel-item:hover',
  buttonHover: '.carousel-btn:hover',
  buttonActive: '.carousel-btn:active',

  // Layout Classes
  carouselWrapper: '.carousel-wrapper',
  academicHero: '.academic-hero',
  academicProjects: '.academic-projects',
};

/**
 * CSS VARIABLES USED
 * ==================
 * These are inherited from main portfolio styles.css
 */

const cssVariablesUsed = {
  '--primary-bg': 'Main background color',
  '--secondary-bg': 'Secondary background',
  '--text-primary': 'Main text color',
  '--text-secondary': 'Muted text color',
  '--accent-color': 'Interactive elements',
  '--border-color': 'Borders',
  '--shadow': 'Box shadows',
  '--spacing-sm': '1rem',
  '--spacing-md': '1.5rem',
  '--spacing-lg': '2rem',
  '--spacing-xxl': '4rem',
  '--transition': 'Animation duration (0.3s ease)',
  '--font-family': 'Font stack',
  '--font-size-base': '1rem',
  '--font-size-lg': '1.25rem',
  '--font-size-2xl': '2rem',
  '--font-size-3xl': '2.5rem',
};

/**
 * RESPONSIVE BREAKPOINTS
 * =======================
 */

const breakpoints = {
  desktop: '1200px+',      // Full layout
  tablet: '768px-1199px',  // Adjusted carousel
  mobile: '480px-767px',   // Stacked layout
  small: '<480px',         // Compact design
};

/**
 * ANIMATION TIMINGS
 * =================
 */

const animationTimings = {
  carouselScroll: '0.5s ease',      // Smooth scroll animation
  modalAppear: '0.4s ease',         // Modal entrance
  fadeIn: '0.3s ease',              // General fade in
  hover: '0.3s ease',               // Hover effects
};

/**
 * IMAGE HANDLING
 * ==============
 */

const imageHandling = {
  basePath: '/',                    // Root folder for images
  format: '.jpg or .png',           // Supported formats
  placeholderType: 'SVG',          // Fallback type if image fails
  perProject: 3,                    // Recommended images per project
};

/**
 * KEYBOARD SHORTCUTS
 * ==================
 */

const keyboardShortcuts = {
  nextImage: 'ArrowRight',          // Next image in modal
  previousImage: 'ArrowLeft',       // Previous image in modal
  closeModal: 'Escape',             // Close modal
};

/**
 * INTERACTION THRESHOLDS
 * ======================
 */

const thresholds = {
  dragSnapThreshold: 0.2,           // 20% of item width for drag snap
  hoverDebounce: 0,                 // No debounce for hover
  clickDebounce: 0,                 // No debounce for clicks
};

/**
 * USAGE EXAMPLES
 * ==============
 */

// Example 1: Add a new project
const newProject = {
  id: 'myproject',
  name: 'My Cool Project',
  year: 2025,
  description: 'This project demonstrates amazing features.',
  color: '#2a4a6a',
  images: ['myproject_1.jpg', 'myproject_2.jpg', 'myproject_3.jpg'],
};
// Then add to projects array in the class

// Example 2: Listen for project change
// Add custom event listener in your code:
document.addEventListener('projectChanged', (e) => {
  console.log('Now viewing:', e.detail.project.name);
});

// Example 3: Programmatically open project
// (Would require adding public method to class)
// academicProjects.openProjectModal(projects[0]);

// Example 4: Change carousel scroll amount
// Modify in scrollCarousel():
const scrollAmount = this.carouselItemWidth * 2; // Scroll 2 items

/**
 * BROWSER API USAGE
 * =================
 */

const browserApis = {
  // DOM Manipulation
  querySelector: 'Find elements',
  querySelectorAll: 'Find multiple elements',
  classList.add: 'Add CSS class',
  classList.remove: 'Remove CSS class',
  style.transform: 'Apply CSS transforms (GPU accelerated)',
  style.backgroundColor: 'Set inline styles',

  // Events
  addEventListener: 'Attach event listeners',
  mousedown: 'Mouse button pressed',
  mousemove: 'Mouse moved',
  mouseup: 'Mouse button released',
  click: 'Mouse clicked',
  keydown: 'Keyboard key pressed',

  // Viewport
  offsetWidth: 'Element width',
  offsetHeight: 'Element height',
  clientWidth: 'Visible width',
  scrollWidth: 'Total scrollable width',
  style.overflow: 'Manage scrolling',

  // Performance
  requestAnimationFrame: 'Not used (CSS handles animation)',
};

/**
 * PERFORMANCE CHARACTERISTICS
 * ===========================
 */

const performance = {
  cssAnimations: true,          // GPU-accelerated
  transform: true,              // Uses CSS transform (fast)
  willChange: false,            // Not needed for this
  requestAnimationFrame: false, // Not needed (CSS handles it)
  debouncing: false,            // Events are fast enough
  throttling: false,            // Events are fast enough
  memoryFootprint: 'Minimal',  // Single class instance
  layoutThrashing: 'Minimal',  // Few DOM queries
};

/**
 * DEBUGGING TIPS
 * ==============
 */

const debuggingTips = {
  // Check project data
  'View active project': 'console.log(this.activeProject)',

  // Check carousel state
  'View carousel position': 'console.log(this.currentCarouselPosition)',

  // Check modal state
  'Is modal open?': 'console.log(this.isModalOpen)',

  // Check current image
  'Current image index': 'console.log(this.currentImageIndex)',

  // Inspect element
  'Element in console': 'right-click → Inspect Element',

  // Check element rendering
  'Element exists?': 'console.log(document.getElementById("id"))',

  // Check active classes
  'View classes': 'element.className',

  // Check styles
  'View computed styles': 'getComputedStyle(element)',
};

/**
 * EXTENSION POSSIBILITIES
 * =======================
 */

const extensionPossibilities = [
  'Add video support in modal',
  'Add social sharing buttons',
  'Add like/favorite functionality',
  'Add project filtering by year/category',
  'Add image lazy loading',
  'Add touch swipe gestures',
  'Add image zoom functionality',
  'Add search/filter feature',
  'Add analytics tracking',
  'Add comments/reviews',
  'Add export as PDF',
  'Add project comparison',
  'Add related projects suggestions',
  'Add custom animations',
  'Add light mode toggle UI element',
];

/**
 * TROUBLESHOOTING REFERENCE
 * =========================
 */

const troubleshooting = {
  imagesNotShowing: {
    causes: [
      'Files not in root folder',
      'Filenames don\'t match exactly',
      'Wrong image format',
      '404 error (check console)',
    ],
    solution: 'Check browser console → Network tab → verify image URLs',
  },

  carouselNotScrolling: {
    causes: [
      'Overflow:hidden not set',
      'Track width not calculated',
      'Transform not applied',
    ],
    solution: 'Check that overflow:hidden exists on container',
  },

  modalNotOpening: {
    causes: [
      'JavaScript not loaded',
      'Project IDs mismatch',
      'Event listener not attached',
      'Console errors present',
    ],
    solution: 'Check browser console for errors',
  },

  darkModeNotWorking: {
    causes: [
      'Main styles.css not included',
      'Theme toggle not working',
      'CSS variables not defined',
    ],
    solution: 'Ensure main portfolio styles.css loads first',
  },
};

/**
 * END OF TECHNICAL REFERENCE
 */
