# System Architecture

## Personal Portfolio Website

This document describes the actual project structure, technical architecture, file responsibilities, development conventions, and future development workflow of the Personal Portfolio Website.

Its purpose is to keep the project organized, maintainable, and easy to understand when development continues across different sessions.

---

# 1. Technology and Architecture Overview

The project uses a modular frontend architecture built with:

- HTML5
- CSS3
- Vanilla JavaScript
- JavaScript ES Modules
- Vite
- @easy-vite/plugin-html

### Architecture Principles

1. Separation of concerns.
2. Single responsibility for individual files and modules.
3. Reusable HTML components.
4. Modular CSS organization.
5. Native JavaScript ES modules.
6. Responsive-first development.
7. Maintainable and readable code.
8. Incremental implementation.
9. Preserve existing functionality when making changes.
10. Keep documentation synchronized with the actual project.

---

# 2. Root Project Structure

The root directory contains the application entry point, configuration files, dependencies, and project documentation.

```text
personal-portfolio/
│
├── public/
│   └── images/
│       └── profile.png
│
├── src/
│   ├── css/
│   ├── html/
│   └── js/
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.mjs
├── .gitignore
├── README.md
└── ARCHITECTURE.md
```

### Root File Responsibilities

| File              | Responsibility                                       |
| ----------------- | ---------------------------------------------------- |
| index.html        | Main HTML entry point                                |
| package.json      | Project metadata, dependencies, and scripts          |
| package-lock.json | Dependency version lock                              |
| vite.config.mjs   | Vite and HTML plugin configuration                   |
| .gitignore        | Files and directories excluded from Git              |
| README.md         | Project overview and setup instructions              |
| ARCHITECTURE.md   | Technical architecture and development documentation |

The `public/` directory contains static assets served directly by Vite.

The `dist/` directory is generated during production builds and should not be maintained manually.

---

# 3. HTML Architecture

Location: `src/html/`

HTML is separated into three main categories:

1. Components
2. Layout
3. Website Sections

This keeps the main `index.html` file clean and prevents the entire website structure from becoming monolithic.

## 3.1 HTML Components

Location: `src/html/components/`

| File                   | Responsibility               |
| ---------------------- | ---------------------------- |
| developer-console.html | Developer console interface  |
| social-links.html      | Reusable social links markup |

Components contain reusable interface elements that can be included where required.

## 3.2 HTML Layout

Location: `src/html/layout/`

| File        | Responsibility                          |
| ----------- | --------------------------------------- |
| header.html | Website branding and primary navigation |
| footer.html | Footer content and secondary navigation |

The layout files contain shared website structures used independently of individual content sections.

## 3.3 Website Sections

Location: `src/html/sections/`

| File              | Responsibility                             |
| ----------------- | ------------------------------------------ |
| hero.html         | Main introduction and profile presentation |
| about.html        | Personal introduction                      |
| skills.html       | Technical skills                           |
| projects.html     | Project showcase                           |
| education.html    | Academic background                        |
| certificates.html | Certificates and achievements              |
| contact.html      | Contact information                        |

Each section has its own HTML partial.

## HTML Development Rules

1. Use semantic HTML5 elements.
2. Keep each section in its own partial.
3. Avoid unnecessary duplicated markup.
4. Use meaningful class names.
5. Include appropriate accessibility attributes.
6. Maintain a consistent heading hierarchy.
7. Keep styling outside HTML files.
8. Keep `index.html` focused on page composition and application entry points.
9. Use the existing partial integration approach.
10. Do not create empty component files without a defined purpose.

---

# 4. CSS Architecture

Location: `src/css/`

CSS is organized by responsibility to make styling easier to maintain and extend.

## 4.1 Actual CSS Structure

```text
css/
│
├── main.css
│
├── base/
│   ├── reset.css
│   ├── typography.css
│   └── variables.css
│
├── components/
│   ├── developer-console.css
│   ├── hero-typing.css
│   ├── scroll-reveal.css
│   └── theme-toggle.css
│
├── layout/
│   ├── container.css
│   ├── footer.css
│   └── header.css
│
└── sections/
    ├── about.css
    ├── certificates.css
    ├── contact.css
    ├── education.css
    ├── hero.css
    ├── projects.css
    └── skills.css
```

## 4.2 Main Stylesheet

File: `src/css/main.css`

`main.css` is the central CSS entry point.

Its responsibilities are:

- Import the global CSS foundation.
- Import reusable component styles.
- Import layout styles.
- Import individual section styles.
- Maintain a consistent stylesheet integration point.

