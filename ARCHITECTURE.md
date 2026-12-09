# System Architecture

## Personal Portfolio Website

| Property                       | Value                                        |
| ------------------------------ | -------------------------------------------- |
| Project                        | Personal Portfolio Website                   |
| Owner                          | Md. Jubayer Al Jami                          |
| Architecture                   | Modular, layered frontend                    |
| Current implementation         | HTML5, CSS3, Vanilla JavaScript              |
| Target build tooling           | Vite                                         |
| Target HTML partial processing | Build-time EJS includes (`vite-plugin-html`) |
| Data format                    | JSON                                         |
| Hosting target                 | Cloudflare Pages                             |
| Document status                | Target architecture and migration reference  |

> This document describes both the verified current baseline and the intended target architecture. Target files and tooling must not be treated as implemented until their migration milestone is complete.

---

## 1. Architecture Objectives

The architecture is designed to:

- Separate presentation, application logic, data, and assets.
- Keep HTML sections small and reusable.
- Keep CSS organized by design responsibility and section.
- Keep JavaScript modules focused on a single feature or responsibility.
- Avoid unnecessary frameworks and backend dependencies.
- Preserve semantic HTML and search-engine-readable page content.
- Make errors easier to isolate and debug.
- Support incremental development and small Git commits.
- Keep documentation aligned with the real repository state.

### Architectural Principles

1. Separation of concerns.
2. Single responsibility for each module.
3. Explicit ES module imports and exports.
4. Data separated from rendering logic.
5. Shared design tokens.
6. Mobile-first responsive styling.
7. Accessible interactions and semantic markup.
8. Build-time HTML composition rather than client-only section injection.
9. Small, testable migration steps.
10. Documentation as the project’s source of architectural truth.

---

## 2. Current Repository Baseline

The public `main` branch currently has these root-level files:

```text
personal-portfolio/
├── index.html
├── README.md
├── ARCHITECTURE.md
└── src/
```

The current implementation includes:

- `src/css/reset.css`
- `src/css/main.css`
- `src/js/main.js`
- A Skills data/rendering implementation in the active development work

The current `index.html` contains the header/navigation, Hero, About, Skills, and placeholder markup for Projects, Education, Certificates, and Contact.

The current `main.js` includes theme preference handling, theme application and toggle behavior, responsive navigation interactions, footer year handling, and application initialization.

The current `main.css` combines design tokens, global styles, navigation, section styling, utilities, and responsive rules in one large stylesheet.

### Known Verification Issues

The local working copy has recently been reported to have two regressions:

- Technical Skills content is not appearing.
- Dark/light theme switching is not responding.

These issues are not considered resolved by this architecture document. They must be reproduced, debugged, and tested before the related features can be marked as verified.

---

## 3. Target Technology Stack

| Technology            | Responsibility                                        |
| --------------------- | ----------------------------------------------------- |
| HTML5                 | Semantic document and section markup                  |
| CSS3                  | Design system, layout, components, responsive styling |
| Vanilla JavaScript    | Interactions and application behavior                 |
| JavaScript ES Modules | Module boundaries and dependency imports              |
| JSON                  | Portfolio content                                     |
| Vite                  | Local development server and production build         |
| `vite-plugin-html`    | Build-time EJS includes for HTML partials             |
| Git                   | Version control                                       |
| GitHub                | Source repository                                     |
| Cloudflare Pages      | Static hosting target                                 |

### Constraints

- No React, Vue, or other frontend framework is required.
- No backend or database is required for the current scope.
- Avoid adding dependencies unless they solve a concrete project need.
- Vite is a build tool, not a frontend framework.
- HTML partials should be composed at build time so the delivered page contains the section markup without waiting for client-side fetch requests.

---

## 4. Target Directory Structure

