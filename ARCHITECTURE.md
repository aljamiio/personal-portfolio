# Project Architecture

## Personal Portfolio Website

**Project Name:** Personal Portfolio Website  
**Project Owner:** Md. Jubayer Al Jami  
**Architecture Type:** Modular Single Page Application (SPA)  
**Version:** 1.0.0  
**Status:** Architecture Planning

---

## 1. Architecture Overview

This document defines the technical architecture, directory structure, file responsibilities, application flow, data management strategy, and deployment architecture of the Personal Portfolio Website.

The primary objective is to establish a scalable, maintainable, modular, and well-documented foundation for the entire project.

The architecture follows a modular frontend approach using HTML5, CSS3, and Vanilla JavaScript without introducing unnecessary frameworks or backend dependencies.

### Architectural Principles

- Modularity and separation of concerns.
- Reusable and maintainable code.
- Centralized design tokens and styling.
- Data-driven content management using JSON.
- Responsive and mobile-first development.
- Accessibility and SEO best practices.
- Performance-focused implementation.
- Consistent naming conventions.
- Incremental development with version control.

---

## 2. Technology Stack

| Technology         | Purpose                            |
| ------------------ | ---------------------------------- |
| HTML5              | Semantic page structure            |
| CSS3               | Styling, layout, animations        |
| Vanilla JavaScript | Application logic and interactions |
| JSON               | Structured portfolio data          |
| Git                | Version control                    |
| GitHub             | Source code repository             |
| Cloudflare Pages   | Website hosting and deployment     |

### Technology Constraints

- No frontend framework initially.
- No backend server initially.
- No database initially.
- No unnecessary external dependencies.
- Native browser technologies will be prioritized.

---

## 3. Project Directory Structure

The following directory structure represents the planned architecture of the project.

```text
personal-portfolio/
│
├── index.html
├── README.md
├── ARCHITECTURE.md
├── .gitignore
├── LICENSE
│
├── src/
│   │
│   ├── css/
│   │   ├── main.css
│   │   ├── variables.css
│   │   ├── reset.css
│   │   ├── base.css
│   │   ├── layout.css
│   │   ├── components.css
│   │   ├── sections.css
│   │   ├── animations.css
│   │   └── responsive.css
│   │
│   ├── js/
│   │   ├── main.js
│   │   ├── theme.js
│   │   ├── navigation.js
│   │   ├── animations.js
│   │   ├── components.js
│   │   └── contact.js
│   │
│   ├── data/
│   │   ├── profile.json
│   │   ├── skills.json
│   │   ├── projects.json
│   │   ├── education.json
│   │   ├── experience.json
│   │   └── certificates.json
│   │
│   └── assets/
│       │
│       ├── images/
│       │   ├── profile/
│       │   ├── projects/
│       │   ├── backgrounds/
│       │   └── thumbnails/
│       │
│       ├── icons/
│       ├── fonts/
│       ├── documents/
│       └── certificates/
│
├── docs/
│   ├── DEVELOPMENT.md
│   ├── DEPLOYMENT.md
│   ├── DESIGN-SYSTEM.md
│   ├── DEVELOPMENT-ROADMAP.md
│   └── CHANGELOG.md
│
└── .github/
    └── workflows/
```

---

## 4. Directory and File Responsibilities

### 4.1 Root Directory

| File              | Responsibility                                  |
| ----------------- | ----------------------------------------------- |
| `index.html`      | Main HTML entry point                           |
| `README.md`       | Project introduction and documentation overview |
| `ARCHITECTURE.md` | System architecture and folder structure        |
| `.gitignore`      | Excludes unnecessary files from Git             |
| `LICENSE`         | Project licensing information                   |

### 4.2 CSS Architecture — `src/css/`

| File             | Responsibility                             |
| ---------------- | ------------------------------------------ |
| `main.css`       | Central stylesheet and CSS imports         |
| `variables.css`  | Design tokens, colors, typography, spacing |
| `reset.css`      | Browser style normalization                |
| `base.css`       | Global typography and foundational styles  |
| `layout.css`     | Containers, grids, and layout utilities    |
| `components.css` | Reusable UI component styles               |
| `sections.css`   | Individual portfolio section styles        |
| `animations.css` | Transitions and animation definitions      |
| `responsive.css` | Responsive breakpoints and mobile layouts  |

**CSS Architecture Rules:**

- Use CSS custom properties for centralized design tokens.
- Avoid unnecessary duplication.
- Keep component styles reusable.
- Separate global styles from section-specific styles.
- Follow a mobile-first responsive strategy.

### 4.3 JavaScript Architecture — `src/js/`

