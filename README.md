# School Project Maker

A React + TypeScript + Vite web application built to help students in Classes 6–12 discover practical school projects and access project ideas, required materials, step-by-step instructions, estimated budgets, visual references, and educational explanations.

## Tech Stack

- **Framework:** React 19 + TypeScript (strict mode)
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing:** React Router (`react-router-dom`)
- **Icons:** Lucide React
- **Linting:** ESLint 10 (`@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)

## Project Structure

```text
src/
├── components/
│   ├── common/          # Shared structural UI (PageContainer, PlaceholderSection)
│   └── layout/          # Application shell (AppLayout, Header, Footer)
├── constants/           # Route paths, navigation links, and domain constants
├── pages/               # Route views (Home, Projects, CreateProject, ProjectDetail, About, Contact, NotFound)
├── routes/              # React Router configuration (AppRouter)
├── types/               # Shared TypeScript interfaces
├── utils/               # Pure helper utilities and node:test unit tests
├── App.tsx              # Root application entry component
├── index.css            # Tailwind CSS entry and theme tokens
└── main.tsx             # React DOM mount point
```

## Available Routes (Phase 0 Foundation)

- `/` — Home overview
- `/projects` — Projects directory placeholder
- `/create-project` — Project builder placeholder
- `/projects/:id` — Individual project blueprint placeholder
- `/about` — About page placeholder
- `/contact` — Contact page placeholder

## Getting Started

### Prerequisites

- Node.js 20+ and npm

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

The development server listens on `http://localhost:3000`.

### Verification Scripts

Run TypeScript type checking:

```bash
npm run typecheck
```

Run ESLint:

```bash
npm run lint
```

Run unit tests:

```bash
npm test
```

Create a production build:

```bash
npm run build
```
