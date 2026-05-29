# 🌟 Portfolio Website - NEW DARK THEME REDESIGN

## 📋 Overview

Your portfolio has been completely redesigned with a **modern dark-themed UI** featuring:

- ✨ Glowing purple and gold accent colors
- 🌐 Circular profile image with animated orbital ring
- 🚀 Floating icons orbiting the profile (Java, HTML5, CSS3)
- ✍️ Typing animation with blinking cursor
- 📱 Fully responsive design
- 🎨 Smooth animations and transitions
- 💬 Contact form with email integration

---

## 🎨 Design Features

### Color Scheme (Dark Theme)

- **Primary Background**: Deep purple (`#0f0c29`)
- **Secondary Background**: Darker purple (`#1a1833`)
- **Accent Primary**: Vibrant Purple (`#667eea`)
- **Accent Secondary**: Gold (`#f59e0b`)
- **Text**: Light gray (`#e0e0e0`)
- **Muted Text**: Medium gray (`#a0a0a0`)

### Glowing Effects

- Neon glow on profile orbital ring
- Glowing accent elements throughout
- Smooth pulse animations on key elements
- Box shadows with color-matched glows

---

## 🏗️ Page Layout

### 1. Navigation Bar (Sticky)

- Fixed at top with blur/glass effect
- Links: Home, Tech Stack, Projects, Contact
- Theme toggle button (Light/Dark mode)
- Glowing border bottom

### 2. Hero Section

**Profile Section (Left)**:

- Circular profile image (280x280px)
- Animated orbital ring (alternates purple/blue and gold)
- Three floating icons orbiting the profile:
  - **Java** (Java icon) - Orange gradient
  - **HTML5** (< symbol) - Red gradient
  - **CSS3** (C symbol) - Blue gradient
- Icons are fully clickable - click to scroll to Tech Stack section

**Text Section (Right)**:

- Large heading: "John Michael Javines"
- Typing animation cycling through:
  - "I'm a BSIT Student"
  - "I'm a Front End Developer"
- Blinking cursor effect
- Social media icons (GitHub, LinkedIn, Facebook, Email)
- Each icon has hover glow effect

### 3. Tech Stack Section

- **Grid Layout**: 9 technologies displayed
- **Technologies**:
  1. HTML - 80%
  2. CSS - 70%
  3. JavaScript - 60%
  4. Python - 60%
  5. SQL - 60%
  6. MySQL - 50%
  7. PostgreSQL - 40%
  8. Laravel - 30%
  9. SQLite - 30%

- **For Each Tech**:
  - Circular icon with gradient
  - Technology name
  - Animated proficiency bar
  - Percentage text

- **Average Proficiency Indicator**:
  - Large circular progress chart (200x200px)
  - Shows average of all tech proficiency
  - Animated stroke-dashoffset
  - Currently calculates to **55%** average
  - **Updates dynamically** if values are changed in JavaScript

### 4. Projects Section

**Auto-Advancing Carousel**:

- Cycles every 4 seconds (configurable)
- Manual controls: Previous/Next arrows
- Dot indicators showing current slide
- Three projects:
  1. **SonarSight** - Audio visualization app
  2. **PLV OneSys** - Enterprise ERP system
  3. **OJT Tracker API** - Training management system

**Click-to-Scroll Feature**:

- Clicking any project slide smoothly scrolls to its details section
- Project details fade in/out smoothly
- Details section has proper scroll margin for visibility

**Keyboard Navigation**:

- Left Arrow: Previous slide
- Right Arrow: Next slide

### 5. Contact Section

- **Form Fields**:
  - Name (required)
  - Email (required, with validation)
  - Message (required)
  - Submit button

- **Form Submission**:
  - Primary: Formspree API (free form service)
  - Fallback: mailto: link if Formspree unavailable
  - Email address: johnmichaeljavines@plv.edu.ph

### 6. Footer

- Copyright notice
- Right-aligned positioning

---

## 🔧 Technical Implementation

### HTML Structure

- Semantic HTML5
- Proper section IDs for navigation
- Data attributes for carousel functionality
- Accessible form with proper labels

### CSS Features

