# Personal Portfolio Website

A modern, responsive, and maintainable personal portfolio website built with HTML5, CSS3, Vanilla JavaScript, and Vite.

The project follows a modular architecture with separate HTML partials, CSS modules, JavaScript ES modules, and structured content.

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
- Scalable and organized project architecture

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

| Technology             | Purpose                           |
| ---------------------- | --------------------------------- |
| HTML5                  | Website structure                 |
| CSS3                   | Styling and responsive layouts    |
| Vanilla JavaScript     | Interactive functionality         |
| JavaScript ES Modules  | Modular application logic         |
| Vite                   | Development server and build tool |
| @easy-vite/plugin-html | HTML partial integration          |
| Local Storage          | Theme preference persistence      |
| Git                    | Version control                   |
| GitHub                 | Repository hosting                |
| Cloudflare Pages       | Planned deployment                |

---

## Project Architecture

```text
personal-portfolio/
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.mjs
├── README.md
├── ARCHITECTURE.md
│
├── public/
│   └── images/
│       └── profile.png
│
├── src/
│   │
│   ├── css/
│   │   ├── main.css
│   │   │
│   │   ├── base/
│   │   │   ├── reset.css
│   │   │   ├── typography.css
│   │   │   └── variables.css
│   │   │
│   │   ├── components/
│   │   │   ├── developer-console.css
│   │   │   └── theme-toggle.css
│   │   │
│   │   ├── layout/
│   │   │   ├── container.css
│   │   │   └── header.css
│   │   │
│   │   └── sections/
│   │       ├── about.css
│   │       ├── certificates.css
│   │       ├── education.css
│   │       ├── hero.css
│   │       ├── projects.css
│   │       └── skills.css
│   │
│   ├── html/
│   │   ├── components/
│   │   │   ├── developer-console.html
│   │   │   └── social-links.html
│   │   │
│   │   ├── layout/
│   │   │   ├── header.html
│   │   │   └── footer.html
│   │   │
│   │   └── sections/
│   │       ├── about.html
│   │       ├── certificates.html
│   │       ├── contact.html
│   │       ├── education.html
│   │       ├── hero.html
│   │       ├── projects.html
│   │       └── skills.html
│   │
│   └── js/
│       ├── main.js
│       │
│       └── modules/
│           ├── developer-console.js
│           ├── navigation.js
│           └── theme.js
│
└── dist/
    └── Generated production build
```

Note: The `dist/` directory is generated during production builds and is not maintained as source code.

---

## Current Project Status

**Status: Active Development**

The project foundation, modular architecture, theme functionality, responsive header, navigation, Hero Section, About Section, Skills Section, Projects Section, Education Section, and Certificates Section have been implemented.

Development is progressing incrementally. Each milestone is implemented, tested, and committed separately.

### Completed Development

#### Project Foundation

- [x] Repository and project foundation
- [x] Vite configuration
- [x] HTML partial integration
- [x] Modular project architecture
- [x] Central CSS entry point
- [x] JavaScript application initialization

#### CSS Foundation

- [x] CSS reset
- [x] Global CSS variables
- [x] Typography foundation
- [x] Responsive container foundation
- [x] Header styling
- [x] Theme toggle styling

#### JavaScript Foundation

- [x] JavaScript entry point
- [x] Application initialization
- [x] Theme functionality
- [x] System theme detection
- [x] Theme preference persistence
- [x] Navigation functionality
- [x] Mobile menu functionality

#### Header and Navigation

- [x] Header HTML partial
- [x] Primary navigation
- [x] Responsive header layout
- [x] Mobile navigation functionality
- [x] Theme toggle integration

#### Hero Section

- [x] Hero HTML structure
- [x] Hero CSS implementation
- [x] Profile picture integration
- [x] Circular profile picture styling
- [x] Professional hero layout
- [x] Hero typography
- [x] Call-to-action buttons
- [x] Entrance animations
- [x] Responsive styling
- [x] Light and dark theme compatibility

#### About Section

- [x] About Section HTML structure
- [x] About Section CSS implementation
- [x] Main page integration

#### Skills Section

- [x] Skills Section HTML structure
- [x] Programming Languages category
- [x] Frontend Development category
- [x] Backend Development category
- [x] Database Management category
- [x] Skills card layout
- [x] Responsive CSS grid
- [x] Skill tag styling
- [x] Hover interactions
- [x] Left-aligned section heading
- [x] Light and dark theme variable integration
- [x] Reduced Motion support
- [x] Main stylesheet integration
- [x] Main page HTML integration
- [x] Production build verification

#### Projects Section

- [x] Projects Section HTML structure
- [x] Projects Section content
- [x] Projects Section styling
- [x] Main stylesheet integration
- [x] Main page integration

#### Education Section

- [x] Education Section HTML structure
- [x] Education Section content
- [x] Education Section CSS implementation
- [x] Main stylesheet integration
- [x] Main page integration

#### Certificates Section

- [x] Certificates Section HTML structure
- [x] Certificates Section CSS implementation
- [x] Main stylesheet integration
- [x] Main page HTML integration
- [x] Production build verification
- [x] Git commit and push

