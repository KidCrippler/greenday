# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Hebrew RTL (right-to-left) landing page for "Green Day" - a premium salad bar catering service targeting tech companies and organizations in Israel. The site is a single-page application built with vanilla HTML, CSS, and JavaScript.

## Architecture

**Frontend Stack:**
- Pure HTML5 with semantic structure
- Bootstrap RTL for responsive grid system
- Vanilla JavaScript with jQuery for interactivity
- CSS custom properties for theming
- Font Awesome for icons
- Multiple jQuery plugins for enhanced functionality

**Key Components:**
- `index.html` - Main landing page (single-page app)
- `formspree-example.html` - Form integration example
- `css/` directory contains all stylesheets
- `js/` directory contains all JavaScript files
- `images/` directory for media assets

**CSS Architecture:**
- `css/custom.css` - Primary custom styles with CSS variables
- `css/bootstrap-rtl.min.css` - RTL Bootstrap framework
- `css/style.css` - Additional custom styles
- `css/responsive.css` - Mobile responsiveness
- Multiple plugin-specific stylesheets

**JavaScript Architecture:**
- `js/WebsiteFunctions.js` - Core website functionality and form validation
- `js/javascript.js` - Additional interactive features
- Multiple jQuery plugins for UI components (colorbox, timepicker, owl carousel, etc.)

## Development Workflow

**No Build Process:** This is a static website with no build tools or package managers. All files are served directly.

**Local Development:**
- Open `index.html` directly in a browser, or
- Use a simple HTTP server: `python3 -m http.server 8000`

**File Structure:**
```
/
├── index.html              # Main landing page
├── formspree-example.html  # Form submission example
├── css/                    # All stylesheets
├── js/                     # All JavaScript files
├── images/                 # Media assets
└── .git/                   # Git repository
```

## Key Features

**RTL Support:** The entire site is designed for Hebrew (right-to-left) layout with proper text direction and alignment.

**Form Integration:**
- Contact form with real-time validation
- Currently uses mock submission (setTimeout simulation)
- `formspree-example.html` shows Formspree.io integration pattern

**Interactive Components:**
- Mobile navigation with hamburger menu
- Smooth scrolling navigation
- FAQ accordion sections
- Image gallery with lightbox (Colorbox)
- Form validation with error messaging
- Back-to-top functionality

**Styling System:**
- CSS custom properties in `css/custom.css` for consistent theming
- Color palette: Green (#69964A primary), Orange (#FF6B35 accent)
- Responsive design with mobile-first approach
- Bootstrap grid for layout structure

## Content Management

**Hebrew Content:** All text content is in Hebrew. When editing content, maintain RTL text direction and proper Hebrew typography.

**Images:** Located in `images/` directory with descriptive Hebrew alt text for accessibility.

**Contact Information:**
- Phone: 052-2508815
- Email: greendaytelaviv@gmail.com
- Address: המסגר 48, תל אביב

## Technical Notes

**Dependencies:** All JavaScript libraries are included locally (no CDN dependencies):
- jQuery 3.x
- Bootstrap 4.x RTL
- Various jQuery plugins (UI, Colorbox, Owl Carousel, etc.)

**Browser Support:** Modern browsers with focus on mobile responsiveness.

**Accessibility:** Semantic HTML structure, proper ARIA labels, keyboard navigation support.

**Form Handling:** Currently simulated. To implement real form submission, follow the pattern in `formspree-example.html` or integrate with preferred form handling service.