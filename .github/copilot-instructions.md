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

### Import conventions

**Naming:** Always import using the exact exported name — never add suffixes like `Component`, `Wrapper`, etc. If a naming conflict exists between a shared component and a local function, rename the local function (e.g., `LoginFormPage` instead of aliasing the import as `LoginFormComponent`).

```typescript
// good
import LoginForm from "@readlr/components/LoginForm";

// bad
import LoginFormComponent from "@readlr/components/LoginForm";
```

**Grouping:** When a file has two or more imports from different sources, group them with a comment and a blank line between groups. Use the following group labels in this order:

1. Side-effect imports (`"server-only"`, CSS) — no comment, always first
2. `// import libs` — external packages (react, next, fastify, jose, knex, zod, etc.)
3. `// import validators` — `@readlr/validators/*`
4. `// import utils` — `@readlr/common-utils/*`
5. `// import components` — `@readlr/components/*` or relative component imports
6. `// import local` — relative non-component imports (`@/`, `./`, `../`)
7. `// import styles` — CSS / style imports

Within each group, sort imports alphabetically. Only include groups that the file actually uses.

```typescript
import "server-only";

// import libs
import { cache } from "react";
import { redirect } from "next/navigation";

// import validators
import type { User } from "@readlr/validators/userSchema";

// import local
import { getSession, type SessionPayload } from "@/lib/auth/session";
```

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

### DTO validation convention
Every DTO (Data Transfer Object) must have a corresponding Zod validator schema in `packages/validators`. The schema validates the shape, and the inferred type is the single source of truth used across the entire repo. Never define local interfaces or types for DTOs in apps — always import the shared type from the validator package.

1. **Define the validator** in `packages/validators/src/<schemaName>/index.ts`:
   ```typescript
   import { z } from "zod";

   const userSchema = z.object({
     id: z.string(),
     userName: z.string().min(1),
   });

   export type User = z.infer<typeof userSchema>;
   export default userSchema;
   ```
2. **Add the export** to `packages/validators/package.json`:
   ```json
   "exports": {
     "./<schemaName>": "./src/<schemaName>/index.ts"
   }
   ```
3. **Use the type everywhere** — both apps import the type from the validator:
   ```typescript
   import type { User } from "@readlr/validators/userSchema";
   ```
   When only a subset of fields is needed, use `Pick<User, "id" | "userName">` rather than creating a new interface. When extending with internal fields (e.g., `passwordHash`), use `User & { passwordHash: string }`.
4. **Never duplicate DTO types** in app code. If you find a local interface that mirrors a validator type, replace it with the import.

### Fastify routes as plugins
API routes follow the plugin pattern. Each route file exports an async arrow function that receives a `FastifyInstance`:
```typescript
export const featureRoutes = async (app: FastifyInstance) => {
  app.get("/feature", async (request, reply) => { ... });
};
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
All React components must live in `packages/components` — never create component files inside `apps/`. Route files (`page.tsx`, `layout.tsx`, `route.ts`) are the only React files allowed in apps. When a page needs client-side interactivity, make the page itself a `"use client"` component and move metadata to a co-located `layout.tsx`. Pass app-specific behavior (e.g., logout, navigation) via callback props to shared components.

Components extend native HTML attributes and use `data-*` attributes for variant styling:
```typescript
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
}
```

### Atomic Design
Components in `packages/components` are organised using Atomic Design:

- **`src/atoms/`** — smallest building blocks wrapping a single HTML element: `Box`, `Text`, `ErrorMessage`, `Button`, `IconButton`, `Badge`, `Chip`, `Avatar`, `Form`, `Input`, `Label`, `Icon`.
- **`src/molecules/`** — compose multiple atoms: `SearchBar`, `Pill`, `FetchStatus`, `EntryItem`, `SourceItem`.
- **`src/organisms/`** — compose atoms and molecules into larger UI sections: `LoginForm`, `ReaderLayout`, `EntryCard`.

When creating a new component, place it in the appropriate level and add an export entry in `packages/components/package.json`.

### No raw HTML tags
Never use raw HTML elements (`<div>`, `<span>`, `<p>`, `<form>`, `<input>`, `<label>`, etc.) directly inside components. Always use the corresponding wrapper component:

| HTML element | Component | Notes |
|---|---|---|
| `<div>` | `<Box>` | Default; polymorphic via `component` prop |
| `<span>`, `<section>`, etc. | `<Box component="span">` | Any tag or React component |
| `<p>` | `<Text>` | Wraps `<Box component="p">` internally |
| `<p role="alert">` | `<ErrorMessage>` | For form/validation errors |
| `<form>` | `<Form>` | Includes `grid gap-4` default styling |
| `<input>` | `<Input>` | Forwards all `InputHTMLAttributes` |
| `<label>` | `<Label>` | Forwards all `LabelHTMLAttributes` |
| SVG icons | `<Icon type="...">` | Centralised icon map with `type` prop |

This ensures consistent styling and makes refactoring easier across the codebase.

### React 19 form handling
Use `useActionState` from React 19 for form state management instead of manual `useState` + `FormEvent`:

```typescript
const [error, formAction, isPending] = useActionState<string | null, FormData>(
  async (_prevState, formData) => {
    try {
      await onSubmit(Object.fromEntries(formData));
      return null;
    } catch (err) {
      return err instanceof Error ? err.message : "An error occurred";
    }
  },
  null,
);

return (
  <Form action={formAction}>
    {error && <ErrorMessage>{error}</ErrorMessage>}
    {/* fields */}
    <Button type="submit" disabled={isPending}>Submit</Button>
  </Form>
);
```

- Use `action={formAction}` on forms, not `onSubmit`.
- `isPending` replaces a manual `loading` state.
- The action return value replaces a manual `error` state.
- `FormEvent` is deprecated — do not use it.

### Arrow functions
Always use arrow functions for all declarations — components, utilities, route handlers, and helpers. Never use `function` declarations.

```typescript
// good
const Button = ({ variant = "primary", ...props }: ButtonProps) => (
  <button data-variant={variant} {...props} />
);

export default Button;

// bad
export default function Button({ variant = "primary", ...props }: ButtonProps) {
  return <button data-variant={variant} {...props} />;
}
```

For exported functions that aren't default exports, use `export const`:
```typescript
export const encrypt = async (payload: SessionPayload): Promise<string> =>
  new SignJWT(payload).setProtectedHeader({ alg: "HS256" }).sign(key);
```

### Server components first
Always prefer server components. Only add `"use client"` when the component genuinely requires client-side interactivity (e.g., `useState`, `useEffect`, event handlers, browser APIs). If a page needs both server data and client interactivity, keep the page as a server component and extract the interactive part into a client component in `packages/components`.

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
