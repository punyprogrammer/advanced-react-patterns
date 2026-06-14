# Advanced Patterns React

A full-stack monorepo for the **Cosden Solutions Advanced React Patterns** course. The app is an experiences platform where users can browse listings, manage profiles, comment, follow others, and more.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 19, Vite, TanStack Router, TanStack Query, tRPC, Tailwind CSS, Radix UI |
| Backend | Express, tRPC, Drizzle ORM, SQLite |
| Shared | Zod validation schemas |
| Tooling | pnpm workspaces, TypeScript, ESLint, Prettier |

## Monorepo structure

This project uses [pnpm workspaces](https://pnpm.io/workspaces). All packages are linked from the repository root.

```
advanced-patterns-react/
├── client/                 # Frontend application (@advanced-react/client)
├── server/                 # Backend API (@advanced-react/server)
├── shared/                 # Shared code (@advanced-react/shared)
├── changes/                # Course step-by-step change logs
├── package.json            # Root scripts (lint, format)
└── pnpm-workspace.yaml     # Workspace configuration
```

### `client/` — Frontend

The React SPA built with Vite.

```
client/
├── src/
│   ├── features/           # Feature-based modules
│   │   └── shared/         # Shared UI components, hooks, etc.
│   ├── lib/                # Utilities (tRPC client, env helpers)
│   ├── routes/             # TanStack Router file-based routes
│   ├── App.tsx             # Root application component
│   └── main.tsx            # Application entry point
├── index.html
├── vite.config.ts
└── .env                    # Frontend environment variables
```

The client imports types from `@advanced-react/server` (for end-to-end tRPC type safety) and validation schemas from `@advanced-react/shared`.

### `server/` — Backend

An Express server that exposes a tRPC API on port **3000**.

```
server/
├── features/               # Domain modules (auth, users, experiences, etc.)
│   ├── auth/
│   ├── comment/
│   ├── experience/
│   ├── notification/
│   ├── tag/
│   └── user/
├── database/
│   ├── schema.ts           # Drizzle table definitions
│   ├── relations.ts        # Table relationships
│   ├── seed.ts             # Demo data seeder
│   └── index.ts            # Database client
├── drizzle/                # Generated SQL migrations
├── utils/                  # Env validation, file helpers, constants
├── index.ts                # Server entry point & tRPC router
└── .env                    # Backend environment variables
```

Each feature folder typically contains:

- `router.ts` — tRPC procedures for that domain
- `models.ts` — Drizzle table definitions (where applicable)
- `helpers.ts` — Feature-specific utility functions (where applicable)

### `shared/` — Shared code

Validation schemas and types used by both the client and server.

```
shared/
└── schema/
    ├── auth/
    ├── comment/
    └── experience/
```

Import shared schemas with `@advanced-react/shared/schema/<domain>`.

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- [pnpm](https://pnpm.io/installation) 9 or later

> **Note:** The server uses `better-sqlite3`, which compiles native bindings. On macOS and Linux this usually works out of the box. On Windows you may need [Visual Studio Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/).

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd advanced-patterns-react
```

### 2. Install dependencies

From the repository root, install all workspace packages:

```bash
pnpm install
```

### 3. Configure environment variables

Both packages ship with `.env` files. Review and adjust them if needed.

**`server/.env`**

```env
CLIENT_BASE_URL=http://localhost:5173
SERVER_BASE_URL=http://localhost:3000
AUTH_SECRET=your-secret-key
```

**`client/.env`**

```env
VITE_SERVER_BASE_URL=http://localhost:3000
```

The server uses `CLIENT_BASE_URL` for CORS. The client uses `VITE_SERVER_BASE_URL` to connect to the tRPC API.

### 4. Set up the database

From the `server` directory, run migrations and seed demo data:

```bash
cd server
pnpm drizzle:migrate
pnpm drizzle:seed
```

This creates a local SQLite database (`server/database.db`) and populates it with sample users, experiences, comments, and more.

**Demo login credentials** (created by the seed script):

- Email: `demo@cosdensolutions.io`
- Password: `cosdensolutions`

To reset the database entirely:

```bash
pnpm drizzle:regenerate
```

## Running the app

Start the backend and frontend in separate terminals.

### Backend (development)

```bash
cd server
pnpm dev
```

The API runs at [http://localhost:3000](http://localhost:3000).

### Frontend (development)

```bash
cd client
pnpm dev
```

The app runs at [http://localhost:5173](http://localhost:5173).

Alternatively, from the repository root:

```bash
pnpm --filter @advanced-react/server dev
pnpm --filter @advanced-react/client dev
```

## Available scripts

### Root

| Script | Description |
| --- | --- |
| `pnpm lint` | Lint all TypeScript files |
| `pnpm lint:fix` | Lint and auto-fix |
| `pnpm format` | Format code with Prettier |

### Server (`server/`)

| Script | Description |
| --- | --- |
| `pnpm dev` | Start the API with hot reload |
| `pnpm start` | Run the compiled production build |
| `pnpm drizzle:generate` | Generate a new migration from schema changes |
| `pnpm drizzle:migrate` | Apply pending migrations |
| `pnpm drizzle:seed` | Seed the database with demo data |
| `pnpm drizzle:regenerate` | Drop, recreate, migrate, and seed the database |

### Client (`client/`)

| Script | Description |
| --- | --- |
| `pnpm dev` | Start the Vite dev server |
| `pnpm build` | Type-check and build for production |
| `pnpm preview` | Preview the production build locally |

## How the packages connect

```
┌─────────────┐     tRPC (typed API)      ┌─────────────┐
│   client    │ ────────────────────────► │   server    │
│  (React)    │                           │  (Express)  │
└──────┬──────┘                           └──────┬──────┘
       │                                         │
       │         ┌─────────────┐                 │
       └────────►│   shared    │◄────────────────┘
                 │  (Zod schemas)
                 └─────────────┘
```

- The **client** calls the **server** through tRPC with full TypeScript inference via `AppRouter`.
- Both packages import validation schemas from **shared** so form validation and API input validation stay in sync.

## Course changes

The `changes/` directory contains step-by-step diffs for each lesson in the course. Use these as reference while working through the material.