New CSS files should be connected through `main.css` when they are intended to be part of the main website.

## 4.3 Base Styles

Location: `src/css/base/`

| File           | Responsibility                           |
| -------------- | ---------------------------------------- |
| reset.css      | Browser style normalization and reset    |
| typography.css | Global typography                        |
| variables.css  | Shared design tokens and theme variables |

Base styles provide the global foundation used throughout the website.

## 4.4 Component Styles

Location: `src/css/components/`

| File                  | Responsibility                  |
| --------------------- | ------------------------------- |
| developer-console.css | Developer console styling       |
| hero-typing.css       | Hero typing interaction styling |
| scroll-reveal.css     | Scroll reveal styling           |
| theme-toggle.css      | Theme toggle styling            |

Component styles are kept separate from the main page layout and individual website sections.

## 4.5 Layout Styles

Location: `src/css/layout/`

| File          | Responsibility               |
| ------------- | ---------------------------- |
| container.css | Shared content container     |
| header.css    | Header and navigation layout |
| footer.css    | Footer layout and styling    |

## 4.6 Section Styles

Location: `src/css/sections/`

| File             | Responsibility               |
| ---------------- | ---------------------------- |
| about.css        | About section styling        |
| certificates.css | Certificates section styling |
| contact.css      | Contact section styling      |
| education.css    | Education section styling    |
| hero.css         | Hero section styling         |
| projects.css     | Projects section styling     |
| skills.css       | Skills section styling       |

Each section stylesheet is responsible for its corresponding HTML section.

## CSS Development Rules

1. Use shared CSS variables for colors and design tokens.
2. Keep section styles in their respective files.
3. Avoid unnecessary selector specificity.
4. Avoid duplicate CSS declarations.
5. Maintain light and dark theme compatibility.
6. Use responsive layouts where necessary.
7. Respect `prefers-reduced-motion`.
8. Keep component styles independent where practical.
9. Import new styles through `main.css`.
10. Do not create additional CSS directories without an actual requirement.

---

# 5. JavaScript Architecture

Location: `src/js/`

The project uses native JavaScript ES modules to separate application initialization from individual functionality.

## 5.1 Actual JavaScript Structure

```text
js/
│
├── main.js
│
└── modules/
    ├── developer-console.js
    ├── hero-typing.js
    ├── navigation.js
    ├── scroll-reveal.js
    └── theme.js
```

## 5.2 Main JavaScript Entry Point

File: `src/js/main.js`

`main.js` is the main JavaScript entry point.

Its responsibilities include:

- Importing application modules.
- Initializing website functionality.
- Keeping module initialization organized.
- Providing a central place for application startup.

Individual feature implementations should remain inside their respective modules.

## 5.3 JavaScript Modules

Location: `src/js/modules/`

| File                 | Responsibility                     |
| -------------------- | ---------------------------------- |
| developer-console.js | Developer console functionality    |
| hero-typing.js       | Hero typing interaction            |
| navigation.js        | Primary navigation and mobile menu |
| scroll-reveal.js     | Scroll-based reveal functionality  |
| theme.js             | Light and dark theme management    |

### Theme Module

The theme module manages the website's appearance.

Its responsibilities include:

- Light and dark theme functionality.
- System theme detection.
- Theme preference handling.
- Theme preference persistence through Local Storage.

The existing Local Storage key is `portfolio-theme`.

### Navigation Module

The navigation module manages the website's navigation behavior.

Its responsibilities include:

- Primary navigation interactions.
- Mobile navigation functionality.
- Navigation state handling.
- Section-based navigation behavior.

### Hero Typing Module

The hero typing module handles the typing-related interaction in the Hero section.

### Scroll Reveal Module

The scroll reveal module handles the website's scroll-based reveal behavior.

### Developer Console Module

The developer console module handles the functionality associated with the developer console component.

## JavaScript Development Rules

1. Use native ES module imports and exports.
2. Keep each module focused on one responsibility.
3. Avoid placing all functionality inside `main.js`.
4. Initialize modules through the main application entry point.
5. Avoid unnecessary global variables.
6. Preserve existing functionality when updating modules.
7. Handle browser API usage appropriately.
8. Keep interactive behavior separate from HTML structure.

---

# 6. Application Integration

The project uses `index.html` as the main page composition file.

HTML partials are integrated through `@easy-vite/plugin-html`.

The application follows this general structure:

