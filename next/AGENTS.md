<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Next.js template

Full-stack starter in one app: Next.js 16 (App Router, Cache Components, Server Actions), Clerk auth, Stripe payments and a credits ledger in MongoDB. No external backend. Same screens, themes and design system as `../react`, and the same MongoDB collections as `../nest` and `../python`.

## Commands

- `pnpm db:up` (MongoDB in Docker) · `pnpm db:down` · `pnpm dev` · `pnpm build` · `pnpm typecheck` · `pnpm lint` · `pnpm format`
- No unit tests. Verify with typecheck, lint (it enforces the module boundaries), build and a look in the browser.

## How to write code here

- Write for a junior developer: short functions, descriptive names, early returns, one idea per component.
- No comments. If code needs a comment, rename or split it until it explains itself.
- Imports use the `@/` alias (points to `src`). Never `../`.
- React Compiler is on: no `useMemo`, `useCallback` or `memo`. `useEffect` only to sync with something outside React.
- Read the matching guide in `node_modules/next/dist/docs/` before using a Next.js API you are not sure about. The `next-*` skills in `.agents/skills` cover the dev loop, Cache Components, Partial Prefetching and bundle size.

## Structure (screaming architecture)

- `src/app/`: routes only. `[locale]/(public)` (pricing, sign-in, sign-up) and `[locale]/(private)` (dashboard, credits, billing, account) compose module components; `webhooks/stripe` and `webhooks/clerk` are route handlers.
- `src/proxy.ts`: adds the locale to URLs without one, remembers it in a cookie and sends signed-out visitors of private pages to sign-in.
- `src/modules/<feature>/`: `components/` (Server Components by default, `'use client'` only for state and events), `server/` (`server-only` data access, Mongoose models and `actions.ts` with Server Actions), `lib/` (code safe for both sides), `hooks/` and `messages.ts` (es/en copy).
- Dependency direction: `dashboard → payments → credits → auth → core`. `eslint-plugin-boundaries` fails the lint when an import points the other way. `src/app` may compose any module.
- `src/config/`: `app.config.json` (name, theme, default locale) and `catalog.json` (products and their Stripe lookup keys). `src/themes/`: one JSON per theme.

## Server rules

- Every query and Server Action starts with `requireUserId()` (`auth/server/session.ts`). The proxy redirect is only a convenience, not the security check.
- Data loads in async Server Components wrapped in `<Suspense>` with a skeleton of the same shape. `connectToDatabase()` calls `io()`, so database reads always happen at request time and never end up in the static shell.
- Mutations are Server Actions that validate input with zod, return a small result object (`{ status }` or `{ problem }`) instead of throwing to the client, and call `refresh()` when other parts of the page show the changed data.
- Credit grants are idempotent by `idempotencyKey` (unique index); consumption is an atomic conditional decrement. Webhooks verify their signature before touching data.
- Env is validated with zod the first time it is read (`core/server/env.ts`).

## Design rules

- UI work goes through the `impeccable` skill; frontend platform work through `modern-web-guidance`. Read `PRODUCT.md`, `DESIGN.md` and `.impeccable/surfaces/src.md` first.
- Components use semantic tokens only: colors (`bg-surface`, `text-muted`, `bg-accent`), type utilities (`title-display`, `text-page-title`, `text-section-title`, `label-text`, `numeric`, `text-numeral-lg`, `text-numeral-sm`) and `rounded-ui`. Tailwind's default palette and fonts are disabled.
- Themes are JSON files in `src/themes/` (registered in `src/themes/index.ts`), selected by name in `src/config/app.config.json`. The root layout writes the theme as `--app-*` variables on `<html>`. `APP_THEME=<name> pnpm dev` previews another theme.
- A theme chooses `layout`: `rail` (side navigation) or `topbar`. `core/components/shell/AppShell.tsx` picks the shell; pages don't know which one is active.
- Copy: `getT(messages)` in Server Components, `useT(messages)` in Client Components. Links go through `LocalizedLink` or `ButtonLink`, which add the locale to the path.
- Dates the user sees go through `LocalDate` (formatted in the browser's time zone).
- Modals and drawers: native `<dialog>` rendered with `createPortal` into `#overlay-root`. Icons: `react-icons/lu` only.
- Every screen has loading, empty, error and success states. All copy goes in `messages.ts` in both languages.
