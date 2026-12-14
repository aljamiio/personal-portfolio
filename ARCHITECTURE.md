# System Architecture

## Personal Portfolio Website

This document defines the technical architecture, folder responsibilities, module boundaries, development conventions, and integration strategy for the Personal Portfolio Website.

The purpose of this architecture is to keep the project modular, understandable, scalable, and easy to maintain.

---

## 1. Architecture Overview

The project uses a modular frontend architecture based on:

- HTML5 partials for page structure
- CSS3 modules for presentation
- Vanilla JavaScript ES Modules for functionality
- JSON files for structured content
- Vite for development and production builds
- vite-plugin-html for HTML partial processing

### Core Architecture Principles

1. Separation of concerns.
2. Single responsibility for each module.
3. Reusable components.
4. Minimal dependencies.
5. Predictable file organization.
6. Responsive-first development.
7. Maintainable and readable code.
8. Incremental implementation and testing.

---

## 2. Application Entry Points

### 2.1 index.html

`index.html` is the main HTML entry point.

It must contain only:

- HTML document declaration
- Essential metadata
- Page title
- Main page structure
- HTML partial inclusion points
- Main JavaScript entry reference

It must NOT contain:

- Complete section markup
- Large inline CSS blocks
- Large inline JavaScript blocks
- Repeated component markup

All major page sections must be stored in separate HTML partial files.

### 2.2 src/js/main.js

The JavaScript entry point.

Responsibilities:

- Import the application bootstrap module.
- Start application initialization.
- Keep the entry file minimal.

### 2.3 src/css/main.css

The CSS entry point.

Responsibilities:

- Import the project's CSS modules.
- Maintain a predictable stylesheet loading order.
- Avoid containing all section styles directly.

---

## 3. HTML Architecture

Location: `src/html/`

HTML is divided into layout files, page sections, and reusable components.

### 3.1 layout/

Contains shared page-level structures.

| File        | Responsibility                    |
| ----------- | --------------------------------- |
| header.html | Site header and navigation markup |
| footer.html | Footer structure                  |

### 3.2 sections/

Each major website section has its own HTML file.

| File              | Responsibility                   |
| ----------------- | -------------------------------- |
| hero.html         | Introduction and primary actions |
| about.html        | Personal introduction            |
| skills.html       | Technical skills container       |
| projects.html     | Project listing container        |
| education.html    | Academic information             |
| certificates.html | Certificate listing              |
| contact.html      | Contact section                  |

### 3.3 components/

Contains reusable HTML fragments.

| File              | Responsibility               |
| ----------------- | ---------------------------- |
| social-links.html | Reusable social links markup |

### HTML Rules

- Use semantic HTML5 elements.
- Use meaningful class names.
- Keep each partial focused on one responsibility.
- Avoid duplicated markup.
- Use accessible labels and attributes.
- Maintain a consistent heading hierarchy.
- Use unique IDs for elements that require them.
- Keep content structure independent from styling.

### HTML Partial Integration

`vite-plugin-html` will process the HTML partials during development and production builds.

The include syntax and plugin configuration must be verified with the installed plugin version before implementation.

The HTML entry file must remain small and readable.

---

## 4. CSS Architecture

Location: `src/css/`

CSS is organized by responsibility.

### 4.1 base/

Contains global styling foundations.

| File           | Responsibility                  |
| -------------- | ------------------------------- |
| reset.css      | Browser style normalization     |
| variables.css  | Design tokens and CSS variables |
| typography.css | Font styles and text hierarchy  |

### 4.2 layout/

Contains shared page layout styles.

| File          | Responsibility               |
| ------------- | ---------------------------- |
| container.css | Reusable content containers  |
| header.css    | Header and navigation layout |
| footer.css    | Footer layout                |

### 4.3 components/

Contains reusable interface component styles.

| File             | Responsibility          |
| ---------------- | ----------------------- |
| buttons.css      | Button variants         |
| cards.css        | Shared card styles      |
| theme-toggle.css | Theme toggle appearance |

### 4.4 sections/

Each page section has its own stylesheet.

| File             | Responsibility               |
| ---------------- | ---------------------------- |
| hero.css         | Hero section styling         |
| about.css        | About section styling        |
| skills.css       | Skills section styling       |
| projects.css     | Projects section styling     |
| education.css    | Education section styling    |
| certificates.css | Certificates section styling |
| contact.css      | Contact section styling      |