- **CSS Variables**: Dark theme colors easily customizable
- **Gradients**: Linear gradients for text and backgrounds
- **Animations**:
  - `orbit` - Icon orbiting animation
  - `orbitalPulse` - Ring pulsing glow
  - `blink` - Cursor blinking
  - `fadeIn` - Project details entrance
- **Media Queries**: Responsive breakpoints at 768px and 480px
- **Backdrop Filters**: Glass morphism effects
- **Box Shadows**: Glowing effects with color matching

### JavaScript Features

- **Tech Stack Data**: Centralized object with all technologies
- **Dynamic Rendering**: Tech stack HTML generated from JS data
- **Average Calculation**: `getAverageProficiency()` function
- **Circular Progress**: Animated stroke-dashoffset update
- **Typing Animation**: Character-by-character with blinking cursor
- **Carousel**: Auto-advance with manual controls and indicators
- **Intersection Observer**: Smooth fade-in animations on scroll
- **Form Handling**: Formspree integration with mailto fallback
- **Theme Toggle**: localStorage persistence for theme preference
- **Smooth Scrolling**: Native `scroll-behavior: smooth`

---

## 🎯 Key Customization Points

### Modify Tech Stack

```javascript
// In script.js, find techStackData:
const techStackData = {
  technologies: [
    { name: "HTML", proficiency: 80 },
    { name: "CSS", proficiency: 70 },
    // ... modify values or add new techs
  ],
};
```

### Update Typing Phrases

```javascript
const typingPhrases = [
  "I'm a BSIT Student",
  "I'm a Front End Developer",
  // Add more phrases here
];
```

### Change Carousel Speed

```javascript
carouselInterval = setInterval(autoAdvance, 4000); // 4000ms = 4 seconds
```

### Customize Colors

```css
/* In styles.css, modify :root variables */
:root {
  --accent-purple: #667eea;
  --accent-gold: #f59e0b;
  /* ... other colors */
}
```

---

## 📱 Responsive Design

### Desktop (1200px+)

- Full layout with side-by-side hero sections
- Orbital icons visible and animated
- Full navigation menu

### Tablet (768px - 1199px)

- Adjusted spacing
- Smaller profile image
- Single column layout for hero
- Carousel controls repositioned

### Mobile (480px - 767px)

- Stacked layout
- Profile image smaller (200x200px)
- Orbital icons smaller (45px)
- Navigation menu hidden/simplified
- Carousel with smaller controls

### Small Phone (<480px)

- Further optimized spacing
- Minimal font sizes
- Carousel arrows positioned optimally
- All interactive elements remain touch-friendly

---

## ✨ Animation Details

### Orbital Ring Pulse

- 4-second cycle
- Glows from 0.6 to 0.8 opacity
- Smooth ease-in-out timing

### Icon Orbiting

- Java: 8-second orbit, normal direction
- HTML5: 8-second orbit, reversed direction, 2.67s delay
- CSS3: 8-second orbit, normal direction, 5.33s delay
- 170px orbit radius around profile center

### Proficiency Bar Fill

- Animated from 0% to final value on page load
- Staggered timing (100ms between each)
- Glowing gradient effect

### Circular Progress

- Smooth stroke-dashoffset animation (0.8s)
- Updates instantly when values change
- Glow effect on circle

---

## 🔗 Social Links

All links open in new tab:

- **GitHub**: https://github.com/JohnMichael3em
- **LinkedIn**: https://www.linkedin.com/in/johnmichaeljavines
- **Facebook**: https://facebook.com/jhnmchljvns.com.ph
- **Email**: mailto:johnmichaeljavines@plv.edu.ph

---

## 📊 Tech Stack Data

The proficiency values are stored in a JavaScript object:

```javascript
{
  name: 'HTML',
  proficiency: 80
}
```

**Average**: 55% (calculated from all 9 technologies)

The circular progress chart automatically updates when any value changes:

```javascript
techStackData.updateProficiency("HTML", 90); // Updates to 90% and refreshes chart
```

---

## 🎬 Carousel Features

