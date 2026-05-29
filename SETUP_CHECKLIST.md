<!-- QUICK START GUIDE -->

# Portfolio Setup Checklist

Complete these steps to personalize your portfolio:

## 🚀 Quick Start (5 minutes)

### Step 1: Test the Site

- [ ] Open `index.html` in your browser
- [ ] Verify all sections load correctly
- [ ] Test the light/dark mode toggle
- [ ] Click the floating logos to scroll to tech stack
- [ ] Test carousel controls (next, previous, indicators)

### Step 2: Basic Customization

- [ ] Open `index.html` and update the `<title>` tag with your name
- [ ] Update the site's main heading in the hero section
- [ ] Modify the typing phrases in `script.js` (look for `typingPhrases` array)

### Step 3: Replace Profile Picture

- [ ] Find a high-quality profile picture
- [ ] One of these options:
  - **Option A**: Replace the SVG portrait in HTML with `<img>` tag
  - **Option B**: Keep the cartoon SVG but change colors/style
- [ ] Ensure image is reasonably sized (300x300px or smaller)

---

## 🎯 Personalization (15-30 minutes)

### Step 4: Update Hero Section

**File**: `index.html`

- [ ] Change main heading text
- [ ] Update subtitle/description
- [ ] Modify CTA button text/link
- [ ] Update your portrait illustration

**File**: `script.js` or `config.js`

- [ ] Update typing phrases array with your roles

### Step 5: Customize Tech Stack

**File**: `index.html` or use `config.js`

- [ ] Update technology names
- [ ] Adjust proficiency percentages (0-100)
- [ ] Add/remove technologies as needed
- [ ] Colors are auto-applied from existing logos

**Update in script.js**:

```javascript
const techStackData = {
  technologies: [
    { name: "Your Tech", proficiency: 90 },
    // ... more
  ],
};
```

### Step 6: Add Your Projects

**File**: `index.html`

For each project, update:

1. **Carousel section**:
   - [ ] Replace placeholder image URL
   - [ ] Update project title
   - [ ] Keep `data-project-id` unique (used for linking)

2. **Project Details section**:
   - [ ] Add detailed description
   - [ ] List technologies used
   - [ ] Describe key features
   - [ ] Explain the challenge
   - [ ] Share your solution

Example project data:

```html
<div class="carousel-slide" data-project-id="my-project">
  <img src="my-image.jpg" alt="My Project" />
  <div class="slide-overlay">
    <h3>My Project Title</h3>
    <p>Click to learn more</p>
  </div>
</div>

<!-- Then add details below -->
<div class="project-detail" id="project-my-project">
  <h3>My Project Title</h3>
  <div class="project-content">
    <!-- Your content -->
  </div>
</div>
```

### Step 7: Update Navigation & Footer

**Navigation** (`index.html`):

- [ ] Verify all navigation links point to correct sections
- [ ] Add/remove menu items if needed

**Footer** (`index.html`):

- [ ] Update copyright year
- [ ] Replace social media links with your actual URLs
- [ ] Add your GitHub, LinkedIn, Twitter, etc.

### Step 8: Customize Colors & Theme

**File**: `styles.css`

Find the `:root` CSS section and update:

- [ ] `--accent-primary`: Main brand color
- [ ] `--accent-secondary`: Secondary color
- [ ] `--text-primary`: Main text color
- [ ] `--bg-primary`: Background color
- [ ] Dark mode colors in `[data-theme="dark"]`

---

## 🎨 Advanced Customization (Optional)

### Update Animations

**File**: `styles.css` or `script.js`

1. **Carousel Speed**:

   ```javascript
   // In script.js, change the interval (in milliseconds)
   carouselAutoAdvance = setInterval(autoAdvanceCarousel, 4000); // 4 seconds
   ```

2. **Typing Speed**:

   ```javascript
   let typingSpeed = 100; // Change this value (ms)
   let deletingSpeed = 50; // Change this value (ms)
   ```

3. **Floating Logo Animation**:
   ```css
   /* In styles.css, find @keyframes drift */
   animation: drift 6s ease-in-out infinite; /* Change 6s */
   ```

### Customize Fonts