### 4.5 utilities/

Contains small reusable helper classes.

File:

- `helpers.css`

Examples include visually hidden utilities and reusable spacing helpers.

### 4.6 responsive/

File:

- `breakpoints.css`

Contains responsive adjustments for different viewport sizes.

Responsive behavior must be tested on:

- Small mobile
- Mobile
- Tablet
- Laptop
- Desktop

### 4.7 animations/

File:

- `motion.css`

Contains reusable animation and transition rules.

Respect the user's reduced-motion preference with `prefers-reduced-motion`.

### CSS Import Strategy

`main.css` will import CSS files in a consistent order:

1. Base styles
2. Layout styles
3. Component styles
4. Section styles
5. Utility styles
6. Responsive styles
7. Animation styles

### CSS Rules

- Avoid unnecessarily large stylesheets.
- Avoid duplicate selectors.
- Prefer reusable CSS variables.
- Use consistent naming conventions.
- Avoid excessive specificity.
- Keep section-specific styles in their corresponding files.
- Do not use inline styles for ordinary styling.
- Ensure dark and light themes remain consistent.

---

## 5. JavaScript Architecture

Location: `src/js/`

JavaScript uses native ES Modules.

### 5.1 main.js

The application entry point.

Responsibilities:

- Import the core application.
- Start initialization.

### 5.2 core/

File:

- `app.js`

Responsibilities:

- Coordinate application initialization.
- Initialize application modules in a predictable order.
- Keep individual feature logic outside the core module.

### 5.3 modules/

Contains independent application features.

#### theme/

| File             | Responsibility           |
| ---------------- | ------------------------ |
| theme.js         | Theme management         |
| theme-storage.js | Persist theme preference |
| theme-toggle.js  | Theme toggle interaction |

#### navigation/

| File           | Responsibility          |
| -------------- | ----------------------- |
| navigation.js  | Navigation behavior     |
| mobile-menu.js | Mobile menu interaction |

#### skills/

| File               | Responsibility                  |
| ------------------ | ------------------------------- |
| skills.js          | Skills feature initialization   |
| skills-data.js     | Skills data access              |
| skills-renderer.js | Render skills into the page     |
| skill-card.js      | Create an individual skill card |

#### projects/

| File                 | Responsibility                  |
| -------------------- | ------------------------------- |
| projects.js          | Projects feature initialization |
| projects-data.js     | Project data access             |
| projects-renderer.js | Render project cards            |

#### certificates/

Reserved for certificate-related functionality.

Modules will be introduced when the corresponding development milestone begins.

#### contact/

Reserved for contact-related functionality.

#### animations/

Reserved for reusable animation behavior.

### 5.4 utils/

Contains reusable JavaScript helpers.

| File          | Responsibility                     |
| ------------- | ---------------------------------- |
| fetch-json.js | Shared JSON fetching functionality |
| dom.js        | Reusable DOM helper functions      |

### JavaScript Rules

- Use ES Module imports and exports.
- Keep functions focused.
- Avoid global variables.
- Avoid unnecessary dependencies.
- Separate data access from DOM rendering.
- Handle errors explicitly.
- Validate fetched data where appropriate.
- Avoid duplicating logic between features.
- Do not initialize modules before required HTML elements are available.

---

## 6. Data Architecture

Location: `src/data/`

Website content is stored separately from HTML and JavaScript.

| File              | Responsibility          |
| ----------------- | ----------------------- |
| profile.json      | Personal information    |
| skills.json       | Technical skills        |
| projects.json     | Project information     |
| education.json    | Academic background     |
| experience.json   | Professional experience |
| certificates.json | Certificates            |
| social-links.json | Social profiles         |

### Data Rules

- Store structured content in JSON.
- Keep JSON valid and consistently formatted.
- Avoid hardcoding repeated content in HTML.
- Use JavaScript modules to retrieve and render data.
- Keep data structure predictable.
- Handle loading and error states.

---

## 7. Assets Architecture

Location: `src/assets/`

