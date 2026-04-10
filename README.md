# AI Task Manager

Modern productivity web application built as a **professional portfolio project** demonstrating advanced frontend engineering.

## Status

**Active development** — core foundation implemented with auth, dashboard, projects, tasks, and design system.

## Product

AI Task Manager is a SaaS-quality task and project management app inspired by Linear, Notion, and Vercel Dashboard — with feature-based React architecture, strict TypeScript, testing, accessibility, and performance discipline.

## Tech Stack

| Category     | Technology                           |
| ------------ | ------------------------------------ |
| UI           | React 19, TypeScript, Vite           |
| Routing      | React Router 7                       |
| Server state | TanStack Query                       |
| Client state | Zustand                              |
| Styling      | Tailwind CSS                         |
| Forms        | React Hook Form + Zod                |
| Testing      | Vitest, React Testing Library        |
| Quality      | ESLint, Prettier, Husky, lint-staged |
| Deploy       | Vercel                               |
| CI           | GitHub Actions                       |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

**Demo credentials:** `demo@aitaskmanager.dev` / `demo1234`

## Scripts

| Command             | Description              |
| ------------------- | ------------------------ |
| `npm run dev`       | Start development server |
| `npm run build`     | Production build         |
| `npm run test`      | Run tests                |
| `npm run lint`      | ESLint check             |
| `npm run format`    | Prettier format          |
| `npm run typecheck` | TypeScript check         |

## Architecture

```
src/
├── app/           # Router, providers, layout
├── features/      # Domain modules (auth, tasks, projects, …)
├── shared/        # Design system, hooks, utils, types
└── styles/        # Global CSS, design tokens
```

See [`doc/TECH_ARCHITECTURE.md`](doc/TECH_ARCHITECTURE.md) and [`doc/PROJECT_STRUCTURE.md`](doc/PROJECT_STRUCTURE.md).

## Documentation

Start with [`doc/README.md`](doc/README.md) and [`doc/CONSTITUTION.md`](doc/CONSTITUTION.md).

## Agent Network

Development is orchestrated by the **Project Manager** ([`CLAUDE.md`](CLAUDE.md)) using specialized AI agents.

## License

Private portfolio project.
