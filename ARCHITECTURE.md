# System Architecture

## Personal Portfolio Website

This document defines the technical architecture, folder responsibilities, implementation rules, current development progress, and future development handoff for the Personal Portfolio Website.

The primary purpose of this document is to keep the project understandable, modular, maintainable, and easy to continue across development sessions.

---

# 1. Project Architecture

The project uses a modular frontend architecture based on:

- HTML5 partials
- CSS3 modular stylesheets
- Vanilla JavaScript ES modules
- JSON structured data
- Vite development and build system
- vite-plugin-html for HTML partial integration

## Architecture Principles

1. Separation of concerns.
2. Single responsibility for each module.
3. Reusable components.
4. Minimal dependencies.
5. Predictable file organization.
6. Responsive-first development.
7. Maintainable and readable code.
8. Incremental development.
9. Preserve existing functionality.
10. Documentation-driven handoff.

---

# 2. Root Project Structure

The root directory contains the project entry point, configuration, and documentation.

```text
personal-portfolio/
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.mjs
├── .gitignore
│
├── README.md
├── ARCHITECTURE.md
│
└── src/
    ├── html/
    ├── css/
    ├── js/
    ├── data/
    └── assets/
```

Important: This is the architectural overview. The actual directory structure must always be verified before creating or modifying files.

---

# 3. HTML Architecture

Location: `src/html/`

HTML is divided into three responsibilities:

- Layout
- Website sections
- Reusable components

## 3.1 Layout

Location: `src/html/layout/`

| File        | Responsibility                |
| ----------- | ----------------------------- |
| header.html | Website header and navigation |
| footer.html | Website footer                |

### Current Status

- [x] header.html
- [ ] footer.html

The header partial has been implemented and used in the navigation development milestone.

## 3.2 Website Sections

Location: `src/html/sections/`

| File              | Responsibility        | Status      |
| ----------------- | --------------------- | ----------- |
| hero.html         | Main introduction     | Not started |
| about.html        | Personal introduction | Not started |
| skills.html       | Technical skills      | Not started |
| projects.html     | Project listing       | Not started |
| education.html    | Academic background   | Not started |
| certificates.html | Certificates          | Not started |
| contact.html      | Contact information   | Not started |

The Hero Section is intentionally postponed.

Do not begin section development without the owner's instruction.

## 3.3 Components

Location: `src/html/components/`

Planned reusable components:

- social-links.html
- Other reusable fragments when required

Do not create empty component files without a defined responsibility.

## HTML Rules

1. Use semantic HTML5.
2. Keep each partial focused.
3. Avoid duplicated markup.
4. Use accessible attributes.
5. Maintain a consistent heading hierarchy.
6. Keep content independent from styling.
7. Do not put all section markup inside index.html.

---

# 4. CSS Architecture

Location: `src/css/`

CSS must remain modular and organized by responsibility.

## Planned CSS Structure

```text
css/
│
├── main.css
│
├── base/
│   ├── reset.css
│   ├── variables.css
│   └── typography.css
│
├── layout/
│   ├── container.css
│   ├── header.css
│   └── footer.css
│
├── components/
│   ├── buttons.css
│   ├── cards.css
│   └── theme-toggle.css
│
├── sections/
│   ├── hero.css
│   ├── about.css
│   ├── skills.css
│   ├── projects.css
│   ├── education.css
│   ├── certificates.css
│   └── contact.css
│
├── utilities/
│   └── helpers.css
│
├── responsive/
│   └── breakpoints.css
│
└── animations/
    └── motion.css
```

The tree represents the intended organization, not a confirmation that every file already exists.

## CSS Responsibilities

| Directory   | Responsibility                      |
| ----------- | ----------------------------------- |
| base/       | Global reset, variables, typography |
| layout/     | Header, footer, containers          |
| components/ | Reusable interface components       |
| sections/   | Individual website section styles   |
| utilities/  | Reusable helper classes             |
| responsive/ | Responsive breakpoints              |
| animations/ | Reusable animations                 |

## CSS Development Progress