- **Auto-Advance**: Every 4 seconds
- **Manual Controls**: Previous/Next buttons
- **Indicators**: 3 dots showing position
- **Click-to-Detail**: Click slide to view project details
- **Keyboard Nav**: Arrow keys work
- **Smooth Transition**: CSS cubic-bezier easing

---

## 📧 Contact Form Integration

### How It Works

1. Form submission to Formspree (free)
2. Email address: johnmichaeljavines@plv.edu.ph
3. Fallback: If Formspree unavailable, opens mailto link
4. Client-side validation for name, email, message

### Formspree Setup

- Free service with 50 submissions/month limit
- To set up permanently:
  1. Visit https://formspree.io
  2. Create account and get form endpoint
  3. Replace `mlqerrzq` in script.js with your endpoint

---

## 🌓 Theme Toggle

- Saves preference to localStorage
- Default: Dark theme
- Light theme CSS variables included
- Smooth transition between themes
- Works without page refresh

---

## 🎯 Browser Support

✅ **Supported**:

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## 🚀 Performance

- **No external dependencies** (except Formspree for forms)
- **Single page load** - all content on one page
- **Optimized animations** - 60fps smooth
- **Lazy loading** - tech items animate on scroll
- **Minimal JS** - Only necessary interactive features

---

## 📝 Files Included

1. **index.html** - Complete HTML structure
2. **styles.css** - Dark theme CSS with animations
3. **script.js** - All JavaScript functionality
4. **config.js** - Optional configuration file
5. **README.md** - Full documentation
6. **FEATURES.md** - Detailed feature guide
7. **PROJECT_INDEX.md** - File reference
8. **SETUP_CHECKLIST.md** - Implementation checklist

---

## 🔧 Troubleshooting

### Orbiting icons not animating?

- Check browser supports CSS animations
- Clear browser cache
- Check console for errors (F12)

### Profile image not showing?

- Replace placeholder URL with actual image
- Ensure image is square (300x300px minimum)
- Check image path/URL is correct

### Carousel not auto-advancing?

- Check JavaScript console for errors
- Verify carousel element IDs match HTML
- Ensure script.js is properly linked

### Form not submitting?

- Check email validation (valid format required)
- Try using mailto fallback (works offline)
- Check browser console for CORS errors

### Theme toggle not saving?

- Enable localStorage in browser settings
- Clear browser cookies and try again
- Check if private/incognito mode enabled

---

## 🎓 Learning Resources

This portfolio demonstrates:

- **HTML5** Semantic structure
- **CSS3** Advanced features (gradients, animations, filters)
- **JavaScript ES6+** Features (arrow functions, const/let)
- **Responsive Design** Mobile-first approach
- **Accessibility** ARIA labels and semantic HTML
- **Performance** Optimization techniques
- **API Integration** Formspree form submission

---

## ✅ Verification Checklist

Before sharing, verify:

- [ ] Profile image displays correctly
- [ ] Typing animation works smoothly
- [ ] Floating icons orbit around profile
- [ ] Tech stack displays all 9 items
- [ ] Average proficiency shows 55%
- [ ] Carousel auto-advances every 4s
- [ ] Previous/Next buttons work
- [ ] Clicking slide scrolls to details
- [ ] Keyboard arrow keys navigate carousel
- [ ] Social links open correctly
- [ ] Contact form validates input
- [ ] Form submission works (Formspree or mailto)
- [ ] Theme toggle saves preference
- [ ] Mobile layout looks good
- [ ] All links scroll smoothly
- [ ] No console errors

---

## 📞 Support

For issues or questions:

1. Check browser console (F12) for errors
2. Verify all files are in same directory
3. Test in different browser
4. Clear cache and refresh (Ctrl+Shift+R)
5. Check file paths match actual locations

---

## 🎉 You're All Set!

Your new dark-themed portfolio is ready to showcase your projects and skills. The design is:

- ✅ Professional and modern
- ✅ Fully interactive and animated
- ✅ Responsive on all devices
- ✅ Easy to customize
- ✅ Performance optimized

**Enjoy your new portfolio!** 🚀

---

**Last Updated**: May 29, 2026  
**Version**: 2.0 (Dark Theme Redesign)  
**Status**: Production Ready ✨