---

## Current Development Position

**Last implemented feature:** Certificates Section integration.

**Completed Website Sections:**

| Section      | Status    |
| ------------ | --------- |
| Hero         | Completed |
| About        | Completed |
| Skills       | Completed |
| Projects     | Completed |
| Education    | Completed |
| Certificates | Completed |
| Contact      | Pending   |
| Footer       | Pending   |

**Current Skills Categories:**

| Category              | Technologies                                      |
| --------------------- | ------------------------------------------------- |
| Programming Languages | C, C++, Java, Python, JavaScript, TypeScript, PHP |
| Frontend Development  | HTML, CSS, React, Tailwind CSS                    |
| Backend Development   | Node.js, Express.js                               |
| Database Management   | MongoDB, MySQL, SQL                               |

**Current Working Files:**

- `index.html`
- `src/html/sections/certificates.html`
- `src/css/sections/certificates.css`
- `src/css/main.css`

**Latest Development Milestone:**

Certificates Section has been integrated into the main page and committed to the GitHub repository.

**Branch:** `main`

**Remote:** `origin/main`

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
- [x] Hero Section CSS implementation
- [x] About Section initial implementation
- [x] Skills Section implementation
- [x] Skills Section responsive styling
- [x] Projects Section implementation
- [x] Education Section implementation
- [x] Certificates Section implementation
- [x] Certificates Section main page integration
- [ ] Hero Section visual refinement
- [ ] About Section visual refinement
- [ ] Contact Section
- [ ] Footer

### Phase 05 — Final Improvements

- [x] Hero entrance animations
- [x] Profile picture integration
- [x] Skip Navigation support
- [x] Reduced Motion support
- [x] Skills card hover interactions
- [ ] Complete responsive refinement
- [ ] Complete accessibility improvements
- [ ] Complete animation refinement
- [ ] Cross-browser testing
- [ ] Performance optimization
- [ ] Final production build verification
- [ ] Cloudflare Pages deployment

Note: Completed items represent implemented milestones. Additional browser testing, refinement, and integration checks may still be required.

---

## Design Guidelines

### Color Palette

| Token         | Color     |
| ------------- | --------- |
| Primary       | `#026372` |
| Primary Hover | `#034D59` |
| Secondary     | `#0E8492` |
| Accent        | `#18B6A4` |

Supporting colors include navy, black, blue, and teal.

### Design Principles

- Professional and modern visual identity
- Light and dark themes
- Consistent typography
- Consistent spacing
- Accessible color contrast
- Clean card-based layouts
- Subtle hover interactions
- Smooth transitions
- Purposeful animations
- Professional circular profile picture
- Consistent section alignment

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

Default local development address:

```text
http://localhost:5173
```

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

Default local preview address:

```text
http://localhost:4173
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

1. Keep HTML, CSS, JavaScript, and structured data separate.
2. Do not place all website markup inside `index.html`.
3. Keep each major website section in its own HTML partial.
4. Keep CSS organized by responsibility.
5. Use JavaScript ES modules.
6. Avoid unnecessary files and abstractions.
7. Preserve existing working functionality.
8. Do not duplicate existing modules.
9. Test each milestone before proceeding.
10. Keep documentation synchronized with actual development.
11. Never mark unfinished functionality as completed.
12. Follow the owner's requested development order.
13. Maintain a clean and scalable architecture.
14. Commit each meaningful development milestone separately.

---

## Documentation

| File              | Responsibility                                                            |
| ----------------- | ------------------------------------------------------------------------- |
| `README.md`       | Project overview, setup instructions, and development progress            |
| `ARCHITECTURE.md` | Technical architecture, file responsibilities, and implementation details |

Both documents must be updated after meaningful development milestones.

---

## Deployment

**Planned deployment platform:** Cloudflare Pages.

Deployment will be configured after development, integration testing, and production build verification.

The long-term goal is to maintain a publicly accessible portfolio website with an easy-to-update development and deployment workflow.

---

## Current Development Handoff

For future development sessions:

- **Repository:** https://github.com/aljamiio/personal-portfolio
- **Branch:** `main`
- **Remote:** `origin/main`
- **Current development status:** Project foundation and six website sections implemented.
- **Latest implemented feature:** Certificates Section.
- **Latest integration:** Certificates Section included in `index.html`.
- **Stylesheet entry point:** `src/css/main.css`
- **JavaScript entry point:** `src/js/main.js`
- **Next planned development milestone:** Contact Section.
- **Future refinement:** Hero and About Sections will receive additional visual improvements.

### Important Instructions for Future Development

1. First inspect the actual repository and Git history.
2. Verify the latest progress before modifying any files.
3. Review existing architecture before creating new files.
4. Do not unnecessarily modify completed sections.
5. Implement one small step at a time.
6. Provide complete code for modified files.
7. Verify each change before committing.
8. Keep README.md and ARCHITECTURE.md synchronized.
9. Preserve the existing design system and coding conventions.

**Development Order:**

Continue with the Contact Section unless the owner requests a different development priority.

---

Maintained by **Md. Jubayer Al Jami**