```text
index.html
    │
    ├── Header
    │
    ├── Main Content
    │   ├── Hero
    │   ├── About
    │   ├── Skills
    │   ├── Projects
    │   ├── Education
    │   ├── Certificates
    │   └── Contact
    │
    └── Footer
```

The main stylesheet is loaded from:

```text
/src/css/main.css
```

The JavaScript entry point is loaded from:

```text
/src/js/main.js
```

---

# 7. Vite Configuration

File: `vite.config.mjs`

The project uses:

- Vite `8.4.2`
- `@easy-vite/plugin-html` `5.1.3`

The HTML plugin provides partial integration through the EJS include mechanism.

### Development Server

| Setting     | Value |
| ----------- | ----- |
| Host        | true  |
| Port        | 5173  |
| Strict Port | true  |

### Production Build

| Setting                             | Value           |
| ----------------------------------- | --------------- |
| Build command                       | `npm run build` |
| Output directory                    | `dist`          |
| Empty output directory before build | true            |

### Available npm Scripts

```bash
npm run dev
npm run build
npm run preview
```

---

# 8. Current Development Status

The project has progressed beyond its initial foundation and now includes the main portfolio sections, shared layout files, component styles, and JavaScript feature modules.

### Project Foundation

- [x] Repository setup
- [x] Vite configuration
- [x] HTML partial integration
- [x] Modular folder structure
- [x] Main HTML entry point
- [x] Main CSS entry point
- [x] Main JavaScript entry point

### HTML Implementation

- [x] Header
- [x] Footer
- [x] Hero section
- [x] About section
- [x] Skills section
- [x] Projects section
- [x] Education section
- [x] Certificates section
- [x] Contact section
- [x] Social links component
- [x] Developer console component

### CSS Implementation

- [x] CSS reset
- [x] Global variables
- [x] Typography foundation
- [x] Container styling
- [x] Header styling
- [x] Footer styling
- [x] Theme toggle styling
- [x] Developer console styling
- [x] Hero typing styling
- [x] Scroll reveal styling
- [x] Hero section styling
- [x] About section styling
- [x] Skills section styling
- [x] Projects section styling
- [x] Education section styling
- [x] Certificates section styling
- [x] Contact section styling

### JavaScript Implementation

- [x] Main JavaScript entry point
- [x] Theme module
- [x] Navigation module
- [x] Developer console module
- [x] Hero typing module
- [x] Scroll reveal module

### Build and Integration

- [x] Main stylesheet organization
- [x] Main JavaScript module organization
- [x] HTML partial integration
- [x] Production build verification

Implementation status does not automatically mean that every browser, accessibility, and responsive test has been completed. Those checks should be performed during final quality assurance.

---

# 9. Development Workflow

Development should continue in small, independently verifiable milestones.

For each new feature or modification:

1. Inspect the existing architecture.
2. Identify the relevant HTML, CSS, and JavaScript files.
3. Modify only the files required for the task.
4. Integrate new files into the appropriate entry point.
5. Verify the result in the browser.
6. Run the production build.
7. Review the Git changes.
8. Commit and push the completed milestone.
9. Update documentation if the project structure or functionality changes.

### Git Workflow

```bash
git status
git add .
git commit -m "type(scope): describe the change"
git push origin main
```

Use focused commits that describe the actual changes.

---

# 10. Future Development Guidelines

Future development should follow the existing architecture rather than introducing unnecessary structural changes.

Potential future work includes:

- Content refinement.
- Project information and live project links.
- Certificate information and verification links.
- Responsive and cross-browser quality assurance.
- Accessibility verification.
- Performance optimization.
- Deployment preparation.
- Cloudflare Pages deployment.

These are future development considerations, not additional files or directories currently present in the source tree.

Before adding a new file or module:

1. Confirm that the feature requires a separate file.
2. Choose the appropriate existing directory.
3. Keep the file's responsibility clearly defined.
4. Integrate it into the relevant entry point.
5. Update this document when the actual architecture changes.

---

# 11. Documentation Maintenance

Both `README.md` and `ARCHITECTURE.md` should remain synchronized with the actual project.

- `README.md` explains the project, features, technology stack, and setup process.
- `ARCHITECTURE.md` explains the internal structure, file responsibilities, implementation rules, and development workflow.

Whenever a new section, component, stylesheet, or JavaScript module is added, update the architecture documentation accordingly.

Do not document planned files as implemented files.

---

**Project:** Personal Portfolio Website  
**Owner:** Md. Jubayer Al Jami  
**Repository:** https://github.com/aljamiio/personal-portfolio  
**Deployment Target:** Cloudflare Pages
