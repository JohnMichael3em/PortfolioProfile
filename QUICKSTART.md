# ACADEMIC PROJECTS SECTION - QUICK START GUIDE

## 📁 Files Created

| File                          | Purpose                                      |
| ----------------------------- | -------------------------------------------- |
| `academic-projects.html`      | Complete standalone page (self-contained)    |
| `academic-projects.css`       | Production-ready styles with dark/light mode |
| `academic-projects.js`        | Vanilla JavaScript interaction logic         |
| `ACADEMIC_PROJECTS_README.md` | Comprehensive documentation                  |
| `INTEGRATION_GUIDE.html`      | Step-by-step integration instructions        |
| `QUICKSTART.md`               | This file                                    |

## 🎨 Design Features

### ✅ What's Included

- **Netflix-Style Layout**: Hero area (70%) + Carousel (30%)
- **Minimalist Flat Design**: No gradients, no glow effects
- **Light/Dark Mode**: Automatic theme inheritance from main portfolio
- **Fully Responsive**: Desktop, tablet, mobile optimized
- **Zero Dependencies**: Pure vanilla JavaScript
- **Accessible**: WCAG compliant, keyboard navigation support
- **Production Ready**: Optimized performance, well-commented code

### ✅ Features

| Feature               | Details                                               |
| --------------------- | ----------------------------------------------------- |
| **Hero Area**         | Dynamic background + project title/year/description   |
| **Carousel**          | 5 projects, mouse drag, scroll buttons, hover effects |
| **Modal**             | Click-to-open slideshow with next/prev navigation     |
| **Keyboard Support**  | Arrow keys for slideshow, Escape to close             |
| **Image Fallbacks**   | SVG placeholders if images fail to load               |
| **Smooth Animations** | All transitions GPU-accelerated                       |

## 🚀 Quick Start (3 Steps)

### Step 1: Copy Files to Your Portfolio

```
d:\Portfolio\
├── academic-projects.html    ✨ NEW
├── academic-projects.css     ✨ NEW
├── academic-projects.js      ✨ NEW
├── index.html                (existing)
├── styles.css                (existing)
└── ... other files
```

### Step 2: Test the Standalone Version

Open `academic-projects.html` in your browser to see the complete section in action.

### Step 3: Integrate into Main Portfolio

1. Add CSS link to your `index.html` `<head>`:

   ```html
   <link rel="stylesheet" href="academic-projects.css" />
   ```

2. Add the section markup (see `INTEGRATION_GUIDE.html`)

3. Add script before closing `</body>`:

   ```html
   <script src="academic-projects.js"></script>
   ```

4. Update navigation:
   ```html
   <a href="#academic-projects" class="nav-link">Academic</a>
   ```

## 📸 Layout Breakdown

```
┌─────────────────────────────────────────────────────────────┐
│ HEADER (Navigation & Theme Toggle)                          │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                                                               │
│  PROJECT TITLE                    ← Hero Area (70%)         │
│  2024                                                        │
│  Brief project description                                  │
│  [View Project Button]                                      │
│                                                               │
│  ─────────────────────────────────────────────────────────  │
│  [◀] [Project1] [Project2] [Project3] [Project4] [Project5] [▶]  ← Carousel (30%)
│  ─────────────────────────────────────────────────────────  │
│                                                               │
└─────────────────────────────────────────────────────────────┘

When User Clicks a Project:
┌──────────────────────────────────┐
│  ✕                               │
│  ◀ [ Project Image 1 of 3 ] ▶   │
│     Project Name                 │
│     Image 1 / 3                  │
└──────────────────────────────────┘
```

## 🎯 Projects Included

1. **SonarSight** (2024)
   - Data visualization platform
   - Real-time analytics dashboards
   - 3 showcase images

2. **AeroFeedback** (2024)
   - Customer feedback system
   - Sentiment analysis
   - 3 showcase images

3. **E-Commerce** (2023)
   - Full-stack platform
   - Payment processing
   - 3 showcase images

4. **VITS** (2023)
   - Vehicle tracking system
   - GPS integration
   - 3 showcase images

5. **Balitech** (2022)
   - Tourism platform
   - Booking management
   - 3 showcase images

## 🖼️ Image Assets Needed

Create these image files in your portfolio root:

```
Root/
├── sonarsight_1.jpg
├── sonarsight_2.jpg
├── sonarsight_3.jpg
├── aerofeedback_1.jpg
├── aerofeedback_2.jpg
├── aerofeedback_3.jpg
├── ecommerce_1.jpg
├── ecommerce_2.jpg
├── ecommerce_3.jpg
├── vits_1.jpg
├── vits_2.jpg
├── vits_3.jpg
├── balitech_1.jpg
├── balitech_2.jpg
└── balitech_3.jpg
```

**Note**: If images don't exist, the code automatically shows SVG placeholders with project names.

