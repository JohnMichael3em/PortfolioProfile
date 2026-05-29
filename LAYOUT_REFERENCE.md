# 📐 Portfolio Layout & Components Reference

## 🎨 Page Structure

```
┌─────────────────────────────────────────────────────────────────┐
│  📍 NAVIGATION BAR (Fixed)                          [🌓 Theme]  │
│  JM        Home | Tech Stack | Projects | Contact              │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                          HERO SECTION                            │
├─────────────────────┬───────────────────────────────────────────┤
│                     │                                            │
│   ◯◯ ◯◯◯◯◯◯ ◯◯    │  John Michael Javines                      │
│  ◯     ╭─────╮    ◯  I'm a BSIT Student |_                     │
│ ◯   ╭─────────╮   ◯   (typing animation)                        │
│ ◯   │ PROFILE │   ◯                                             │
│ ◯   │  IMAGE  │   ◯   ● ● ● ● ●                                │
│ ◯   ╰─────────╯   ◯   (social icons: GitHub, LinkedIn, etc)   │
│  ◯  Java  ╰─────╮   ◯                                           │
│   ◯◯ ◯◯◯◯◯◯ ◯◯                                                │
│        (orbital)                                                 │
│   HTML     CSS                                                   │
│   (icons orbiting)                                               │
│                     │                                            │
└─────────────────────┴───────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                     TECH STACK SECTION                           │
│                                                                  │
│  HTML    CSS    JavaScript   Python    SQL                      │
│  80%     70%    60%          60%       60%                       │
│  ┌─┐    ┌─┐    ┌─┐          ┌─┐       ┌─┐                      │
│  │H│    │C│    │J│          │P│       │S│                      │
│  └─┘    └─┘    └─┘          └─┘       └─┘                      │
│  ▓▓▓▓▓▓▓░░░    ▓▓▓▓░░░░░░   ▓▓▓▓░░░░░░   ▓▓▓▓░░░░░░          │
│                                                                  │
│  MySQL   PostgreSQL  Laravel   SQLite                           │
│  50%     40%        30%       30%                               │
│  ┌─┐    ┌─┐         ┌─┐      ┌─┐                               │
│  │M│    │P│         │L│      │S│                               │
│  └─┘    └─┘         └─┘      └─┘                               │
│  ▓▓▓▓░░░▓▓░░░░░░░░  ▓▓░░░░░░░░░  ▓▓░░░░░░░░░                 │
│                                                                  │
│              ◐◑◒◓ Average: 55%                                  │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                     PROJECTS SECTION                             │
│                                                                  │
│  ❮  ╔═════════════════════════════════════════════════════╗ ❯  │
│     ║                                                       ║     │
│     ║          [Project Image with Dark Overlay]           ║     │
│     ║                                                       ║     │
│     ║  ► SonarSight (Audio Visualization)                  ║     │
│     ║                                                       ║     │
│     ╚═════════════════════════════════════════════════════╝     │
│                    ◉ ◎ ◎  (indicators)                         │
│                                                                  │
│  Project Details Section (appears when slide clicked):         │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │ SonarSight - Audio Visualization Application              │ │
│  │ A full-stack audio visualization web application built   │ │
│  │ with HTML5, CSS3, and JavaScript...                      │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                     CONTACT SECTION                              │
│                                                                  │
│  Contact Me                                                     │
│                                                                  │
│  Name: [_________________________]                              │
│  Email: [_________________________]                              │
│  Message:                                                       │
│  [_________________________________________________]             │
│  [_________________________________________________]             │
│                                                                  │
│                  [    SEND MESSAGE    ]                         │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│  © 2026 John Michael Javines. All rights reserved.              │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Component Animations

### 1. Orbital Ring Animation

```
Frame 0:    Box-shadow: 0 0 20px rgba(102, 126, 234, 0.6)
Frame 50%:  Box-shadow: 0 0 40px rgba(102, 126, 234, 0.8)  [BRIGHTER]
Frame 100%: Box-shadow: 0 0 20px rgba(102, 126, 234, 0.6)

Duration: 4 seconds (ease-in-out)
Effect: Pulsing glow around profile
```

### 2. Icon Orbiting

```
Java (Icon):
- Starts at 0deg rotation
- Orbits counterclockwise
- 170px from center
- 8 seconds per cycle
- Delay: 0 seconds

HTML (Icon):
- Starts at 120deg rotation
- Orbits clockwise (reverse)
- 170px from center
- 8 seconds per cycle
- Delay: 2.67 seconds

CSS (Icon):
- Starts at 240deg rotation
- Orbits counterclockwise
- 170px from center
- 8 seconds per cycle
- Delay: 5.33 seconds
```

### 3. Typing Animation

```
Frame 1:   "I"
Frame 2:   "I'"
Frame 3:   "I'm"
...
Frame 20:  "I'm a BSIT Student"
Pause for: 2 seconds
Delete...
Frame 20:  "I"
Frame 19:  ""
Pause for: 2 seconds
Next phrase: "I'm a Front End Developer"
Repeat...

