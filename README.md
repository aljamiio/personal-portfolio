# Personal Portfolio Website

A modern, responsive, and maintainable personal portfolio website built with HTML5, CSS3, Vanilla JavaScript, and Vite.

The project follows a modular architecture with separate HTML partials, CSS modules, JavaScript ES modules, and structured JSON data.

---

## Project Overview

The purpose of this project is to build a professional personal portfolio website that presents academic background, technical skills, projects, certificates, and contact information.

### Main Goals

- Professional and modern design
- Clean and maintainable code
- Modular HTML, CSS, and JavaScript
- Fully responsive across all screen sizes
- Light and dark theme support
- Reusable HTML components
- Smooth and purposeful animations
- Optimized production builds
- Easy future maintenance

---

## Owner Information

| Field      | Information                             |
| ---------- | --------------------------------------- |
| Name       | Md. Jubayer Al Jami                     |
| Role       | Aspiring Software Engineer              |
| Education  | Final-Year CSE Student                  |
| University | United International University         |
| Location   | Dhaka, Bangladesh                       |
| GitHub     | [aljamiio](https://github.com/aljamiio) |

---

## Technology Stack

| Technology            | Purpose                           |
| --------------------- | --------------------------------- |
| HTML5                 | Website structure                 |
| CSS3                  | Styling and responsive layouts    |
| Vanilla JavaScript    | Interactive functionality         |
| JavaScript ES Modules | Modular application logic         |
| JSON                  | Structured website content        |
| Vite                  | Development server and build tool |
| vite-plugin-html      | HTML partial integration          |
| Git                   | Version control                   |
| GitHub                | Repository hosting                |
| Cloudflare Pages      | Planned deployment                |

---

## Current Project Status

**Status: Active Development**

The project foundation, modular CSS architecture, JavaScript initialization, theme functionality, header navigation, and Hero Section implementation are in place.

Development is being completed incrementally. Each milestone is implemented, tested, and committed separately.

### Completed Development

- [x] Repository and project foundation
- [x] Vite configuration and HTML partial integration
- [x] Modular CSS foundation
- [x] CSS reset and global design variables
- [x] Typography foundation
- [x] Responsive container foundation
- [x] JavaScript application initialization
- [x] Theme toggle styling
- [x] Theme functionality
- [x] System theme detection
- [x] Header HTML partial
- [x] Header navigation styling
- [x] Navigation functionality
- [x] Mobile menu functionality
- [x] About Section HTML integration
- [x] Hero Section HTML structure
- [x] Hero profile picture integration
- [x] Circular profile picture styling
- [x] Professional two-column Hero layout
- [x] Hero typography and CTA buttons
- [x] Hero entrance animations
- [x] Profile picture floating animation
- [x] Hero responsive styling
- [x] Hero dark and light theme compatibility
- [x] Skip Navigation accessibility styling
- [x] Reduced Motion support

### Current Development Position

**Last implemented feature:** Professional Hero Section with profile picture and animations.

**Current working files:**

- `html/sections/hero.html`
- `src/css/sections/hero.css`
- `src/css/base/reset.css`
- `src/css/main.css`
- `public/images/profile.png`

**Last known build result:** Successful Vite production build before the latest reset.css update.

**Git status:** Latest Hero Section changes are awaiting final verification and commit.

**Branch:** `main`

**Remote:** `origin/main`

### Next Development Milestone

1. Complete Hero Section browser verification.
2. Refine Hero Section visuals if necessary.
3. Verify profile image and animations.
4. Test desktop, tablet, and mobile layouts.
5. Run the final production build.
6. Commit and push the completed Hero Section milestone.
7. Continue with About Section development.

---

## Development Roadmap

### Phase 01 — Project Foundation

- [x] Repository setup
- [x] Project documentation
- [x] Vite configuration
- [x] HTML partial integration

### Phase 02 — CSS Foundation

- [x] CSS entry point
- [x] CSS variables
- [x] CSS reset
- [x] Typography foundation
- [x] Responsive container foundation
- [x] Header styling
- [x] Theme toggle styling

### Phase 03 — JavaScript Foundation

- [x] JavaScript entry point
- [x] Application initialization
- [x] Theme functionality
- [x] System theme detection
- [x] Navigation functionality
- [x] Mobile menu functionality

### Phase 04 — Website Sections

- [x] Hero Section initial implementation
- [ ] Hero Section final verification and refinement
- [ ] About Section
- [ ] Skills Section
- [ ] Projects Section
- [ ] Education Section
- [ ] Certificates Section
- [ ] Contact Section
- [ ] Footer

### Phase 05 — Final Improvements

- [x] Hero entrance animations
- [x] Profile picture animation
- [x] Skip Navigation support
- [x] Reduced Motion support
- [ ] Complete responsive refinement
- [ ] Complete accessibility improvements
- [ ] Complete animation implementation
- [ ] Cross-browser testing
- [ ] Performance optimization
- [ ] Production build verification
- [ ] Cloudflare Pages deployment

Note: Completed items represent implemented development milestones. Additional testing and refinement may still be required.

---

## Design Guidelines

- Primary color: `#026372`
- Primary hover: `#034D59`
- Secondary color: `#0E8492`
- Accent color: `#18B6A4`
- Supporting colors: Navy, black, blue, and teal
- Light and dark themes
- Professional typography
- Consistent spacing
- Accessible contrast
- Smooth transitions
- Subtle and purposeful animations
- Professional circular profile picture

### Responsive Requirements

The website must support:

- Small mobile devices
- Mobile phones
- Tablets
- Laptops
- Desktop monitors

Responsive behavior must be considered during every development milestone.

### Animation Guidelines

- Smooth entrance animations
- Subtle floating effects
- Professional hover interactions
- Lightweight CSS animations
- Reduced Motion accessibility support
- Avoid unnecessary or distracting animations

---

## Installation and Development

### Prerequisites

- Node.js
- npm
- Git
- Visual Studio Code

### Clone Repository

```bash
git clone https://github.com/aljamiio/personal-portfolio.git
```

### Enter Project Directory

```bash
cd personal-portfolio
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

---

## Development Workflow

Every feature must follow this workflow:

1. Inspect the current project structure.
2. Identify the next development milestone.
3. Check existing files before creating new files.
4. Explain which files need to be created or modified.
5. Implement one small feature at a time.
6. Provide complete code for modified files.
7. Run the development server when necessary.
8. Test the feature in the browser.
9. Run `npm run build`.
10. Fix any errors before continuing.
11. Update README.md and ARCHITECTURE.md.
12. Commit and push the completed milestone.

### Git Commands

```bash
git status
git add .
git commit -m "type(scope): description"
git push origin main
```

Use small, descriptive commits. Avoid combining unrelated changes.

---

## Important Development Rules

1. Keep HTML, CSS, JavaScript, and JSON separate.
2. Do not place all website markup inside index.html.
3. Keep each major HTML section in its own partial.
4. Keep CSS organized by responsibility.
5. Use JavaScript ES modules.
6. Avoid unnecessary files and abstractions.
7. Preserve existing working functionality.
8. Do not duplicate existing modules.
9. Test each milestone before proceeding.
10. Keep documentation synchronized with actual development.
11. Never mark unfinished functionality as completed.
12. Follow the owner's requested development order.

---

## Documentation

| File              | Responsibility                                   |
| ----------------- | ------------------------------------------------ |
| `README.md`       | Project overview and development progress        |
| `ARCHITECTURE.md` | Technical architecture and implementation status |

Both documents must be updated after meaningful development milestones.

---

## Deployment

Planned deployment platform: Cloudflare Pages.

Deployment will be configured after development, integration testing, and production build verification.

---

## Current Development Handoff

For future development sessions:

- Repository: `https://github.com/aljamiio/personal-portfolio`
- Branch: `main`
- Current development status: Hero Section implemented; final verification and commit pending.
- Last implemented feature: Professional Hero Section with circular profile picture and CSS animations.
- Profile image: `public/images/profile.png`
- Next immediate task: Final Hero Section browser verification and Git commit.
- Next website section: About Section.

**Important:**

First inspect the actual repository and Git history. Verify the latest progress before modifying any files. Do not assume that the planned architecture and actual file structure are identical.

Do not skip unfinished Hero Section verification or start another section before the current milestone is completed.

---

Maintained by **Md. Jubayer Al Jami**
