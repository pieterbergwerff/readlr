# Readlr — AI Coding Instructions

## Architecture

Turborepo monorepo (npm workspaces) with two apps and four shared packages:

- **`apps/app`** — Next.js 15 frontend (React 19, TailwindCSS 4, Turbopack). Uses the App Router with route groups: `(auth)` for login, `(protected)` for authenticated pages.
- **`apps/api`** — Fastify 5 backend (better-sqlite3 via Knex 3). Runs on port 4000. Routes registered as Fastify plugins in `src/routes/`.
- **`packages/validators`** — Zod schemas shared between frontend and API (e.g., `loginCredentialsSchema`, `userSchema`). Both apps import from here to keep validation in sync.
- **`packages/components`** — Shared React components consumed by the Next.js app and Storybook.
- **`packages/common-utils`** — Small shared utilities (e.g., `cn` for class name merging).
- **`packages/config`** — Shared ESLint, TypeScript, Vitest, Tailwind, and Storybook configs.

## Commands

| Task | Command | Notes |
|------|---------|-------|
| Dev (all) | `npm run dev` | Runs turbo dev for all apps |
| Build | `npm run build` | Turbo-cached, depends on `^build` |
| Lint | `npm run lint` | ESLint 9 flat config via `@readlr/config/eslint` |
| Typecheck | `npm run typecheck` | Runs `tsc --noEmit` across all workspaces |
| Test | `npm run test` | `vitest run --passWithNoTests` |
| DB migrate | `npm run migrate -w @readlr/api` | Knex migrations in `apps/api/src/db/migrations/` |
| New migration | `npm run migrate:make -w @readlr/api -- <name>` | Creates timestamped migration file |
| DB seed | `npm run seed -w @readlr/api` | Seeds from `apps/api/seeds/` |

## Key Conventions

### Package exports pattern
Packages use explicit `exports` in `package.json` — one entry per module, not barrel files:
```json
"exports": {
  "./Button": "./src/Button/index.tsx",
  "./cn": "./src/cn/index.ts"
}
```
When adding a new component or utility, create `src/<Name>/index.ts` and add a matching export entry.

### Shared validation with Zod
Define schemas in `packages/validators`, export both the schema (default export) and the inferred type (named export). Both frontend and API import the same schema:
```typescript
import loginCredentialsSchema from "@readlr/validators/loginCredentialsSchema";
const result = loginCredentialsSchema.safeParse(data);
```

### Fastify routes as plugins
API routes follow the plugin pattern. Each route file exports an async function that receives a `FastifyInstance`:
```typescript
export async function featureRoutes(app: FastifyInstance) {
  app.get("/feature", async (request, reply) => { ... });
}
```
Register in `apps/api/src/app.ts` via `app.register(featureRoutes)`.

### Next.js auth pattern
- **Session**: JWT (HS256) stored in httpOnly cookie, managed by `apps/app/src/lib/auth/session.ts` using `jose`.
- **DAL**: `apps/app/src/lib/dal.ts` provides `verifySession()` (React `cache`-wrapped) and `getCurrentUser()` for server components.
- **Middleware**: `apps/app/src/middleware.ts` checks the session cookie to gate protected routes and redirect authenticated users away from `/login`.
- **API routes**: Next.js Route Handlers in `apps/app/src/app/api/` proxy to the Fastify backend. The login route validates credentials via `POST ${API_URL}/auth/validate`, then calls `createSession()`. See `apps/app/src/app/api/auth/login/route.ts`.
- Server-only modules import `"server-only"` to prevent client-side bundling.

**Adding a new protected route:**
1. Create the page under `apps/app/src/app/(protected)/`.
2. Add the route prefix to the `protectedRoutes` array in `middleware.ts`.
3. Use `getCurrentUser()` or `verifySession()` from `@/lib/dal` in server components to access the session — both redirect to `/login` if unauthenticated.

**Adding API auth to a Fastify route:**
The API currently has no auth middleware — credential validation lives in the `/auth/validate` endpoint. When adding protected API routes, create a Fastify `preHandler` hook that verifies a token or session, and register it as a plugin or decorator.

### Component pattern
Components extend native HTML attributes and use `data-*` attributes for variant styling:
```typescript
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
}
```

### TypeScript & ESLint
- Strict TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`).
- `@typescript-eslint/no-explicit-any` is set to `"error"` — never use `any`.
- All packages are ESM (`"type": "module"`). Use `.js` extensions in relative imports within the API.

### Database
- SQLite via `better-sqlite3` + Knex query builder.
- Connection singleton: `apps/api/src/db/connection.ts` exports `db`.
- Knex config: `apps/api/knexfile.ts`. Migrations use `.ts` extension.

## Testing

Vitest 3 with a workspace-based setup. Root `vitest.config.ts` discovers projects from `apps/*` and `packages/*`. Each workspace extends the shared base config via `mergeConfig`:

```typescript
import { mergeConfig } from "vitest/config";
import baseConfig from "@readlr/config/vitest";

export default mergeConfig(baseConfig, {
  // workspace-specific overrides
});
```

- **Base config** (`packages/config/vitest/index.ts`): `globals: true` (no need to import `describe`/`it`/`expect`), `environment: "node"`.
- **Components** override to `environment: "jsdom"` for DOM testing.
- Place test files next to source: `src/<Name>/<Name>.test.ts` (or `.test.tsx` for components).
- Run all tests: `npm run test`. Run with UI: `npm run test:ui`.
- Run tests for a single workspace: `npx vitest run --project @readlr/validators`.

## Storybook

Storybook 8 with React-Vite framework. Config base lives in `packages/config/storybook/main.ts`; the `apps/storybook` app extends it with its own story paths.

Story conventions (see `apps/storybook/stories/Button.stories.tsx`):

```typescript
import type { Meta, StoryObj } from "@storybook/react";
import Button from "@readlr/components/Button";

const meta: Meta<typeof Button> = {
  title: "Components/Button",  // folder/name hierarchy
  component: Button,
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary"] },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: { children: "Primary Button", variant: "primary" },
};
```

- Stories go in `apps/storybook/stories/`. Group by category using the `title` path (e.g., `"Components/Button"`, `"Forms/Input"`).
- Import components from their `@readlr/components/<Name>` export.
- Use `argTypes` with controls for all variant props.
- Export one named story per meaningful variant.

## CI / Deployment

No CI pipeline exists yet. When adding one, the key verification steps are:

```bash
npm ci
npm run typecheck
npm run lint
npm run test
npm run build
```

These should run in order — `typecheck` and `lint` can run in parallel, `build` must follow `typecheck`.

## Environment Requirements

- Node.js >= 24, npm 11.6.2 (engine-strict enforced via `.npmrc`)
- `apps/app` requires `AUTH_SECRET` env var for JWT signing
- `apps/api` uses SQLite file at `apps/api/data/dev.sqlite3`

## Adding New Features Checklist

1. If it needs shared types/validation, add a Zod schema in `packages/validators`
2. API endpoint: add route plugin in `apps/api/src/routes/`, register in `app.ts`
3. Frontend page: add under `apps/app/src/app/` using appropriate route group
4. Shared component: add in `packages/components/src/<Name>/index.tsx`, update `exports` in `package.json`
5. New packages must be added to `transpilePackages` in `apps/app/next.config.ts`
