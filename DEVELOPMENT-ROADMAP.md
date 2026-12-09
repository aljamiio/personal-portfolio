# Development Roadmap

This roadmap tracks the migration from the current implementation to the target modular architecture.

| Phase | Milestone                         | Status      | Completion criteria                                                      |
| ----- | --------------------------------- | ----------- | ------------------------------------------------------------------------ |
| 01    | Repository audit and baseline     | In progress | Current files and behavior documented; safe baseline preserved           |
| 02    | Vite and HTML partial build setup | Planned     | Local dev server and production build work                               |
| 03    | HTML partial migration            | Planned     | Header, footer, and sections compile into equivalent page markup         |
| 04    | CSS modularization                | Planned     | Styles split by responsibility without visual regression                 |
| 05    | JavaScript modularization         | Planned     | Theme, navigation, and section features initialize independently         |
| 06    | Skills and theme regression fixes | Planned     | Skills render and theme toggle works in browser                          |
| 07    | Remaining portfolio sections      | Planned     | Projects, Education, Certificates, Contact implemented                   |
| 08    | Responsive and accessibility QA   | Planned     | Phone, tablet, laptop, desktop, keyboard, and reduced-motion checks pass |
| 09    | SEO and performance               | Planned     | Metadata, semantic output, image optimization, production build checked  |
| 10    | Deployment and documentation      | Planned     | Cloudflare Pages deployment and docs verified                            |

## Progress Rules

- Update a phase only after testing its completion criteria.
- Keep notes about blockers and known issues.
- Do not mark a feature complete based only on the presence of code.
- Update `README.md` and `ARCHITECTURE.md` when implementation changes.
- Use small, focused commits.