| File            | Responsibility                                |
| --------------- | --------------------------------------------- |
| `main.js`       | Application initialization                    |
| `theme.js`      | Dark/Light theme functionality                |
| `navigation.js` | Navigation and mobile menu                    |
| `animations.js` | Scroll-based and interactive animations       |
| `components.js` | Reusable UI rendering and component utilities |
| `contact.js`    | Contact section interactions and validation   |

**JavaScript Architecture Rules:**

- Use ES Modules.
- Keep individual modules focused on specific responsibilities.
- Avoid unnecessary global variables.
- Separate application logic from presentation.
- Prefer reusable functions.
- Handle errors appropriately.

### 4.4 Data Architecture — `src/data/`

Portfolio information will be maintained separately from application logic.

| File                | Responsibility                                |
| ------------------- | --------------------------------------------- |
| `profile.json`      | Personal introduction and profile information |
| `skills.json`       | Technical and professional skills             |
| `projects.json`     | Portfolio projects and descriptions           |
| `education.json`    | Academic background                           |
| `experience.json`   | Professional experience                       |
| `certificates.json` | Certifications and achievements               |

**Data Management Principles:**

- Store structured information in JSON.
- Keep content separate from HTML and JavaScript.
- Use consistent property naming.
- Update portfolio content without unnecessarily modifying application logic.
- Validate JSON structures before deployment.

### 4.5 Assets Architecture — `src/assets/`

| Directory             | Responsibility                   |
| --------------------- | -------------------------------- |
| `images/profile/`     | Profile photographs              |
| `images/projects/`    | Project screenshots and images   |
| `images/backgrounds/` | Background visuals               |
| `images/thumbnails/`  | Preview images                   |
| `icons/`              | Interface and technology icons   |
| `fonts/`              | Local typography resources       |
| `documents/`          | Downloadable documents           |
| `certificates/`       | Certificate images and documents |

---

## 5. System Architecture

The application follows a layered frontend architecture.

### 5.1 Architecture Layers

**Presentation Layer**

Responsible for displaying the website interface.

- HTML structure
- CSS styling
- Responsive layouts
- UI components
- Visual animations

**Application Logic Layer**

Responsible for handling user interactions and application behavior.

- Theme management
- Navigation
- UI interactions
- Animation controls
- Component initialization

**Data Layer**

Responsible for providing structured portfolio information.

- Profile data
- Skills data
- Project data
- Education data
- Experience data
- Certificate data

**Asset Layer**

Responsible for storing and providing static resources.

- Images
- Icons
- Fonts
- Documents
- Certificates

### 5.2 System Architecture Diagram

```text
                 USER
                   |
                   v
            index.html
                   |
                   v
          PRESENTATION LAYER
                   |
          +--------+--------+
          |                 |
          v                 v
       HTML5               CSS3
          |                 |
          +--------+--------+
                   |
                   v
          APPLICATION LAYER
                   |
              main.js
                   |
       +-----------+-----------+
       |           |           |
       v           v           v
     Theme     Navigation  Components
       |           |           |
       +-----------+-----------+
                   |
                   v
              DATA LAYER
                   |
                JSON
                   |
       +-----------+-----------+
       |           |           |
       v           v           v
    Profile     Projects     Skills
       |           |           |
       +-----------+-----------+
                   |
                   v
              ASSET LAYER
                   |
          +--------+--------+
          |        |        |
          v        v        v
        Images   Icons    Fonts
```

---

## 6. Application Initialization Flow

The application will follow a predictable initialization sequence.

1. Browser loads `index.html`.
2. HTML document initializes the page structure.
3. CSS files load the design system and layouts.
4. JavaScript entry point (`main.js`) executes.
5. Application modules are initialized.
6. JSON data is fetched where required.
7. Portfolio sections render their respective content.
8. Interactive features become available.

### Application Flow

```text
Browser Request
      |
      v
  index.html
      |
      v
  Load CSS
      |
      v
  main.js
      |
      v
Initialize Modules
      |
      v
Load JSON Data
      |
      v
Render Portfolio Sections
      |
      v
Enable Interactions
      |
      v
Website Ready
```

---

## 7. Design System Architecture

The website will maintain a consistent visual identity through a centralized design system.

### Color System

Primary brand color:

`#026372`

The design system will include:

- Primary colors
- Secondary colors
- Background colors
- Surface colors
- Text colors
- Border colors
- Accent colors

### Theme Management

The application will support:

- Dark Mode
- Light Mode
- Theme switching
- Persistent theme preference
- System theme preference as an initial fallback

Theme-related variables will be centralized in `variables.css`.

### Typography

A consistent typography system will define:

- Font families
- Font sizes
- Font weights
- Line heights
- Letter spacing

### Spacing and Layout

Reusable spacing tokens and layout utilities will maintain consistency throughout the website.

