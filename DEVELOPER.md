# Developer Guide — Gifted Hands Website

This guide explains the project architecture and how to work with the codebase.

## 🏗️ Architecture Overview

### Single-Page Static Website
- **No backend** — Pure frontend HTML/CSS/JavaScript
- **No database** — All content in HTML
- **No build process** — Direct browser execution
- **No server required** — Can run as file:// URL

### Technology Decisions
| Choice | Reason |
|--------|--------|
| Vanilla JS | No dependency bloat, maximum compatibility |
| CSS Grid + Flexbox | Modern layout without Bootstrap |
| CSS Variables | Easy theme customization |
| IntersectionObserver | Lazy load animations efficiently |
| Semantic HTML | SEO + accessibility |

---

## 📂 Directory Walkthrough

### Root Level
```
index.html          → Single entry point
.gitignore         → Version control rules
README.md          → User documentation
```

### /css
```
styles.css         → 800+ lines
├── Custom properties (colors, shadows)
├── Layout (header, hero, sections, footer)
├── Components (cards, buttons, forms)
├── Animations (stagger, slide, fade)
└── Responsive media queries
```

### /js
```
script.js          → 200+ lines
├── Navigation (mobile menu toggle)
├── Scroll effects (sticky header)
├── Image slider (auto-rotate)
├── Animations (staggered text)
├── Stats counters (intersection observer)
├── Tabs (form navigation)
└── Form handling
```

### /assets/images
```
images/
├── logo.jpeg           → Branding
├── founder.jpg         → Team photos
├── cofounder.jpg
├── Fianancial Manager 2 .jpg
├── Home.jpg to Home8.jpg  → Hero slider
├── community.jpg       → Event photos
├── team*.jpg           → Team photos
└── (other media)
```

### /docs
```
docs/
└── GHO CONSTITUTION   → Organization documents
```

---

## 🎯 Code Flow

### Page Load Sequence

```
1. Browser loads index.html
   ↓
2. CSS applied (styles.css)
   ↓
3. DOM ready → JavaScript runs (script.js)
   ↓
4. Event listeners attached
   ├── Navigation toggle
   ├── Scroll listener
   ├── Form submission
   ├── Tab buttons
   └── Image slider
   ↓
5. Initial animations
   ├── Hero text stagger
   ├── Image slider starts (3s loop)
   └── Page interactive
```

### Event Lifecycle

**Mobile Menu:**
```
User clicks ☰ button
  ↓
navToggle listener fires
  ↓
mainNav.classList.toggle('open')
  ↓
CSS displays/hides menu
  ↓
Click menu item → remove 'open' class
```

**Image Slider:**
```
Page loads → forEach creates slides
  ↓
setInterval fires every 3 seconds
  ↓
Update activeIndex
  ↓
Remove .active from current slide
  ↓
Add .active to next slide
  ↓
Trigger CSS transition (opacity 0.8s)
```

**Stat Counters:**
```
Page loads → IntersectionObserver watches .stat-number
  ↓
User scrolls to Impact section
  ↓
Counter enters viewport → isIntersecting = true
  ↓
requestAnimationFrame loop
  ↓
Increment number from 0 to target (1.2s duration)
  ↓
observer.unobserve() stops watching
```

---

## 🔌 CSS Architecture

### Layer Structure

```
CSS Layers (specificity order):
1. Custom Properties (variables)
2. Reset/Normalize (*, html, body)
3. Utilities (.container, .section)
4. Components (.btn, .card, .founder-card)
5. Layouts (.hero, .footer, .split-grid)
6. Animations (@keyframes)
7. Media Queries (responsive overrides)
```

### Key CSS Patterns

**CSS Variables (Theme Colors):**
```css
:root {
  --brand: #6b46c1;        /* Primary */
  --brand-2: #0ea5a4;      /* Secondary */
  --accent: #ff7a59;       /* Highlight */
  --text: #1f2937;         /* Text */
  --muted: #6b7280;        /* Muted */
}
```

**Responsive Typography:**
```css
font-size: clamp(1.45rem, 2.3vw, 1.95rem);
/* min: 1.45rem | preferred: 2.3vw | max: 1.95rem */
```

**Glassmorphism Effect:**
```css
background: rgba(255, 250, 245, 0.9);
backdrop-filter: blur(12px);
border: 1px solid rgba(107, 70, 193, 0.08);
```

**Grid Responsive:**
```css
.founder-team {
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
}
/* Automatically adjusts columns based on viewport */
```

---

## 🔧 JavaScript Architecture

### Module Pattern (Not Used)
Code is not modularized — all in one file for simplicity.
**For scaling:** Consider modules (const navModule = {...})

### Key Patterns

**Event Delegation:**
```js
// ❌ Avoid: Multiple listeners
forEach(btn => btn.addEventListener('click', ...))

// ✅ Better: Single listener
tabContainer.addEventListener('click', e => {
  if (e.target.matches('.tab-btn')) { ... }
})
```

**IntersectionObserver for Performance:**
```js
// Efficient scroll-triggered animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target)
      observer.unobserve(entry.target)
    }
  })
})
```