```text
personal-portfolio/
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── README.md
├── ARCHITECTURE.md
├── .gitignore
│
├── docs/
│   ├── DEVELOPMENT-ROADMAP.md
│   ├── DEVELOPMENT.md
│   ├── DEPLOYMENT.md
│   └── CHANGELOG.md
│
└── src/
    ├── html/
    │   ├── layout/
    │   │   ├── header.html
    │   │   └── footer.html
    │   ├── sections/
    │   │   ├── hero.html
    │   │   ├── about.html
    │   │   ├── skills.html
    │   │   ├── projects.html
    │   │   ├── education.html
    │   │   ├── certificates.html
    │   │   └── contact.html
    │   └── components/
    │       └── social-links.html
    │
    ├── css/
    │   ├── main.css
    │   ├── base/
    │   │   ├── reset.css
    │   │   ├── variables.css
    │   │   └── typography.css
    │   ├── layout/
    │   │   ├── container.css
    │   │   ├── header.css
    │   │   └── footer.css
    │   ├── components/
    │   │   ├── buttons.css
    │   │   ├── cards.css
    │   │   └── theme-toggle.css
    │   ├── sections/
    │   │   ├── hero.css
    │   │   ├── about.css
    │   │   ├── skills.css
    │   │   ├── projects.css
    │   │   ├── education.css
    │   │   ├── certificates.css
    │   │   └── contact.css
    │   ├── utilities/
    │   │   └── helpers.css
    │   ├── responsive/
    │   │   └── breakpoints.css
    │   └── animations/
    │       └── motion.css
    │
    ├── js/
    │   ├── main.js
    │   ├── core/
    │   │   └── app.js
    │   ├── modules/
    │   │   ├── theme/
    │   │   │   ├── theme.js
    │   │   │   ├── theme-storage.js
    │   │   │   └── theme-toggle.js
    │   │   ├── navigation/
    │   │   │   ├── navigation.js
    │   │   │   └── mobile-menu.js
    │   │   ├── skills/
    │   │   │   ├── skills.js
    │   │   │   ├── skills-data.js
    │   │   │   ├── skills-renderer.js
    │   │   │   └── skill-card.js
    │   │   ├── projects/
    │   │   │   ├── projects.js
    │   │   │   ├── projects-data.js
    │   │   │   └── projects-renderer.js
    │   │   ├── certificates/
    │   │   ├── contact/
    │   │   └── animations/
    │   └── utils/
    │       ├── fetch-json.js
    │       └── dom.js
    │
    ├── data/
    │   ├── profile.json
    │   ├── skills.json
    │   ├── projects.json
    │   ├── education.json
    │   ├── experience.json
    │   ├── certificates.json
    │   └── social-links.json
    │
    └── assets/
        ├── images/
        │   ├── profile/
        │   ├── projects/
        │   └── backgrounds/
        ├── icons/
        ├── fonts/
        └── documents/
```

The tree is a target blueprint. A folder or file should be added when its corresponding milestone is started, not by creating unused files without a defined responsibility.

---

## 5. Layered System Architecture

### 5.1 Presentation Layer

**HTML partials** define semantic page content:

- `layout/` contains shared page-level regions such as header and footer.
- `sections/` contains one file per portfolio section.
- `components/` contains markup reused by multiple sections.

The root `index.html` remains the page shell. It includes the partials using the configured build-time template mechanism.

**CSS** controls appearance:

- `base/` contains reset, tokens, and typography.
- `layout/` contains shared structural layout rules.
- `components/` contains reusable UI styles.
- `sections/` contains styles specific to individual page sections.
- `utilities/` contains small reusable helper classes.
- `responsive/` contains shared breakpoint adjustments.
- `animations/` contains motion and transition rules.

### 5.2 Application Layer

JavaScript is loaded through `src/js/main.js`.

- `main.js` is the single browser entry point.
- `core/app.js` coordinates application initialization.
- `modules/` contains feature-specific behavior.
- `utils/` contains small shared helpers.

A module should expose a small public API. Other modules should use that API rather than reaching into its internal implementation.

### 5.3 Data Layer

JSON files store portfolio content separately from rendering logic.

Examples:

- `profile.json`: profile and introduction details.
- `skills.json`: skill categories and technologies.
- `projects.json`: project information.
- `education.json`: academic history.
- `experience.json`: professional journey.
- `certificates.json`: certificates and achievements.
- `social-links.json`: external profile links.

### 5.4 Asset Layer

Static assets are grouped by purpose:

- `images/profile/`: profile images.
- `images/projects/`: project screenshots.
- `images/backgrounds/`: decorative/background images.
- `icons/`: interface and technology icons.
- `fonts/`: local font files.
- `documents/`: downloadable documents.

---

## 6. HTML Partial Composition

### Decision

Use Vite with `vite-plugin-html` and EJS include syntax to compose HTML partials at build time.

This avoids relying on a browser-side `fetch()` request to insert the main page sections. The generated HTML contains the section markup when served, which is a better default for a content-focused portfolio and avoids a separate asynchronous section-loading phase.

### Responsibility

- `index.html` owns the document shell, metadata, stylesheet entry, and script entry.
- `src/html/layout/` owns shared layout markup.
- `src/html/sections/` owns the individual page sections.
- `src/html/components/` owns reusable markup fragments.

### Rules

