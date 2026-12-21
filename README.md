# Personal Portfolio Website

A modern, responsive, and maintainable personal portfolio website built with HTML5, CSS3, Vanilla JavaScript, and Vite.

The project follows a modular frontend architecture with reusable HTML partials, organized CSS stylesheets, and JavaScript ES modules.

---

## Project Overview

This portfolio website presents my professional profile, academic background, technical skills, projects, certificates, and contact information in a structured and accessible way.

### Main Goals

- Build a professional and modern personal portfolio.
- Maintain clean, readable, and reusable code.
- Organize HTML, CSS, and JavaScript into separate modules.
- Provide responsive layouts across different screen sizes.
- Support light and dark themes.
- Create reusable HTML components.
- Implement purposeful interface interactions and animations.
- Optimize the production build.
- Keep the project easy to maintain and extend.

---

## Owner Information

| Field      | Information                             |
| ---------- | --------------------------------------- |
| Name       | Md. Jubayer Al Jami                     |
| Role       | Aspiring Software Engineer              |
| Education  | Final-Year CSE Student                  |
| University | United International University         |
| Department | Computer Science & Engineering          |
| CGPA       | 3.62 (Completed 119 Credits)            |
| Location   | Dhaka, Bangladesh                       |
| GitHub     | [aljamiio](https://github.com/aljamiio) |
| Email      | jubayeraljami19@gmail.com               |

---

## Technology Stack

| Technology             | Purpose                                 |
| ---------------------- | --------------------------------------- |
| HTML5                  | Website structure and content           |
| CSS3                   | Styling, layouts, and responsive design |
| Vanilla JavaScript     | Interactive functionality               |
| JavaScript ES Modules  | Modular application logic               |
| Vite                   | Development server and production build |
| @easy-vite/plugin-html | HTML partial integration                |
| Local Storage          | Theme preference persistence            |
| Git                    | Version control                         |
| GitHub                 | Repository hosting                      |
| Cloudflare Pages       | Planned deployment platform             |

---

## Project Architecture

```text
personal-portfolio/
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
│   │   │   ├── hero-typing.css
│   │   │   ├── scroll-reveal.css
│   │   │   └── theme-toggle.css
│   │   │
│   │   ├── layout/
│   │   │   ├── container.css
│   │   │   ├── footer.css
│   │   │   └── header.css
│   │   │
│   │   └── sections/
│   │       ├── about.css
│   │       ├── certificates.css
│   │       ├── contact.css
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
│   │   │   ├── footer.html
│   │   │   └── header.html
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
│           ├── hero-typing.js
│           ├── navigation.js
│           ├── scroll-reveal.js
│           └── theme.js
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.mjs
├── .gitignore
├── README.md
└── ARCHITECTURE.md
```

The `dist/` directory is generated automatically during production builds. It is not part of the source architecture.

---

## Website Sections

| Section      | Description                                     |
| ------------ | ----------------------------------------------- |
| Hero         | Main introduction and profile presentation      |
| About        | Personal introduction                           |
| Skills       | Technical skills organized by category          |
| Projects     | Project showcase                                |
| Education    | Academic background                             |
| Certificates | Certifications and achievements                 |
| Contact      | Contact information and social links            |
| Footer       | Additional navigation and portfolio information |

---

## Main Features

- Modular HTML partial structure.
- Centralized CSS entry point.
- Responsive header and navigation.
- Light and dark theme support.
- Theme preference persistence.
- Hero typing interaction.
- Scroll reveal functionality.
- Developer console component.
- Dedicated stylesheets for individual sections.
- Responsive footer and page layout.
- Vite-powered development and production builds.

---

## Development Setup

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/aljamiio/personal-portfolio.git
```

### 2. Navigate to the Project

```bash
cd personal-portfolio
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

The development server uses port `5173`.

### 5. Create a Production Build

```bash
npm run build
```

### 6. Preview the Production Build

```bash
npm run preview
```

---

## Development Workflow

The project is developed incrementally to maintain code quality and reduce unnecessary complexity.

1. Develop one component or section at a time.
2. Keep HTML, CSS, and JavaScript responsibilities separate.
3. Integrate new files into the appropriate entry points.
4. Verify functionality and responsive behavior.
5. Run a production build after significant changes.
6. Commit and push completed milestones to GitHub.
7. Update project documentation when the architecture changes.

---

## Deployment

Cloudflare Pages is the intended deployment platform.

Deployment will be configured after the development and verification stages are completed.

---

## Project Status

**Status: Active Development**

The project has an established modular foundation and includes the main portfolio sections, shared layout components, styling modules, and JavaScript functionality.

Further development will focus on refinement, testing, content updates, and deployment preparation.

---

## Repository

GitHub: [https://github.com/aljamiio/personal-portfolio](https://github.com/aljamiio/personal-portfolio)

---

© 2026 Md. Jubayer Al Jami. All rights reserved.
