# Readlr — Project Instructions

## Conventions

### No Barrel Files
Never create barrel files (index.ts files that re-export from other files).
Each module lives in its own folder with an `index.ts` that contains the actual implementation and a `default export`.

### Import Pattern
All internal packages use per-module subpath exports:
```ts
// Components
import Button from "@readlr/components/Button";
import TextField from "@readlr/components/TextField";

// Utilities
import cn from "@readlr/common-utils/cn";
import formatDate from "@readlr/common-utils/formatDate";
```

Each subpath maps to `src/<ModuleName>/index.ts` with a default export.

### TypeScript — No `any`
The use of `any` is strictly forbidden. This is enforced by:
- `strict: true` in tsconfig (enables `noImplicitAny`)
- `@typescript-eslint/no-explicit-any: "error"` in ESLint

Use `unknown`, generics, or proper types instead.

### Adding a New Component
1. Create `packages/components/src/MyComponent/index.ts`
2. Implement with `export default function MyComponent() { ... }`
3. Add to `package.json` exports: `"./MyComponent": "./src/MyComponent/index.ts"`

### Adding a New Utility
1. Create `packages/common-utils/src/myUtil/index.ts`
2. Implement with `export default function myUtil() { ... }`
3. Add to `package.json` exports: `"./myUtil": "./src/myUtil/index.ts"`

### Tech Stack
- **Runtime**: Node 24
- **Monorepo**: Turborepo + npm workspaces
- **Frontend**: Next.js 15 (App Router) + Tailwind v4
- **API**: Fastify 5 + Knex + better-sqlite3
- **Components**: React 19, Storybook 8
- **Testing**: Vitest 3
- **Linting**: ESLint 9 (flat config)
- **Language**: TypeScript 5.7+ (strict, no `any`)

### Root Scripts
- `npm run dev` — Start all apps in development
- `npm run build` — Build all apps and packages
- `npm run lint` — Lint all workspaces
- `npm run typecheck` — Type-check all workspaces
- `npm run test` — Run all tests
