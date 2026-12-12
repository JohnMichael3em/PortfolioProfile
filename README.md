# Professional Portfolio Website

A modern, fully-responsive, production-ready portfolio website built with vanilla HTML, CSS, and JavaScript. Features a clean UI with warm, hand-drawn cartoon illustrations, smooth animations, and interactive elements.

## Features

✨ **Modern Design**

- Clean, minimal UI design with smooth animations
- Fully responsive (mobile-first) layout
- Global Light/Dark Mode toggle
- Smooth scrolling throughout the site

🎨 **Visual Elements**

- Hand-drawn cartoon-style profile portrait (SVG with illustrative filters)
- Floating, drifting animated logos (Java, HTML, CSS)
- Illustrative tech stack icons with cross-hatching texture effects
- Smooth gradient accents and transitions

🎯 **Core Features**

- **Typing Animation**: Continuous text cycling with blinking cursor
- **Tech Stack Section**: Grid of technologies with proficiency bars
- **Dynamic Average Indicator**: Circular progress showing average proficiency
- **Auto-Advancing Carousel**: Projects showcase with manual controls
- **Project Details**: Click-to-scroll functionality for detailed project information
- **Contact Form**: Fully functional form with validation
- **Navigation**: Sticky navigation bar with smooth scrolling

## File Structure

```
portfolio/
│
├── index.html          # HTML structure and markup
├── styles.css          # All CSS styling and theming
├── script.js           # Vanilla JavaScript functionality
└── README.md           # This file
```

## Getting Started

### Installation

1. Clone or download this project
2. Open `index.html` in your web browser
3. No build tools or dependencies required!

### Live Preview

Simply open `index.html` in any modern web browser. The site is completely self-contained with no external dependencies (except for placeholder images from placeholder.com).

## Customization Guide

### 1. Change Profile Information

In `index.html`, locate the hero section:

```html
<h1>Welcome to My Portfolio</h1>
<div class="typing-container">
  <span class="typing-text" id="typingText"></span>
  <span class="typing-cursor"></span>
</div>
```

In `script.js`, modify the typing phrases array:

```javascript
const typingPhrases = ["I'm a BSIT Student", "I'm a Front End Developer"];
```

### 2. Update Tech Stack Proficiency

In `script.js`, edit the `techStackData` object:

```javascript
const techStackData = {
  technologies: [
    { name: "Python", proficiency: 90 },
    { name: "PHP", proficiency: 85 },
    { name: "C#", proficiency: 88 },
    // ... add more or modify
  ],
  // ...
};
```

To programmatically update a technology's proficiency:

```javascript
// Updates Python to 95% and refreshes the circular indicator
techStackData.updateProficiency("Python", 95);
```

### 3. Customize Colors and Themes

In `styles.css`, modify the CSS custom properties (variables) in the `:root` selector:

```css
:root {
  /* Light Mode Colors */
  --bg-primary: #ffffff;
  --text-primary: #2d3436;
  --accent-primary: #ff6b35;
  --accent-secondary: #ff7f50;
  /* ... more variables */
}

[data-theme="dark"] {
  --bg-primary: #1a1a1a;
  /* ... dark mode colors */
}
```

### 4. Add Your Projects

#### Update Carousel Slides:

In `index.html`, modify the carousel section:

```html
<div class="carousel-slide" data-project-id="your-project-id">
  <img src="your-image.jpg" alt="Project Name" class="slide-image" />
  <div class="slide-overlay">
    <h3>Your Project Name</h3>
    <p>Click to learn more</p>
  </div>
</div>
```

#### Add Project Details:

```html
<div class="project-detail" id="project-your-project-id">
  <h3>Your Project Name</h3>
  <div class="project-content">
    <p><strong>Description:</strong> Your project description here...</p>
    <p><strong>Technologies:</strong> List of technologies...</p>
    <!-- More content -->
  </div>
</div>
```

### 5. Replace Profile Portrait

The current portrait is an SVG illustration. To replace it with your own:

**Option A**: Use an image file

```html
<div class="hero-portrait">
  <img
    src="your-portrait.jpg"
    alt="Profile"
    style="max-width: 300px; border-radius: 15px;"
  />
</div>
```

**Option B**: Customize the SVG
Edit the SVG in the `hero-portrait` div in `index.html`:

```html
<svg viewBox="0 0 200 250" class="portrait-illustration">
  <!-- Modify the SVG paths and shapes -->
</svg>
```

### 6. Modify Navigation Links

In `index.html`, update the navigation menu:

```html
<ul class="nav-menu">
  <li><a href="#hero" class="nav-link">Home</a></li>
  <li><a href="#tech-stack" class="nav-link">Tech Stack</a></li>
  <li><a href="#projects" class="nav-link">Projects</a></li>
  <li><a href="#contact" class="nav-link">Contact</a></li>
</ul>
```

### 7. Update Footer and Social Links

In `index.html`, modify the footer section:

```html
<div class="social-links">
  <a href="https://github.com/yourname" aria-label="GitHub">GitHub</a>
  <a href="https://linkedin.com/in/yourname" aria-label="LinkedIn">LinkedIn</a>
  <a href="https://twitter.com/yourname" aria-label="Twitter">Twitter</a>
</div>
```

### 8. Customize Typography