- [x] Main CSS foundation
- [x] CSS variables foundation
- [x] Reset foundation
- [x] Responsive container foundation
- [x] Header styling
- [x] Theme toggle styling
- [ ] Typography refinement
- [ ] Footer styling
- [ ] Button components
- [ ] Card components
- [ ] Hero section styling
- [ ] Other section styles
- [ ] Final responsive refinement
- [ ] Animation system

Only mark a CSS file as completed after verifying its implementation.

## CSS Rules

1. Use reusable CSS variables.
2. Avoid duplicate selectors.
3. Avoid unnecessary specificity.
4. Keep section styles separate.
5. Maintain dark and light theme compatibility.
6. Respect prefers-reduced-motion.
7. Test all responsive layouts.

---

# 5. JavaScript Architecture

Location: `src/js/`

JavaScript uses native ES modules.

## Main Responsibilities

- Application initialization
- Theme management
- Navigation
- Mobile menu
- Future section functionality
- Data loading and rendering

## Current JavaScript Progress

### Application Foundation

- [x] main.js
- [x] Application initialization
- [x] Theme initialization

### Theme Functionality

- [x] Theme functionality
- [x] System theme detection
- [ ] Final theme persistence verification
- [ ] Full theme accessibility verification

### Navigation Functionality

- [x] Navigation implementation
- [x] Mobile menu functionality
- [ ] Full browser and responsive QA

### Future Feature Modules

| Module       | Responsibility              | Status      |
| ------------ | --------------------------- | ----------- |
| Hero         | Hero interactions           | Not started |
| About        | About section functionality | Not started |
| Skills       | Skills data and rendering   | Not started |
| Projects     | Project data and rendering  | Not started |
| Certificates | Certificate functionality   | Not started |
| Contact      | Contact functionality       | Not started |
| Animations   | Interactive animations      | Not started |

Do not create future modules until their development milestone begins.

## JavaScript Rules

1. Use ES module imports and exports.
2. Keep functions focused.
3. Avoid global variables.
4. Avoid unnecessary dependencies.
5. Separate data access from DOM rendering.
6. Handle errors explicitly.
7. Avoid duplicate functionality.
8. Initialize modules only when required elements are available.

---

# 6. Data Architecture

Location: `src/data/`

Planned structured data:

| File              | Responsibility       |
| ----------------- | -------------------- |
| profile.json      | Personal information |
| skills.json       | Technical skills     |
| projects.json     | Project information  |
| education.json    | Academic background  |
| experience.json   | Experience           |
| certificates.json | Certificates         |
| social-links.json | Social profiles      |

Data architecture will be implemented progressively.

Rules:

- Keep JSON valid.
- Separate content from presentation.
- Avoid unnecessary hardcoded repeated content.
- Handle loading and error states.
- Verify actual data filenames before using them.

---

# 7. Assets Architecture

Location: `src/assets/`

Planned organization:

```text
assets/
├── images/
│   ├── profile/
│   ├── projects/
│   └── backgrounds/
│
├── icons/
├── fonts/
└── documents/
```

Assets must be organized by purpose and use descriptive filenames.

---

# 8. Vite Configuration

The project uses Vite.

Configuration file:

`vite.config.mjs`

Package configuration:

`package.json`

Responsibilities:

- Development server
- HTML partial processing
- JavaScript module processing
- CSS processing
- Production builds

## Required Commands

```bash
npm run dev
npm run build
npm run preview
```

Always verify the installed plugin version and actual configuration before making changes.

A successful production build must be verified after meaningful implementation changes.

---

# 9. Current Development Progress

This section is the primary development handoff reference.

## Completed Milestones

| Milestone | Description                                     | Status      |
| --------- | ----------------------------------------------- | ----------- |
| 01        | Repository and project foundation               | Completed   |
| 02        | Vite configuration and HTML partial integration | Completed   |
| 03        | Modular CSS foundation                          | Completed   |
| 04        | JavaScript application foundation               | Completed   |
| 05        | Responsive header styling                       | Completed   |
| 06        | Theme toggle and system theme detection         | Implemented |
| 07        | Header and navigation functionality             | Implemented |

## Latest Git Information

Last verified Git status:

```text
On branch main
Your branch is up to date with 'origin/main'.

nothing to commit, working tree clean
```

Latest known commits:

```text
487adf1 feat(navigation): add mobile menu functionality
40bc176 feat(theme): improve system theme detection
605d12b feat(js): initialize portfolio application
6bb9e63 feat(css): implement responsive header styling
db72816 feat(css): implement theme toggle styles
```

Last completed feature:

**Mobile menu functionality**

The latest commit is synchronized with `origin/main`.

---

# 10. Development Roadmap

The following milestones are planned.

| Order | Feature                           | Status      |
| ----- | --------------------------------- | ----------- |
| 01    | Project foundation                | Completed   |
| 02    | Vite and HTML partial integration | Completed   |
| 03    | CSS foundation                    | Completed   |
| 04    | JavaScript foundation             | Completed   |
| 05    | Header and navigation             | Implemented |
| 06    | Hero Section                      | Not started |
| 07    | About Section                     | Not started |
| 08    | Skills Section                    | Not started |
| 09    | Projects Section                  | Not started |
| 10    | Education Section                 | Not started |
| 11    | Certificates Section              | Not started |
| 12    | Contact Section                   | Not started |
| 13    | Footer                            | Not started |
| 14    | Final theme refinement            | Pending     |
| 15    | Animations                        | Not started |
| 16    | Accessibility and responsive QA   | Pending     |
| 17    | Production and deployment         | Not started |

---

# 11. Development Workflow

Every development milestone must follow these steps:

1. Inspect the existing repository.
2. Check the latest Git status and commit history.
3. Identify the next requested milestone.
4. Inspect relevant existing files.
5. Explain the files to be created or modified.
6. Provide complete code.
7. Implement one small feature at a time.
8. Test the development server.
9. Test the feature in the browser.
10. Run the production build.
11. Fix all errors.
12. Update README.md.
13. Update ARCHITECTURE.md.
14. Commit and push the completed work.

## Git Commands

```bash
git status
git add .
git commit -m "feat(scope): description"
git push origin main
```

Do not combine unrelated features into one commit.

---

# 12. Important Rules for Future Development Sessions

Any future development session must follow these rules.

1. Read README.md first.
2. Read ARCHITECTURE.md.
3. Check the current Git status.
4. Inspect the latest commit history.
5. Inspect the actual project folder structure.
6. Verify existing files before creating anything.
7. Never assume planned files already exist.
8. Never overwrite working functionality unnecessarily.
9. Follow the owner's requested development order.
10. Work incrementally.
11. Provide exact file paths and complete code.
12. Test before committing.
13. Keep both documentation files synchronized.

## Development Order Restriction

The Hero Section has intentionally been postponed by the owner.

Do not start Hero Section development until the owner explicitly requests it.

The next development milestone must be selected according to the owner's instruction after documentation is updated.

---

# 13. Architecture Maintenance

The architecture must remain simple and maintainable.

- Do not place all HTML in index.html.
- Do not place all CSS in main.css.
- Do not place all JavaScript in main.js.
- Do not create unnecessary empty files.
- Do not duplicate modules.
- Do not introduce unnecessary dependencies.
- Preserve existing working features.
- Keep README.md and ARCHITECTURE.md synchronized.
- Update the actual structure when architecture changes.

---

# 14. Deployment Architecture

Planned deployment platform:

Cloudflare Pages

Deployment will begin after:

- Website sections are completed.
- Responsive testing is completed.
- Accessibility checks are completed.
- Production build succeeds.
- Final integration testing is completed.

---

# 15. Final Development Handoff

## Current Position

Project: Personal Portfolio Website

Repository:

https://github.com/aljamiio/personal-portfolio

Branch: `main`

Last known commit:

`487adf1 feat(navigation): add mobile menu functionality`

Git status:

`working tree clean`

Last completed development:

- Responsive header
- Theme toggle styling
- System theme detection
- JavaScript initialization
- Header navigation
- Mobile menu functionality

## Current Instruction

The owner has requested documentation updates before starting another website section.

Hero Section development is postponed.

## Required Starting Procedure for the Next Session

Before writing any code:

1. Read this architecture document.
2. Read README.md.
3. Inspect the current GitHub repository.
4. Check the latest commits.
5. Verify the actual local file structure.
6. Ask which development milestone the owner wants to start if it has not been specified.

**Never restart completed work without a technical reason.**

---

Maintained by Md. Jubayer Al Jami
