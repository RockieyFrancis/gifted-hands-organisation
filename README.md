# Gifted Hands Charity Organisation Website

A professional, modern website for **Gifted Hands Charity Organisation** — dedicated to supporting vulnerable children and families through education, mentorship, and community support.

## 🎯 Project Overview

This website showcases the mission, programs, and team of Gifted Hands Charity Organisation. Built with vanilla HTML5, CSS3, and JavaScript for optimal performance and minimal dependencies.

## 📁 Project Structure

```
gifted-hands-organisation/
├── index.html              # Main website entry point
├── css/
│   └── styles.css         # All styling & responsive design
├── js/
│   └── script.js          # Client-side interactivity & animations
├── assets/
│   └── images/            # All website images & media
├── docs/
│   └── GHO CONSTITUTION   # Organization documents
├── README.md              # This file
├── .gitignore            # Git ignore rules
└── .vscode/              # VS Code workspace settings
```

## 🚀 Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No server or build tools required
- A text editor (VS Code recommended)

### Running Locally

1. **Clone or download the project:**
   ```bash
   git clone <repository-url>
   cd gifted-hands-organisation
   ```

2. **Open in browser:**
   - Double-click `index.html`, or
   - Use Live Server extension in VS Code (recommended):
     - Install "Live Server" extension
     - Right-click `index.html` → "Open with Live Server"

3. **View the website** at `http://localhost:5500` (or your configured port)

## 📋 Website Sections

| Section | Description |
|---------|-------------|
| **Header** | Sticky navigation with logo and menu links |
| **Hero** | Full-screen intro with auto-rotating image gallery |
| **About** | Organization vision, mission, and core values |
| **Team** | Leadership profiles (Founder, Co-founder, Financial Manager) |
| **Programs** | Four core programs: School Supplies, Scholarships, Tutoring, Community Outreach |
| **Impact** | Animated statistics (students supported, volunteer mentors, programs) |
| **Get Involved** | Tabbed interface for Volunteer, Donate, or Partner options + contact form |
| **Contact** | Email and phone contact details |
| **Footer** | Multi-column footer with organization info and links |

## 🛠️ Tech Stack

- **HTML5** — Semantic markup with ARIA labels for accessibility
- **CSS3** — Modern layouts (Grid, Flexbox), animations, CSS variables
- **JavaScript (Vanilla)** — No frameworks; pure ES6+ code
- **Responsive Design** — Mobile-first, works on all screen sizes

## ✨ Key Features

### Performance
- ✅ No external dependencies (zero build process)
- ✅ Lightweight (~150KB total)
- ✅ Fast load times
- ✅ Optimized images

### User Experience
- ✅ Smooth scroll behavior
- ✅ Staggered text animations
- ✅ Auto-rotating image slider (3s intervals)
- ✅ Animated counters (IntersectionObserver)
- ✅ Interactive tabbed content
- ✅ Mobile hamburger menu

### Accessibility
- ✅ Semantic HTML
- ✅ ARIA labels
- ✅ Focus management
- ✅ Keyboard navigation support
- ✅ Color contrast compliance

### Design
- ✅ Modern glassmorphism effects
- ✅ Gradient overlays
- ✅ Smooth transitions
- ✅ Professional color palette (Purple, Teal, Orange)
- ✅ Responsive typography (clamp function)

## 🎨 Customization

### Colors
Edit CSS variables in `css/styles.css`:
```css
:root {
  --brand: #6b46c1;      /* Primary purple */
  --brand-2: #0ea5a4;    /* Teal accent */
  --accent: #ff7a59;     /* Orange highlight */
  --text: #1f2937;       /* Text color */
}
```

### Content
Edit content directly in `index.html`:
- Team bios
- Program descriptions
- Statistics numbers
- Contact information

### Images
Replace images in `assets/images/`:
- Logo: `logo.jpeg`
- Team: `founder.jpg`, `cofounder.jpg`, `Fianancial Manager 2 .jpg`
- Hero slider: `Home.jpg` through `Home8.jpg`

## 📝 Files Reference

### index.html
Main HTML file with all page content and semantic structure.

### css/styles.css
- 800+ lines of CSS
- CSS custom properties (variables)
- Mobile-responsive media queries
- Animations and transitions

### js/script.js
Main JavaScript functionality:
- Mobile menu toggle
- Sticky header detection
- Image carousel (auto-rotate)
- Staggered text animations
- Animated counter statistics
- Tab switching
- Contact form handling

## 🔧 JavaScript Functions

| Function | Purpose |
|----------|---------|
| `navToggle` | Mobile menu toggle |
| `scrollListener` | Adds shadow to sticky header on scroll |
| `homeSlider` | Auto-rotating image carousel (3s intervals) |
| `staggerAnimation` | Text entrance animations |
| `counterObserver` | Animates stat numbers on scroll |
| `tabButtons` | Switches between tab panels |
| `contactForm` | Handles form submission |

## 🌐 Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📦 Asset Sizes

- Images: Optimize before uploading
  - Logo: ~50KB
  - Team photos: ~200KB each
  - Hero slides: ~500KB each
- CSS: ~45KB
- JavaScript: ~8KB

## 🚀 Deployment

### Static Hosting (Recommended)
- **Netlify**: Drag & drop the folder
- **Vercel**: Connect Git repository
- **GitHub Pages**: Push to `gh-pages` branch
- **AWS S3**: Upload files to S3 bucket

### Traditional Hosting
1. Upload all files to your web host via FTP
2. Set `index.html` as the default document
3. Ensure proper file permissions

## 🐛 Troubleshooting

**Images not showing:**
- Verify image files are in `assets/images/` folder
- Check file names match exactly (case-sensitive)
- Ensure browser cache is cleared

**Styling issues:**
- Verify CSS link in `index.html` points to `css/styles.css`
- Clear browser cache (Ctrl+Shift+Delete)
- Check browser console for errors

**JavaScript not working:**
- Verify script tag points to `js/script.js`
- Open browser DevTools (F12) and check console
- Ensure JavaScript is enabled in browser

## 👥 Team & Leadership

- **Founder & Executive Director** — School support, moral development, youth empowerment
- **Co-founder & Program Lead** — Mentorship, community care, program delivery
- **Financial Manager & Operations Support** — Budgeting, resource planning, transparency

## 📞 Contact

- **Email:** info@giftedhands.org
- **Phone:** +256 780413527

## 📜 License

This website is the property of Gifted Hands Charity Organisation. All rights reserved.

## 🤝 Contributing

For suggestions or improvements, please contact the organization directly.

---

**Last Updated:** 2026-07-07

**Website Status:** Active & Maintained

**Motto:** *"Together we are better"*