Typing speed: 100ms per character
Deleting speed: 50ms per character
Pause between phrases: 2 seconds
```

### 4. Carousel Auto-Advance

```
Frame 0:   Slide 1 visible (transform: translateX(0%))
Frame 0-3s: Static
Frame 3-4s: Easing toward next slide
Frame 4s:  Slide 2 visible (transform: translateX(-100%))
Frame 4-8s: Static
Frame 8s:  Slide 3 visible (transform: translateX(-200%))
Frame 12s: Back to Slide 1 (transform: translateX(0%))

Cycle time: 4 seconds
Easing: cubic-bezier(0.25, 0.46, 0.45, 0.94)
Reset on: Manual button click or indicator click
```

### 5. Proficiency Bar Fill

```
Load page:
- Bar 1: 0% → 80% (duration: 0.5s, delay: 0ms)
- Bar 2: 0% → 70% (duration: 0.5s, delay: 100ms)
- Bar 3: 0% → 60% (duration: 0.5s, delay: 200ms)
- ...
- Bar 9: 0% → 30% (duration: 0.5s, delay: 800ms)

Each bar has:
- Gradient: purple → gold
- Glow: box-shadow with purple
- Staggered start
```

### 6. Project Details Fade-In

```
Before click:
- opacity: 0%
- transform: translateY(10px)
- display: none

On click:
- display: block
- Animate to:
  - opacity: 100%
  - transform: translateY(0px)
- Duration: 0.5s ease