Detailed design specifications will be documented in `docs/DESIGN-SYSTEM.md`.

---

## 8. Data Flow Architecture

The portfolio will use JSON files as its primary content source.

### Data Flow

```text
JSON Files
    |
    v
JavaScript Data Modules
    |
    v
Data Processing
    |
    v
DOM Rendering
    |
    v
User Interface
```

The application will use the native Fetch API to retrieve JSON data.

Data-dependent rendering will include appropriate loading and error handling.

All JSON resources must be served through a local development server or deployed HTTP server rather than relying on direct `file://` access.

---

## 9. Navigation Architecture

The website will use a single-page navigation structure.

Planned sections:

1. Home
2. About
3. Skills
4. Projects
5. Education
6. Experience
7. Certificates
8. Contact

Navigation will support:

- Smooth scrolling
- Active section indication
- Mobile navigation
- Accessible keyboard interaction
- Responsive navigation layouts

---

## 10. Security and Accessibility

### Security Principles

- Avoid unnecessary third-party dependencies.
- Validate and safely handle external data.
- Avoid unsafe DOM insertion.
- Use secure external links.
- Never expose private credentials or API secrets in the repository.
- Apply appropriate security headers through the hosting configuration where supported.

### Accessibility Principles

- Semantic HTML elements.
- Meaningful alternative text.
- Keyboard accessibility.
- Visible focus indicators.
- Sufficient color contrast.
- Accessible navigation.
- Reduced-motion support.

---

## 11. Performance and SEO Architecture

### Performance

- Optimize image sizes.
- Use modern image formats where appropriate.
- Minimize unnecessary JavaScript execution.
- Use lazy loading for non-critical images.
- Avoid excessive animations.
- Keep CSS and JavaScript modular.

### SEO

- Meaningful page title.
- Meta description.
- Semantic HTML structure.
- Open Graph metadata.
- Descriptive image alternative text.
- Appropriate heading hierarchy.
- Sitemap and robots configuration when appropriate.

---

## 12. Deployment Architecture

The project will be hosted using Cloudflare Pages.

### Deployment Flow

```text
Local Development
       |
       v
   Git Commit
       |
       v
 GitHub Repository
       |
       v
 Cloudflare Pages
       |
       v
 Automatic Build/Deploy
       |
       v
 Production Website
```

### Deployment Strategy

- GitHub will act as the primary source repository.
- Cloudflare Pages will connect to the GitHub repository.
- Production deployment will follow the configured production branch.
- New commits pushed to the production branch will trigger deployment.
- The website will be served as a static website.

**Build Configuration:**

| Setting                | Value  |
| ---------------------- | ------ |
| Framework Preset       | None   |
| Build Command          | None   |
| Build Output Directory | `/`    |
| Production Branch      | `main` |

---

## 13. Development Standards

The project will follow these development standards:

- Use meaningful and descriptive file names.
- Maintain consistent indentation.
- Keep modules small and focused.
- Avoid duplicated code.
- Write maintainable JavaScript.
- Follow consistent CSS naming conventions.
- Keep documentation synchronized with implementation.
- Test changes before committing.
- Use small and focused Git commits.

### Git Commit Convention

Examples:

```text
docs: add project architecture
feat: implement responsive navigation
feat: add dark and light theme
style: establish design system
fix: resolve mobile layout issue
refactor: improve component structure
```

---

## 14. Future Scalability

The initial implementation will remain lightweight and framework-free.

The architecture will allow future improvements without requiring a complete rewrite.

Potential future enhancements:

- Advanced project filtering.
- Improved animation system.
- Additional reusable components.
- Expanded SEO implementation.
- Performance optimizations.
- Backend integration if genuinely required.
- Dynamic content management if project requirements expand.

These enhancements will be considered only when necessary.

---

## 15. Architecture Governance

This document will serve as the primary technical reference for the project.

Whenever the project structure, technology stack, data flow, or architectural decisions change, this document must be updated accordingly.

The `README.md` will provide an overview of the project, while this document will explain how the internal system is organized and how its components work together.

---

## 16. Current Project Status

| Milestone                 | Status                          |
| ------------------------- | ------------------------------- |
| GitHub Repository         | Completed                       |
| README.md                 | Initial Documentation Completed |
| ARCHITECTURE.md           | Architecture Planning           |
| Folder Structure          | Planned                         |
| Design System             | Planned                         |
| HTML Implementation       | Pending                         |
| CSS Implementation        | Pending                         |
| JavaScript Implementation | Pending                         |
| Deployment                | Pending                         |

---

**Document Version:** 1.0.0  
**Last Updated:** December 2026  
**Maintained By:** Md. Jubayer Al Jami