| Directory           | Responsibility           |
| ------------------- | ------------------------ |
| images/profile/     | Profile images           |
| images/projects/    | Project screenshots      |
| images/backgrounds/ | Background images        |
| icons/              | Website icons            |
| fonts/              | Local font files         |
| documents/          | CV and related documents |

Assets must be organized by purpose.

Use descriptive filenames and optimized image formats.

---

## 8. Application Initialization Flow

The intended initialization flow is:

```text
index.html
    |
    v
HTML partial processing
    |
    v
Rendered page structure
    |
    v
src/js/main.js
    |
    v
core/app.js
    |
    +-------------------+
    |                   |
    v                   v
Theme Module      Navigation Module
    |                   |
    v                   v
Theme Setup        Menu Setup
    |
    v
Feature Modules
    |
    +-------------------+
    |         |         |
    v         v         v
  Skills   Projects  Certificates
    |         |         |
    v         v         v
  JSON      JSON      JSON
    |         |         |
    v         v         v
 Render     Render    Render
```

Each module should initialize independently and handle missing optional elements safely.

---

## 9. Vite and Build Configuration

The project uses Vite as its development server and build tool.

The `vite.config.js` file is responsible for:

- Vite configuration
- HTML partial plugin integration
- Build configuration
- Any required path or asset settings

The `package.json` file is responsible for:

- Project metadata
- Development scripts
- Build scripts
- Preview scripts
- Dependency management

The plugin configuration must be tested with the actual installed versions.

Do not assume that a configuration works without running the development server and production build.

---

## 10. Naming Conventions

### Files and Directories

Use lowercase names with hyphens where appropriate.

Examples:

```text
theme-toggle.css
mobile-menu.js
social-links.html
```

### JavaScript

- Variables: `camelCase`
- Functions: `camelCase`
- Classes: `PascalCase`
- Constants: `UPPER_SNAKE_CASE` when appropriate

### CSS

Use clear, descriptive class names and a consistent naming approach.

Example:

```css
.hero {
}
.hero__content {
}
.hero__title {
}
.hero__description {
}
.hero__actions {
}
```

### HTML

Use semantic elements and descriptive IDs and classes.

---

## 11. Development and Testing Strategy

Development follows small, testable milestones.

For every milestone:

1. Identify the feature and its responsibilities.
2. Create only the necessary files.
3. Implement the feature.
4. Test the development server.
5. Test the feature in the browser.
6. Check responsive behavior where relevant.
7. Fix errors before continuing.
8. Commit the completed work.
9. Update documentation.

### Testing Requirements

- Development server starts successfully.
- HTML partials render correctly.
- CSS modules load correctly.
- JavaScript modules initialize correctly.
- JSON data loads successfully.
- Theme switching works.
- Navigation works on desktop and mobile.
- No unexpected browser console errors.
- Production build completes successfully.

---

## 12. Git Workflow

Use small and meaningful commits.

Examples:

```text
chore: initialize repository
build: configure vite
build: integrate html partials
style: create css foundation
feat: implement navigation
feat: implement hero section
fix: correct theme persistence
docs: update architecture
```

Avoid combining unrelated features into one commit.

---

## 13. Architecture Maintenance Rules

The architecture must remain understandable as the project grows.

- Do not place all HTML in `index.html`.
- Do not place all CSS in `main.css`.
- Do not place all JavaScript in `main.js`.
- Do not create empty modules without a planned responsibility.
- Do not duplicate components unnecessarily.
- Do not introduce dependencies without a clear reason.
- Keep README and architecture documentation synchronized.
- Update documentation whenever the actual architecture changes.
- Preserve existing working features during refactoring.
- Prefer simple solutions over unnecessary abstraction.

---

## 14. Deployment Architecture

The planned production hosting platform is Cloudflare Pages.

The deployment workflow will be:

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
Production Build
       |
       v
Cloudflare Pages
       |
       v
Public Portfolio Website
```

Deployment settings will be documented in `docs/DEPLOYMENT.md` after the production build has been verified.

---

## 15. Current Architecture Status

**Status: Planned — Implementation Not Started**

The architecture is the approved foundation for the new repository.

Individual files, modules, configurations, and features will be implemented and tested progressively.

A planned component must not be marked as implemented until it has been created and verified.

---

**Maintainer:** Md. Jubayer Al Jami

**Project:** Personal Portfolio Website