In `styles.css`, modify font sizes in the `:root` selector:

```css
--font-size-base: 1rem;
--font-size-lg: 1.25rem;
--font-size-xl: 1.5rem;
--font-size-2xl: 2rem;
--font-size-3xl: 2.5rem;
--font-size-4xl: 3rem;
```

## JavaScript API Reference

### Tech Stack Management

```javascript
// Get average proficiency
const avg = techStackData.getAverageProficiency();

// Update a technology's proficiency
techStackData.updateProficiency("Python", 95);

// Access all technologies
console.log(techStackData.technologies);
```

### Carousel Control

```javascript
// Show specific slide (0-indexed)
showSlide(1);

// Next slide
nextSlide();

// Previous slide
prevSlide();
```

### Theme Management

```javascript
// Get current theme
const currentTheme = document.documentElement.getAttribute("data-theme");

// Set theme manually
document.documentElement.setAttribute("data-theme", "dark");
localStorage.setItem("theme", "dark");
```

### Project Details

```javascript
// Show specific project details
showProjectDetail("sonarsight");
```

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Features

- Intersection Observer for efficient animations
- Debounced scroll/resize events
- CSS transforms for smooth 60fps animations
- Lazy loading support for images
- Minimal JavaScript footprint

## Accessibility

- Semantic HTML structure
- ARIA labels for interactive elements
- Screen reader announcements
- Keyboard navigation (arrow keys for carousel)
- Focus indicators
- Color contrast compliant

## Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## Customizing Animations

### Typing Speed

In `script.js`:

```javascript
let typingSpeed = 100; // Speed when adding characters (ms)
let deletingSpeed = 50; // Speed when deleting characters (ms)
let pauseBetweenPhrases = 2000; // Pause between phrases (ms)
```

### Carousel Auto-Advance

In `script.js`:

```javascript
carouselAutoAdvance = setInterval(autoAdvanceCarousel, 4000); // 4 seconds
```

### Floating Logo Drift

In `styles.css`:

```css
animation: drift 6s ease-in-out infinite; /* Adjust duration */
animation-delay: 0s; /* Adjust delay per logo */
```

### Profile Portrait Float

In `styles.css`:

```css
animation: float 4s ease-in-out infinite; /* Adjust duration and movement */
```

## Deployment

### Netlify (Recommended - Free)

1. Push to GitHub
2. Connect to Netlify
3. Deploy with one click

### Vercel

1. Push to GitHub
2. Import project to Vercel
3. Automatic deployment

### GitHub Pages

1. Push to GitHub
2. Enable GitHub Pages in repository settings
3. Site live at `yourusername.github.io/portfolio`

### Traditional Hosting

1. Upload all files to your web server
2. Ensure all files are in the same directory
3. Access via your domain

## Customizing the SVG Illustrations

The site uses SVG filters for the cartoon cross-hatching effect. You can:

1. **Adjust filter intensity**: Modify the `feTurbulence` and `feDisplacementMap` values
2. **Change SVG colors**: Edit the `fill` attributes in SVG elements
3. **Add more detail**: Add more SVG elements to illustrations
4. **Replace with custom SVGs**: Export from design software and paste SVG code

## Tips for Best Results

1. **Replace placeholder images**: Update carousel image URLs for your projects
2. **Customize portrait**: Replace the SVG portrait with your actual headshot
3. **Update all text**: Replace placeholder content with your real information
4. **Test on mobile**: Ensure everything looks good on various devices
5. **Optimize images**: Compress images before adding to avoid performance issues
6. **Update colors**: Match the accent colors to your personal brand
7. **Add real links**: Update GitHub, LinkedIn, and social media URLs

## Troubleshooting

**Carousel not auto-advancing?**

- Check browser console for JavaScript errors
- Ensure script.js is properly linked
- Verify no JavaScript errors in console

**Dark mode not persisting?**

- Check localStorage is enabled in browser
- Clear browser cache and try again

**Animations not smooth?**

- Ensure you're using a modern browser
- Check GPU acceleration is enabled
- Try disabling browser extensions

**Images not loading?**

- Update placeholder.com URLs with your own images
- Check image paths are correct
- Ensure images are in the correct directory

## Performance Optimization Tips

1. **Compress images**: Use tools like TinyPNG
2. **Minify CSS/JS**: Use minifiers for production
3. **Use WebP format**: Convert images to WebP for better compression
4. **Cache busting**: Add version numbers to files (e.g., `styles.css?v=1.0`)
5. **Lazy loading**: Implement for below-the-fold images

## Future Enhancement Ideas

- Blog section with markdown support
- Dark mode theme variations
- Animated skill progress bars on scroll
- Integration with form submission service (Formspree, EmailJS)
- SEO optimization and metadata
- Analytics integration (Google Analytics, Plausible)
- Resume/PDF download button
- Testimonials carousel
- Service worker for offline support
- Progressive Web App (PWA) capabilities

## License

This portfolio template is free to use and modify for personal or commercial projects.

## Support

For issues, questions, or improvements:

1. Check this README for solutions
2. Review browser console for error messages
3. Test in different browsers
4. Clear cache and try again

---

**Created**: 2026
**Last Updated**: 2026
**Version**: 1.0.0

Happy portfolio building! 🚀
#   P o r t f o l i o P r o f i l e  
 