# Personal Portfolio Website

A modern, responsive, and maintainable personal portfolio website built with HTML5, CSS3, Vanilla JavaScript, and Vite.

The project follows a modular architecture where HTML, CSS, JavaScript, and data are organized into separate files and directories.

## Project Overview

The purpose of this project is to build a professional personal portfolio website that presents academic background, technical skills, projects, certificates, and contact information.

The website will focus on:

- Clean and professional design
- Modular and maintainable code
- Responsive layouts for all screen sizes
- Light and dark themes
- Reusable HTML components
- Separated CSS and JavaScript modules
- Easy future updates and maintenance
- Optimized production builds

## Owner Information

| Field      | Information                             |
| ---------- | --------------------------------------- |
| Name       | Md. Jubayer Al Jami                     |
| Role       | Aspiring Software Engineer              |
| Education  | Final-Year CSE Student                  |
| University | United International University         |
| Location   | Dhaka, Bangladesh                       |
| GitHub     | [aljamiio](https://github.com/aljamiio) |

## Technology Stack

| Technology            | Purpose                           |
| --------------------- | --------------------------------- |
| HTML5                 | Website structure                 |
| CSS3                  | Styling and responsive layouts    |
| Vanilla JavaScript    | Interactive functionality         |
| JavaScript ES Modules | Modular application logic         |
| JSON                  | Structured website content        |
| Vite                  | Development server and build tool |
| vite-plugin-html      | HTML partial processing           |
| Git                   | Version control                   |
| GitHub                | Repository hosting                |
| Cloudflare Pages      | Planned deployment platform       |

## Project Architecture

The project follows a modular, feature-oriented architecture.

```text
personal-portfolio/
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
│
├── README.md
├── ARCHITECTURE.md
│
├── docs/
│   ├── DEVELOPMENT-ROADMAP.md
│   ├── DEVELOPMENT.md
│   ├── DEPLOYMENT.md
│   └── CHANGELOG.md
│
└── src/
    │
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
    │   │
    │   ├── base/
    │   │   ├── reset.css
    │   │   ├── variables.css
    │   │   └── typography.css
    │   │
    │   ├── layout/
    │   │   ├── container.css
    │   │   ├── header.css
    │   │   └── footer.css
    │   │
    │   ├── components/
    │   │   ├── buttons.css
    │   │   ├── cards.css
    │   │   └── theme-toggle.css
    │   │
    │   ├── sections/
    │   │   ├── hero.css
    │   │   ├── about.css
    │   │   ├── skills.css
    │   │   ├── projects.css
    │   │   ├── education.css
    │   │   ├── certificates.css
    │   │   └── contact.css
    │   │
    │   ├── utilities/
    │   │   └── helpers.css
    │   │
    │   ├── responsive/
    │   │   └── breakpoints.css
    │   │
    │   └── animations/
    │       └── motion.css
    │
    ├── js/
    │   ├── main.js
    │   │
    │   ├── core/
    │   │   └── app.js
    │   │
    │   ├── modules/
    │   │   ├── theme/
    │   │   │   ├── theme.js
    │   │   │   ├── theme-storage.js
    │   │   │   └── theme-toggle.js
    │   │   │
    │   │   ├── navigation/
    │   │   │   ├── navigation.js
    │   │   │   └── mobile-menu.js
    │   │   │
    │   │   ├── skills/
    │   │   │   ├── skills.js
    │   │   │   ├── skills-data.js
    │   │   │   ├── skills-renderer.js
    │   │   │   └── skill-card.js
    │   │   │
    │   │   ├── projects/
    │   │   │   ├── projects.js
    │   │   │   ├── projects-data.js
    │   │   │   └── projects-renderer.js
    │   │   │
    │   │   ├── certificates/
    │   │   ├── contact/
    │   │   └── animations/
    │   │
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
        │
        ├── icons/
        ├── fonts/
        └── documents/
```

**Note:** The structure represents the planned architecture. Files and modules will be implemented progressively as their development milestones begin.

## Website Sections

| Section      | Description                                   |
| ------------ | --------------------------------------------- |
| Header       | Navigation and theme toggle                   |
| Hero         | Introduction and primary actions              |
| About        | Personal and academic introduction            |
| Skills       | Technical skills and technologies             |
| Projects     | Portfolio projects                            |
| Education    | Academic background                           |
| Certificates | Professional certificates                     |
| Contact      | Contact information and communication options |
| Footer       | Copyright and social links                    |

## Design Guidelines

The website will follow a professional and minimal design direction.

- Primary color: Teal (`#026372`)
- Supporting colors: Navy, black, blue, and teal
- Light mode and dark mode
- Smooth and purposeful animations
- Consistent typography and spacing
- Accessible contrast and keyboard navigation
- Responsive layouts

### Responsive Requirements

The website must support:

- Small mobile devices
- Mobile phones
- Tablets
- Laptops
- Desktop monitors

Responsive behavior must be considered during implementation, not added only at the end.

## Installation and Development

### Prerequisites

- Node.js (LTS recommended)
- npm
- Git
- Visual Studio Code (recommended)

### Setup

Clone the repository:

```bash
git clone https://github.com/aljamiio/personal-portfolio.git
```

Enter the project directory:

```bash
cd personal-portfolio
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Development Roadmap

Development will be completed in small, independently testable milestones.

- [ ] Phase 01 — Repository and project foundation
- [ ] Phase 02 — Vite configuration and HTML partial integration
- [ ] Phase 03 — Modular CSS foundation
- [ ] Phase 04 — JavaScript application foundation
- [ ] Phase 05 — Header and navigation
- [ ] Phase 06 — Hero section
- [ ] Phase 07 — About section
- [ ] Phase 08 — Skills section and JSON integration
- [ ] Phase 09 — Projects section
- [ ] Phase 10 — Education section
- [ ] Phase 11 — Certificates section
- [ ] Phase 12 — Contact section
- [ ] Phase 13 — Footer and social links
- [ ] Phase 14 — Theme functionality
- [ ] Phase 15 — Animations and responsive refinements
- [ ] Phase 16 — Accessibility and final testing
- [ ] Phase 17 — Production build and deployment

## Development Rules

1. Keep HTML, CSS, JavaScript, and JSON in separate files.
2. Do not place all website markup inside `index.html`.
3. Each HTML section must have its own partial file.
4. Each major section must have its own CSS file.
5. JavaScript functionality must be divided into focused modules.
6. Avoid duplicate code and unnecessary complexity.
7. Do not create unnecessary files without a defined responsibility.
8. Test each milestone before moving to the next one.
9. Use small and meaningful Git commits.
10. Update project documentation after completing milestones.
11. Preserve responsive behavior and accessibility.
12. Never mark unfinished functionality as completed.

## Version Control

Use descriptive commit messages.

Examples:

```text
chore: initialize project structure
build: configure vite and html partials
style: add css foundation
feat: implement header navigation
feat: implement hero section
fix: resolve theme toggle issue
docs: update development progress
```

## Deployment

The planned hosting platform is **Cloudflare Pages**.

Production deployment will be configured after the website has passed build and integration testing.

## Documentation

- `README.md` — Project overview and progress.
- `ARCHITECTURE.md` — System architecture and coding conventions.
- `docs/DEVELOPMENT-ROADMAP.md` — Development milestones.
- `docs/DEVELOPMENT.md` — Development workflow and implementation notes.
- `docs/DEPLOYMENT.md` — Deployment instructions.
- `docs/CHANGELOG.md` — Project change history.

## License

This project is maintained as a personal portfolio website. Licensing details will be defined separately if public reuse is intended.

---

**Project Status:** Planning and Foundation

**Maintainer:** Md. Jubayer Al Jami