On scroll away:
- Remove 'active' class
- Fades out
```

---

## 🎯 Color Application

### Primary Backgrounds

```
Body:        linear-gradient(135deg, #0f0c29, #302b63, #24243e)
Sections:    Overlaid gradients with rgba transparency
Navbar:      rgba(15, 12, 41, 0.95) with backdrop-filter blur(10px)
```

### Accent Colors

```
Purple (#667eea):
- Text gradients on headings
- Border highlights
- Glow effects on interactive elements
- Social icons on hover
- Progress ring color

Gold (#f59e0b):
- Secondary gradients in text
- Cursor glow
- Proficiency percentage text
- Logo branding
```

### Interactive Elements

```
Hover states:
- Background: More opaque or darker
- Color: Accent color
- Glow: Added box-shadow with accent
- Transform: translateY(-5px) for lift effect

Focus states:
- Outline: Accent color
- Box-shadow: Glow effect
- Background: Slight lightening
```

---

## 📐 Spacing & Sizing

### Desktop Layout (1200px+)

```
Hero Section:
- Container max-width: 1200px
- Grid columns: 1fr 1fr (50/50)
- Gap between: 4rem
- Profile image: 280px × 280px
- Orbital ring: 320px × 320px
- Floating icons: 60px × 60px

Tech Grid:
- Columns: auto-fit, minmax(150px, 1fr)
- Gap: 2rem
- Tech item padding: 2rem 1.5rem
- Icon size: 80px × 80px

Carousel:
- Height: 400px
- Arrow width/height: 1rem padding + 2rem font
```

### Tablet Layout (768px)

```
Profile image: 200px × 200px
Orbital ring: 220px × 220px
Floating icons: 45px × 45px
Carousel height: 300px
Hero padding: adjusted from 6rem to 3rem
```

### Mobile Layout (480px)

```
Profile image: 180px × 180px
Orbital ring: 200px × 200px
Floating icons: 45px × 45px
Single column: width 100%
Carousel height: 250px
Hero padding: 1rem left/right
```

---

## 🎨 Typography Scale

```
H1 (Hero title):           3.5rem (56px)
H2 (Section titles):       2.5rem (40px)
H3 (Subsection titles):    1.8rem (28.8px)
Typing animation text:     1.8rem (28.8px)
Body text:                 1rem (16px)
Small text (proficiency):  0.9rem (14.4px)
Tiny text (footer):        0.9rem (14.4px)

Font family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif
Line height: 1.6
Font weight: 400 (regular), 600 (semi-bold), 700 (bold), 800 (extra-bold)
```

---

## 🔗 Navigation Flow

```
User clicks: Navbar Link
        ↓
Scrolls smoothly to: Section
        ↓
Highlights: Current section active
        ↓
User scrolls: Manually down
        ↓
Updates: Current section in navbar
        ↓
User clicks: Carousel slide
        ↓
Scrolls to: Project details
        ↓
Shows: Project details fade-in
        ↓
Highlights: Project detail active
```

---

## 📊 Data Flow

### Tech Stack Data

```javascript
{
  technologies: [
    { name: 'HTML', proficiency: 80 },
    ...
  ]
}
    ↓
renderTechStack() // Creates HTML elements
    ↓
[HTML elements rendered in grid]
    ↓
updateCircularProgress() // Updates chart
    ↓
[Average calculated & animated]
```

### Carousel State

```
currentSlide = 0
    ↓
initializeCarousel()
    ↓
startAutoAdvance() [every 4 seconds]
    ↓
nextSlide()
    ↓
currentSlide = 1
    ↓
updateTransform() → translateX(-100%)
    ↓
updateIndicators() → dot 2 active
    ↓
[Repeat]
```

---

## 🎯 Interaction Points

### Clickable Elements

```
Floating icons:     Click → Scroll to tech-stack
Social icons:       Click → Open links (external)
Carousel arrows:    Click → Navigate slides
Indicator dots:     Click → Jump to slide
Carousel slide:     Click → Show project details
Theme toggle:       Click → Switch dark/light
Form submit:        Click → Validate & submit
Navbar links:       Click → Scroll to section
```

---

## 🔐 Form Flow

```
User fills form:
  Name: [Text input]
  Email: [Text input]
  Message: [Textarea]
        ↓
User clicks: SEND MESSAGE
        ↓
JavaScript validates:
  - All fields filled?
  - Email format valid?
        ↓
If invalid:
  - Alert user
  - Don't submit
        ↓
If valid:
  - Send to Formspree
        ↓
Formspree responds:
  - Success: Show alert
  - Failure: Use mailto fallback
        ↓
mailto opens:
  - Pre-fills: Name, Email, Message
  - User selects email client
```

---

## 📱 Breakpoint Strategy

```
<480px (Small phone)
├─ Portrait mode optimization
├─ Single column everything
├─ Smallest font sizes
└─ Minimal padding/margins

480px - 767px (Phone)
├─ Mobile layout
├─ Single column hero
├─ Stacked navigation
└─ Touch-friendly buttons

768px - 1199px (Tablet)
├─ Transitional layout
├─ May show 2 columns
├─ Adjusted spacing
└─ Keyboard/mouse friendly

1200px+ (Desktop)
├─ Full 2-column layout
├─ Maximum spacing
├─ All animations visible
└─ Optimal viewing
```

---

## 🎬 Animation Timing

```
Page load:
  0ms:    Proficiency bars start filling
  100ms:  Bar 2 starts
  200ms:  Bar 3 starts
  ...
  300ms:  Typing animation starts
  500ms:  All proficiency bars visible

Carousel:
  0-4s:   Slide 1 visible
  4-8s:   Slide 2 visible
  8-12s:  Slide 3 visible
  12-16s: Back to Slide 1
  (repeats)

Hover effects:
  0ms:    Mouse enters element
  300ms:  Hover animation complete

Theme toggle:
  0ms:    Click toggle
  0ms:    Attribute changes
  300ms:  CSS transitions complete
```

---

## 🔍 Viewport Coverage

```
Desktop (1920x1080):
  - All content visible without scroll
  - Hero section takes 100% viewport height
  - Navigation fixed at top

Tablet (768x1024):
  - Hero section may extend beyond viewport
  - Requires scrolling to see all content
  - Navigation still fixed

Mobile (375x667):
  - Hero section takes 60-70% viewport
  - Clear scrolling needed
  - Navigation optimized for small screens

Ultra-wide (3440x1440):
  - Max-width: 1200px container
  - Extra margins on sides
  - Content centered
```

---

## 🎓 Element Hierarchy

```
Structure Priority:

1️⃣ Navigation (Always visible)
   └─ Theme toggle

2️⃣ Hero Section (First viewport)
   ├─ Profile (left)
   │  ├─ Image
   │  ├─ Ring
   │  └─ Icons
   └─ Text (right)
      ├─ Heading
      ├─ Typing animation
      └─ Social links

3️⃣ Tech Stack (Second viewport)
   ├─ Grid
   └─ Progress indicator

4️⃣ Projects (Third viewport)
   ├─ Carousel
   └─ Details

5️⃣ Contact (Fourth viewport)
   └─ Form

6️⃣ Footer (Always last)
```

---

## 🚀 Performance Optimization

```
CSS Animations:
- GPU accelerated (transform, opacity)
- No layout thrashing
- Use will-change sparingly
- Smooth 60fps

JavaScript:
- Minimal reflows/repaints
- Event delegation where possible
- Debouncing scroll events
- Lazy loading tech items

Images:
- Optimized PNG/JPG
- Responsive sizing
- Format suitable (PNG for icons, JPG for photos)

File sizes:
- HTML: ~8KB
- CSS: ~25KB
- JS: ~12KB
- Total: ~45KB (before images)
```

---

This layout ensures a smooth, visually appealing experience across all devices! 🎉