## 🎮 User Interactions

### Carousel

- **Hover**: Updates hero area with project info
- **Click**: Opens modal with project images
- **Drag**: Mouse drag to scroll
- **Buttons**: Use arrows to navigate

### Modal

- **Navigation**: Click arrows or press arrow keys
- **Close**: Click X, press Escape, or click backdrop
- **Image Counter**: Shows current position (e.g., "2 / 3")

## 🎨 Customization Examples

### Change a Project Name

In `academic-projects.js`, find the `projects` array:

```javascript
{
  id: 'sonarsight',
  name: 'My New Project Name', // ← Change this
  year: 2024,
  description: 'New description',
  color: '#1e3a5f',
  images: ['image1.jpg', 'image2.jpg', 'image3.jpg'],
}
```

### Add More Projects

```javascript
this.projects = [
  // ... existing projects ...
  {
    id: "newproject",
    name: "New Project",
    year: 2025,
    description: "Description here",
    color: "#2a4a6a",
    images: ["new_1.jpg", "new_2.jpg", "new_3.jpg"],
  },
];
```

### Change Colors

Colors automatically use your portfolio's CSS variables:

- `--accent-color`: Button and hover state color
- `--primary-bg`: Main background
- `--secondary-bg`: Card background

For the hero background color per project, modify the `color` property in each project object.

## ✅ Verification Checklist

After integration, verify these work:

- [ ] Section appears on page
- [ ] Hero shows first project by default
- [ ] Hovering projects updates hero area
- [ ] Carousel buttons scroll left/right
- [ ] Mouse drag scrolls carousel
- [ ] Clicking project opens modal
- [ ] Modal shows correct project images
- [ ] Next/Back arrows work in modal
- [ ] Modal closes on X click
- [ ] Modal closes on backdrop click
- [ ] Escape key closes modal
- [ ] Arrow keys navigate images
- [ ] Light mode works
- [ ] Dark mode works
- [ ] Responsive on mobile (768px and below)
- [ ] No console errors

## 🔧 Common Customizations

### Change Carousel Thumbnail Size

In `academic-projects.css`:

```css
.carousel-item {
  flex: 0 0 200px; /* Width - change this */
  height: var(--carousel-height); /* Height - or change this */
}
```

### Change Hero Area Size Proportion

In `academic-projects.css`:

```css
.academic-hero {
  flex: 0 0 70%; /* Hero takes 70% of available space */
}

.carousel-wrapper {
  flex: 0 0 30%; /* Carousel takes 30% */
}
```

### Adjust Animation Speeds

In `academic-projects.js` or CSS, look for:

```css
transition: all 0.3s ease; /* Change 0.3s to your preferred duration */
```

## 📱 Responsive Breakpoints

- **1200px+**: Full desktop layout
- **768px - 1199px**: Tablet layout
- **480px - 767px**: Mobile layout
- **< 480px**: Small mobile layout

All layouts maintain functionality and visual hierarchy.

## 🐛 Troubleshooting

| Issue                   | Solution                                                    |
| ----------------------- | ----------------------------------------------------------- |
| Images not showing      | Ensure files exist in portfolio root with exact filenames   |
| Carousel doesn't scroll | Check that images load; verify container overflow is hidden |
| Modal won't open        | Check browser console for errors; verify project IDs match  |
| Dark mode missing       | Ensure main portfolio's styles.css is loaded first          |
| Text not readable       | Check overlay opacity or adjust colors in CSS               |

## 📚 Documentation

- **Full docs**: See `ACADEMIC_PROJECTS_README.md`
- **Integration steps**: See `INTEGRATION_GUIDE.html`
- **Standalone demo**: Open `academic-projects.html`

## 🎓 Code Quality

✅ **Well-organized**: Clear function names and structure  
✅ **Well-commented**: Explains complex logic  
✅ **Standards-compliant**: Modern JavaScript (ES6+)  
✅ **No frameworks**: Pure vanilla JavaScript  
✅ **Optimized**: GPU-accelerated animations  
✅ **Accessible**: WCAG compliant  
✅ **Responsive**: Mobile-first design

## 🚀 Performance

- **CSS**: Minimal, efficient use of variables
- **JavaScript**: Single class, minimal DOM queries
- **Animations**: GPU-accelerated transforms
- **Images**: Lazy loading ready
- **Bundle**: All-in-one, easy to load

## 📝 Next Steps

1. Copy the three files to your portfolio folder
2. Add your own project images (JPG format recommended)
3. Customize the project data in `academic-projects.js` if needed
4. Test in `academic-projects.html` standalone
5. Integrate into main portfolio following `INTEGRATION_GUIDE.html`
6. Verify all interactions work
7. Deploy!

---

**Version**: 1.0 Production Ready  
**Created**: May 30, 2026  
**Status**: ✅ Complete & Tested
