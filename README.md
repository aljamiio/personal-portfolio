# Personal Portfolio Website

A modern, responsive personal portfolio website for presenting the owner's profile, technical skills, projects, academic background, and professional development.

The project is being reorganized into a modular frontend architecture. The goal is to keep HTML, CSS, JavaScript, portfolio data, and static assets separated by responsibility so the codebase remains understandable and maintainable as it grows.

---

## Project Overview

| Property               | Details                                          |
| ---------------------- | ------------------------------------------------ |
| Project                | Personal Portfolio Website                       |
| Owner                  | Md. Jubayer Al Jami                              |
| Project Type           | Personal Developer Portfolio                     |
| Current Status         | In Progress — architecture refactoring planned   |
| Target Architecture    | Modular, layered frontend                        |
| Markup                 | HTML5                                            |
| Styling                | CSS3                                             |
| Application Logic      | Vanilla JavaScript (ES Modules)                  |
| Content Data           | JSON                                             |
| Build Tool (target)    | Vite                                             |
| HTML Partials (target) | Build-time EJS includes using `vite-plugin-html` |
| Version Control        | Git and GitHub                                   |
| Planned Hosting        | Cloudflare Pages                                 |

> **Architecture note:** Vite and build-time HTML partial processing are part of the proposed target architecture. They are not represented as already installed or configured in the current repository snapshot. They will be introduced as a separate, testable migration milestone.

---

## Project Goals

- Present profile, skills, projects, education, and achievements professionally.
- Keep every HTML section in a focused partial file.
- Split CSS by design responsibility and page section.
- Split JavaScript by feature/module responsibility.
- Keep portfolio content separate from presentation and application logic.
- Support light and dark themes.
- Maintain responsive layouts across phones, tablets, laptops, and desktop screens.
- Follow semantic HTML, accessibility, SEO, and performance practices.
- Keep documentation synchronized with the actual implementation.
- Develop incrementally using small, focused Git commits.

---

## Current Repository Baseline

The public `main` branch currently contains the root `index.html`, `README.md`, `ARCHITECTURE.md`, and a `src/` directory. The current page contains the Header/Navigation, Hero, About, Skills, and placeholder sections for Projects, Education, Certificates, and Contact.

The current CSS and JavaScript are still comparatively large entry files:

- `src/css/main.css` currently contains the design tokens, global styles, navigation, section styles, and responsive rules.
- `src/css/reset.css` contains the CSS reset.
- `src/js/main.js` currently contains theme management, navigation behavior, footer year handling, and application initialization.
- The current Skills implementation has been under active development. Skills rendering and the theme toggle have recently been reported as not working in the local working copy; these must be debugged and verified before being marked complete.

The existing implementation and design decisions should be preserved during refactoring wherever practical. This is a structural refactor, not a visual redesign or a deletion of completed work.

---

## Existing Features and Verification Status

| Area                                 | Current implementation status                                                 |
| ------------------------------------ | ----------------------------------------------------------------------------- |
| Repository and initial documentation | Present                                                                       |
| CSS reset and design tokens          | Present                                                                       |
| Light/dark theme logic               | Code exists; current toggle behavior requires verification                    |
| Responsive navigation                | Code exists; regression testing required after refactor                       |
| Hero section                         | Markup and styling present                                                    |
| About section                        | Markup and styling present                                                    |
| Skills section                       | Markup/data-driven work exists; rendering issue currently under investigation |
| Projects section                     | Placeholder                                                                   |
| Education section                    | Placeholder                                                                   |
| Certificates section                 | Placeholder                                                                   |
| Contact section                      | Placeholder                                                                   |
| Full responsive QA                   | Pending                                                                       |
| Production deployment verification   | Pending                                                                       |

A feature must not be marked **Completed** merely because its code exists. It must be tested in the browser at the relevant screen sizes.

---

## Target Project Structure

The following is the intended structure after the architecture migration. Files marked as future modules are not necessarily implemented yet.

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
    │   │
    │   ├── sections/
    │   │   ├── hero.html
    │   │   ├── about.html
    │   │   ├── skills.html
    │   │   ├── projects.html
    │   │   ├── education.html
    │   │   ├── certificates.html
    │   │   └── contact.html
    │   │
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

---

## Development Roadmap

| Phase | Milestone                                               | Status      |
| ----- | ------------------------------------------------------- | ----------- |
| 01    | Existing repository audit and migration plan            | In progress |
| 02    | Build-tool setup and HTML partial integration           | Planned     |
| 03    | Folder restructuring and application entry points       | Planned     |
| 04    | CSS modularization                                      | Planned     |
| 05    | JavaScript modularization                               | Planned     |
| 06    | Restore and verify theme/navigation/skills              | Planned     |
| 07    | Complete Projects, Education, Certificates, and Contact | Planned     |
| 08    | Responsive and accessibility testing                    | Planned     |
| 09    | SEO and performance checks                              | Planned     |
| 10    | Deployment configuration and final documentation        | Planned     |

The roadmap is updated as milestones are actually completed.

---

## Development Workflow

1. Work on one milestone at a time.
2. Inspect the existing implementation before moving or rewriting a file.
3. Move one feature at a time and preserve its current behavior.
4. Test the feature before proceeding to another module.
5. Check browser Console and Network errors when a feature fails.
6. Test mobile, tablet, laptop, and desktop layouts.
7. Update `README.md`, `ARCHITECTURE.md`, and the roadmap when the implementation changes.
8. Create small, focused Git commits after verification.

### Commit Message Convention

```text
chore: initialize Vite build setup
refactor: split HTML into reusable partials
refactor: modularize global styles
refactor: separate theme and navigation modules
fix: restore skills data rendering
feat: add projects section
docs: update project architecture
```

---

## Local Development

### Current repository

Until the Vite migration is completed, follow the existing workflow and run the current `index.html` through a local development server such as VS Code Live Server. Do not open the project directly using the `file://` protocol when testing JavaScript modules or JSON fetch requests.

### After the Vite migration

The intended workflow will be:

```bash
npm install
npm run dev
```

Production build and preview scripts will be documented after `package.json` and `vite.config.js` are added and tested.

---

## Documentation Guide

| File                          | Purpose                                                                  |
| ----------------------------- | ------------------------------------------------------------------------ |
| `README.md`                   | Project overview, features, setup, status, and roadmap                   |
| `ARCHITECTURE.md`             | System design, folder responsibilities, module boundaries, and data flow |
| `docs/DEVELOPMENT-ROADMAP.md` | Milestones and their current status                                      |
| `docs/DEVELOPMENT.md`         | Coding conventions and development workflow                              |
| `docs/DEPLOYMENT.md`          | Build and hosting instructions                                           |
| `docs/CHANGELOG.md`           | Chronological record of meaningful changes                               |

When continuing this project in a future conversation, `README.md` and `ARCHITECTURE.md` should be read first. The roadmap and latest source files should then be checked to confirm the actual current state.

---

## Repository

[GitHub Repository](https://github.com/aljamiio/personal-portfolio)

## License

Personal portfolio project. Licensing details can be added when the repository owner chooses a license.
