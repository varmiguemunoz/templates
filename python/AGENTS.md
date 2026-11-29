# Python template

API for the React template: Clerk auth, Stripe payments, credits ledger. FastAPI + MongoDB (PyMongo async). Same contract, same `.env`, same `catalog.json` and same Mongo collections as the Nest template, so both backends are interchangeable.

## Commands

- `uv sync` · `docker compose up -d --wait` (MongoDB) · `uv run dev` · `uv run start`
- Checks: `uv run ruff check` · `uv run ruff format` · `uv run pyright` · `uv run lint-imports`
- No unit tests. Verify with the checks above (`lint-imports` enforces the architecture) and a real request.

## How to write code here

- Write for a junior developer: short functions, descriptive names, early returns, one use case per class.
- No comments or docstrings. If code needs a comment, rename or split it until it explains itself.
- Absolute imports from `app.` (`from app.modules.credits...`). Relative imports are banned by ruff.
- Python names are snake_case; the HTTP layer exposes camelCase through `ApiModel` (`shared/infrastructure/http/api_model.py`).

## Architecture: strict hexagonal

Each module in `src/app/modules/<name>/` has three layers:

- `domain/`: dataclasses, rules and ports (`Protocol`). No imports from FastAPI, pydantic, PyMongo, Stripe or Clerk.
- `application/`: one class per use case with an `execute` method, depends only on domain ports.
- `infrastructure/`: adapters (http routers, persistence, Stripe, Clerk) and `<name>_module.py`, which builds the adapters, injects them into the use cases and returns the routers.

`src/app/main.py` is the composition root: it creates every module, registers routers, error handlers and middlewares. `lint-imports` fails if a dependency points outwards, if domain/application import a framework, or if one module's use cases import another module.

Modules talk through ports: payments grants credits via its `CreditGranter` port, whose adapter calls the credits use case; demo spends credits via `CreditSpender`. Add a feature the same way.

## Rules

- Raise `DomainError` (`NOT_FOUND`, `INVALID`, `CONFLICT`, `INSUFFICIENT_CREDITS`); the error handlers map it to HTTP (402 for credits) as `{statusCode, code, message, ...details}`.
- Validate input with pydantic models and `Query(...)` in routers.
- A route is private when it takes `user_id: CurrentUserId`. Only the catalog and the webhooks are public. Webhooks verify signatures on the raw body and skip rate limiting.
- Credit grants are idempotent by `idempotencyKey` (unique index); consumption is an atomic conditional decrement.
- Env is validated at boot in `shared/infrastructure/config.py`.

## Endpoints

`GET /me` · `GET /credits/balance` · `GET /credits/transactions` · `GET /payments/catalog` · `GET /payments/subscription` · `POST /payments/checkout` · `POST /payments/portal` · `POST /demo/action` · `POST /webhooks/stripe` · `POST /webhooks/clerk`