**File**: `styles.css`

Look for `--font-family` and update:

```css
--font-family: "Your Font", sans-serif;
```

To use Google Fonts, add to `index.html`:

```html
<link
  href="https://fonts.googleapis.com/css2?family=Your+Font&display=swap"
  rel="stylesheet"
/>
```

### Add Custom SVG Icons

- [ ] Use tools like Figma or Illustrator to create icons
- [ ] Export as SVG
- [ ] Replace the SVG code in tech stack items

---

## 📱 Testing Checklist

### Desktop

- [ ] Test on Chrome/Firefox/Safari
- [ ] Test light mode
- [ ] Test dark mode
- [ ] All buttons clickable
- [ ] Forms submit properly

### Tablet

- [ ] Layout looks good at 768px width
- [ ] Carousel works with touch
- [ ] Text is readable
- [ ] Images display correctly

### Mobile

- [ ] Layout looks good at 375px width
- [ ] Touch interactions work
- [ ] Carousel is usable on small screen
- [ ] No horizontal scroll
- [ ] Form is easy to fill on phone

---

## 📤 Deployment

### Option 1: Netlify (Recommended)

- [ ] Create GitHub account (if needed)
- [ ] Push files to GitHub repository
- [ ] Connect repository to Netlify
- [ ] Site is live! ✨

### Option 2: GitHub Pages

- [ ] Create GitHub repository
- [ ] Push all files
- [ ] Enable GitHub Pages in settings
- [ ] Access at `yourusername.github.io`

### Option 3: Traditional Hosting

- [ ] Get FTP credentials from host
- [ ] Upload all files to web server
- [ ] Verify site works at your domain

### Option 4: Vercel

- [ ] Push to GitHub
- [ ] Import project in Vercel
- [ ] Deployment automatic

---

## 🔍 Quality Checklist

- [ ] All text is YOUR content (no placeholders)
- [ ] All project descriptions are accurate
- [ ] Links to social media are correct
- [ ] Images have loaded properly
- [ ] No console errors in browser
- [ ] Form validation works
- [ ] All animations are smooth
- [ ] Typing animation cycles correctly
- [ ] Carousel auto-advances
- [ ] Project detail sections display correctly
- [ ] Tech stack averages calculate correctly
- [ ] Light/dark mode toggle works
- [ ] No typos in content
- [ ] Mobile layout is responsive

---

## 🛠️ Troubleshooting

### Carousel not auto-advancing?

- [ ] Check browser console (F12) for errors
- [ ] Verify JavaScript file is linked in HTML
- [ ] Refresh the page
- [ ] Try a different browser

### Dark mode not saving?

- [ ] Clear browser cookies/cache
- [ ] Check if localStorage is enabled
- [ ] Verify script.js has no errors

### Images not showing?

- [ ] Verify image URLs are correct
- [ ] Check if images exist at those URLs
- [ ] Try uploading images to your server instead
- [ ] Use relative paths: `./images/photo.jpg`

### Typing animation not working?

- [ ] Check typing animation is starting (look at console)
- [ ] Verify typingPhrases array is not empty
- [ ] Ensure `typingText` element exists in HTML

---

## 📞 Need Help?

1. **Check the README.md** for detailed documentation
2. **Review the code comments** in each file
3. **Check browser console** (F12) for error messages
4. **Test in different browsers** to isolate issues
5. **Compare your code** with the original files

---

## ✅ Final Launch Checklist

Before sharing your portfolio:

- [ ] All personal information is correct
- [ ] No placeholder text remains
- [ ] All images have loaded
- [ ] No broken links
- [ ] Mobile version looks good
- [ ] All interactive elements work
- [ ] Form submission works
- [ ] Performance is good (no lag)
- [ ] SEO basics (title, description)
- [ ] Social links are correct
- [ ] Portfolio is live and accessible

---

## 🚀 Congratulations!

Your portfolio is ready to share with the world!

**Next Steps**:

1. Share the link with employers
2. Add to your resume/CV
3. Share on social media
4. Get feedback from friends
5. Continually update with new projects

---

**Document Version**: 1.0  
**Last Updated**: 2026  
**Status**: Production Ready ✨
