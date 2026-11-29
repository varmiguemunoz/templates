# Nest template

API for the React template: Clerk auth, Stripe payments, credits ledger. MongoDB with Mongoose.

## Commands

- `pnpm db:up` (MongoDB in Docker) · `pnpm db:down` · `pnpm dev` · `pnpm build` · `pnpm typecheck` · `pnpm lint` · `pnpm format`
- No unit tests. Verify with typecheck, lint (it enforces the architecture) and a real request.

## How to write code here

- Write for a junior developer: short functions, descriptive names, early returns, one use case per class.
- No comments. If code needs a comment, rename or split it until it explains itself.
- Imports use the `@/` alias (points to `src`; `nest build` rewrites it). Never `../`.

## Architecture: strict hexagonal

Each module in `src/modules/<name>/` has three layers:

- `domain/`: entities, rules and ports (interfaces + injection symbols). No imports from packages, Nest, Mongoose, Stripe or Clerk.
- `application/`: one class per use case, plain TypeScript, depends only on domain ports.
- `infrastructure/`: adapters (http controllers, persistence, Stripe, Clerk) and the Nest module that wires ports to adapters with `useFactory`.

`eslint-plugin-boundaries` fails the lint if a dependency points outwards or if domain/application import a package. `src/shared/` follows the same layers (`DomainError`, env, filters, auth decorators).

Modules talk through ports: payments grants credits via its `CreditGranter` port, whose adapter calls the credits use case; demo spends credits via `CreditSpender`. Add a feature the same way.

## Rules

- Throw `DomainError` (`NOT_FOUND`, `INVALID`, `CONFLICT`, `INSUFFICIENT_CREDITS`); the global filter maps it to HTTP (402 for credits).
- Validate input with zod in controllers (`@Body({ schema })`, `@Query({ schema })`).
- Every route is private unless marked `@Public()`. Webhooks are public, skip throttling and verify signatures on the raw body (that is why `main.ts` enables `rawBody`).
- Credit grants are idempotent by `idempotencyKey` (unique index); consumption is an atomic conditional decrement.
- Env is validated at boot in `shared/infrastructure/config/env.ts`.

## Endpoints

`GET /me` · `GET /credits/balance` · `GET /credits/transactions` · `GET /payments/catalog` · `GET /payments/subscription` · `POST /payments/checkout` · `POST /payments/portal` · `POST /demo/action` · `POST /webhooks/stripe` · `POST /webhooks/clerk`