**requestAnimationFrame for Smooth Animation:**
```js
const step = (time) => {
  const progress = (time - start) / duration
  element.textContent = Math.floor(progress * target)
  if (progress < 1) requestAnimationFrame(step)
}
requestAnimationFrame(step)
```

---

## 🎨 Design System

### Color Palette
| Name | Hex | Usage |
|------|-----|-------|
| Brand | #6b46c1 | Headings, links, buttons |
| Brand-2 | #0ea5a4 | Form messages, accents |
| Accent | #ff7a59 | Highlights |
| Text | #1f2937 | Body text |
| Muted | #6b7280 | Secondary text |
| BG | #fffaf5 | Page background |
| Surface | #ffffff | Cards |

### Spacing Scale
```
0.25rem (4px)   → Gap between inline elements
0.5rem (8px)    → Small padding
1rem (16px)     → Standard padding
1.5rem (24px)   → Section padding
2rem (32px)     → Large padding
4rem (64px)     → Section spacing
```

### Typography
```css
font-family: "Segoe UI", Inter, Arial, sans-serif;

Sizes:
- .78rem (12px)    → Eyebrow/label
- 1rem (16px)      → Base text
- 1.35rem (21px)   → Card titles
- 1.95rem (31px)   → Section headers
- 3.6rem (57px)    → Hero heading (max)

Weights:
- 400 → Body text
- 600 → Emphasis
- 700 → Labels, buttons
- 800 → Headings
- 900 → Hero headline
```

---

## 🚀 Common Tasks

### Adding a New Section

1. **Add HTML:**
```html
<section id="my-section" class="section container">
  <div class="section-title">
    <p class="eyebrow">Label</p>
    <h2>Section Title</h2>
  </div>
  <!-- Content -->
</section>
```

2. **Add CSS:**
```css
#my-section {
  /* Custom styles */
}
```

3. **Add to Navigation:**
Edit index.html nav:
```html
<li><a href="#my-section">My Section</a></li>
```

### Updating Colors

1. Edit `:root` in `css/styles.css`
2. All elements using `var(--brand)` update automatically

### Adding Images

1. Save to `assets/images/`
2. Reference in HTML: `<img src="assets/images/filename.jpg" />`

### Mobile Responsive Check

Test breakpoints in `css/styles.css`:
- **860px and below** → 1 column layouts
- **700px and below** → Mobile menu, single-column grids

---

## 🧪 Testing Checklist

### Functionality
- [ ] Mobile menu toggle works
- [ ] Sticky header shadow appears on scroll
- [ ] Image slider rotates every 3 seconds
- [ ] Hero text animation on slide change
- [ ] Stat counters animate when scrolled to
- [ ] Tab buttons switch panels
- [ ] Contact form shows thank you message
- [ ] Footer year updates automatically

### Responsive
- [ ] Desktop (1200px+) — full layout
- [ ] Tablet (860px) — 2 columns
- [ ] Mobile (700px) — 1 column, hamburger menu
- [ ] All images load correctly
- [ ] Text readable on all sizes

### Performance
- [ ] Page loads fast (<2s)
- [ ] No console errors
- [ ] Smooth animations (60fps)
- [ ] Responsive to scroll (no jank)

### Accessibility
- [ ] Keyboard navigation works
- [ ] Focus states visible
- [ ] Color contrast adequate
- [ ] ARIA labels present
- [ ] Semantic HTML used

---

## 🐛 Debugging Tips

### Images Not Loading
```js
// Check paths in console
console.log(document.querySelectorAll('img')[0].src)
// Should be: assets/images/...
```

### CSS Not Applied
- Check file path: `css/styles.css` ✓
- Clear browser cache: Ctrl+Shift+Delete
- Check CSS link: `<link rel="stylesheet" href="css/styles.css" />`

### JavaScript Not Running
- Check file path: `js/script.js` ✓
- Open DevTools (F12) → Console tab
- Check for errors
- Verify script tag: `<script src="js/script.js"></script>`

### Animation Jank
- Use DevTools Performance tab
- Look for 60fps frame rate
- Reduce animation complexity if needed

---

## 📚 Browser APIs Used

| API | Purpose | Support |
|-----|---------|---------|
| `IntersectionObserver` | Scroll-triggered animations | Modern browsers |
| `requestAnimationFrame` | Smooth animations | All modern |
| `classList` | DOM manipulation | All modern |
| `querySelector(All)` | Element selection | All modern |
| `addEventListener` | Event handling | All |

---

## 📖 Resources

- [MDN Web Docs](https://developer.mozilla.org/) — Web standards
- [CSS Tricks](https://css-tricks.com/) — CSS patterns
- [Web.dev](https://web.dev/) — Web performance
- [A11y Project](https://www.a11yproject.com/) — Accessibility

---

## ✅ Best Practices

1. **Keep it simple** — No frameworks needed
2. **Progressive enhancement** — Works without JS
3. **Mobile-first** → Desktop enhancements
4. **Accessibility first** — Semantic HTML, ARIA
5. **Performance** → No tracking, analytics carefully
6. **Maintainability** → Clear code, comments where needed
7. **Testing** → Manual testing on real devices

---

**Last Updated:** 2026-07-07