1. A partial contains only the markup for its responsibility.
2. Do not place `<html>`, `<head>`, or `<body>` in section partials.
3. Keep IDs unique across the final page.
4. Preserve semantic heading order and accessible labels.
5. Keep JavaScript behavior out of HTML partials.
6. Do not use runtime section fetching for the primary page content.
7. Validate the generated page after every partial migration.

---

## 7. CSS Module Design

`src/css/main.css` is the CSS entry/manifest. It imports the smaller stylesheets in a predictable order.

Recommended import order:

1. Base reset.
2. Design tokens.
3. Typography.
4. Shared layout.
5. Reusable components.
6. Section-specific styles.
7. Utilities.
8. Animations.
9. Responsive overrides.

### CSS Rules

- Keep the existing brand direction and primary color `#026372`.
- Use CSS custom properties for colors, spacing, typography, radii, and transitions.
- Keep light and dark theme tokens centralized.
- Avoid repeating global styles in section files.
- Prefer mobile-first styles.
- Use section-specific class prefixes consistently.
- Respect `prefers-reduced-motion`.
- Keep each stylesheet focused; do not split a small related rule into a separate file without a clear reason.

---

## 8. JavaScript Module Design

### Entry and Initialization

```text
index.html
    |
    v
src/js/main.js
    |
    v
src/js/core/app.js
    |
    +--> theme module
    |
    +--> navigation module
    |
    +--> skills module
    |
    +--> projects module
    |
    +--> other feature modules
```

### Module Responsibilities

| Module                      | Responsibility                                          |
| --------------------------- | ------------------------------------------------------- |
| `main.js`                   | Browser entry point; imports and starts the application |
| `core/app.js`               | Coordinates feature initialization                      |
| `theme/theme.js`            | Applies and coordinates the selected theme              |
| `theme/theme-storage.js`    | Reads and writes the saved preference                   |
| `theme/theme-toggle.js`     | Connects the theme button to theme changes              |
| `navigation/navigation.js`  | Coordinates navigation behavior                         |
| `navigation/mobile-menu.js` | Mobile menu interaction                                 |
| `skills/skills.js`          | Initializes the Skills feature                          |
| `skills/skills-data.js`     | Retrieves and validates skill data                      |
| `skills/skills-renderer.js` | Renders the Skills section                              |
| `skills/skill-card.js`      | Creates one skill category card                         |
| `utils/fetch-json.js`       | Shared JSON fetching and error handling                 |
| `utils/dom.js`              | Small shared DOM helpers                                |

### JavaScript Rules

1. Use ES module `import` and `export`.
2. Avoid attaching application functions to `window`.
3. Do not make a module responsible for unrelated features.
4. Check required DOM elements before attaching event listeners.
5. Handle fetch failures and invalid JSON structures.
6. Initialize DOM-dependent features only after their elements exist.
7. Avoid circular imports.
8. Keep module exports explicit.
9. Do not create one-file-per-function fragmentation; split by cohesive responsibility.
10. A module must fail gracefully without preventing unrelated features from initializing where practical.

---

## 9. Data Flow

```text
JSON file
   |
   v
Feature data module
   |
   v
Fetch and validate
   |
   v
Feature renderer
   |
   v
Section container in the DOM
   |
   v
Rendered content
```

Data-dependent sections must provide:

- A clear loading state.
- An understandable empty state.
- An error state that does not crash the rest of the page.
- Validation for expected fields and data types.

Use a local development server. Do not test JSON fetch behavior by opening the page directly with the `file://` protocol.

---

## 10. Application Initialization Flow

1. Browser requests the page.
2. Vite serves the source HTML during development or the generated HTML in production.
3. Build-time EJS includes are resolved into the page.
4. CSS entry imports the modular stylesheets.
5. JavaScript entry `main.js` is loaded.
6. `core/app.js` initializes independent application modules.
7. Data-driven modules retrieve their JSON resources.
8. Feature renderers update their own section containers.
9. Interactive controls become available.
10. The page remains usable if a non-critical data-driven module fails.

---

## 11. Theme and Navigation

### Theme

The theme system supports:

- Light mode.
- Dark mode.
- A persistent user preference.
- System preference as the initial fallback.
- An accessible toggle label and pressed state.

Theme values should be implemented through centralized CSS custom properties. JavaScript should update the document theme attribute and the toggle's accessible state.

### Navigation

The navigation system supports:

- Single-page section links.
- Responsive desktop and mobile layouts.
- Accessible menu state.
- Keyboard interaction.
- Escape-key closing.
- Focus visibility.

Theme and navigation are independent modules. A failure in one should not prevent the other from initializing.

---

## 12. Responsive Design

Responsive behavior is a project-wide requirement.

The website must be checked at:

- Small mobile phones.
- Large mobile phones.
- Tablets.
- Laptops.
- Desktop displays.

Use a mobile-first approach, flexible layouts, fluid typography where appropriate, and consistent container widths. Do not treat responsive testing as a final optional task; test each section as it is developed.

---

## 13. Accessibility, SEO, and Performance

### Accessibility

- Use semantic HTML landmarks.
- Maintain logical heading order.
- Provide accessible names for icon-only buttons.
- Support keyboard navigation.
- Keep visible focus states.
- Use meaningful alternative text.
- Respect reduced-motion preferences.
- Maintain sufficient color contrast.

### SEO

- Use a descriptive page title and meta description.
- Preserve semantic content in generated HTML.
- Use Open Graph metadata.
- Use meaningful headings and link text.
- Provide descriptive image alt text.
- Add sitemap and robots configuration when appropriate.

### Performance

- Optimize images and use modern formats where appropriate.
- Lazy-load non-critical images.
- Avoid unnecessary JavaScript.
- Keep CSS and JS imports explicit.
- Use the production build to verify output size and loading behavior.

---

## 14. Build and Deployment Architecture

### Target Flow

```text
Source files
    |
    v
Vite development/build process
    |
    +--> EJS HTML partial composition
    |
    +--> CSS processing
    |
    +--> JavaScript module bundling
    |
    v
Production output (dist/)
    |
    v
GitHub repository
    |
    v
Cloudflare Pages
    |
    v
Published portfolio
```

The current repository has not yet completed the Vite migration. Build commands, output directory, and Cloudflare Pages settings must be confirmed after the build configuration is implemented and tested.

---

## 15. Git and Development Workflow

Use small, focused commits.

Examples:

```text
chore: configure Vite development environment
refactor: add build-time HTML partials
refactor: split global CSS into modules
refactor: separate theme logic from application entry
fix: restore skills data rendering
feat: implement projects section
docs: update system architecture
```

Before a commit:

1. Run the project locally.
2. Check the browser Console.
3. Check Network requests.
4. Test the changed feature.
5. Check relevant responsive breakpoints.
6. Update documentation if architecture or status changed.

---

## 16. Migration Strategy

The refactor must be incremental. Do not move all files and rewrite all features in one operation.

| Phase | Work                                                       | Exit condition                              |
| ----- | ---------------------------------------------------------- | ------------------------------------------- |
| 01    | Audit current repository and protect a known-good baseline | Existing files and behavior are understood  |
| 02    | Add Vite and HTML partial build support                    | Development server and build both work      |
| 03    | Split header, footer, and page sections                    | Generated HTML matches the current page     |
| 04    | Split CSS into focused files                               | Visual appearance remains consistent        |
| 05    | Split JavaScript into feature modules                      | Existing interactions still work            |
| 06    | Restore Skills and theme behavior                          | Skills render and theme toggle passes tests |
| 07    | Complete remaining sections                                | Each section is implemented and verified    |
| 08    | Responsive and accessibility QA                            | Required viewport and keyboard checks pass  |
| 09    | SEO and performance checks                                 | Production output is reviewed               |
| 10    | Deployment and documentation                               | Published site and docs match source        |

A phase is complete only after its exit condition has been tested.

---

## 17. Architecture Governance

This document is the primary technical reference for the repository.

Whenever any of the following changes, update this document:

- Folder or file structure.
- Build tooling or dependencies.
- HTML partial strategy.
- JavaScript module boundaries.
- CSS organization.
- Data format or data flow.
- Deployment configuration.

`README.md` explains what the project is and how to work with it. `ARCHITECTURE.md` explains how the system is organized and how its parts interact. `docs/DEVELOPMENT-ROADMAP.md` records milestone progress.

---

## 18. Current Status

| Area                                | Status                    |
| ----------------------------------- | ------------------------- |
| Existing repository                 | Present                   |
| Existing HTML/CSS/JS implementation | Present                   |
| Current theme behavior              | Verification required     |
| Current Skills rendering            | Issue under investigation |
| Vite configuration                  | Not yet implemented       |
| Build-time HTML partials            | Planned                   |
| Modular CSS target                  | Planned                   |
| Modular JavaScript target           | Planned                   |
| Remaining portfolio sections        | Planned/incomplete        |
| Responsive QA                       | Pending                   |
| Deployment verification             | Pending                   |

**Document role:** Living architecture specification  
**Maintained by:** Md. Jubayer Al Jami
