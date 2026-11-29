# Python template

```bash
uv sync
cp .env.example .env
docker compose up -d --wait    # MongoDB in Docker on localhost:27017
uv run dev                     # http://localhost:3000
```

The React template works against this API by pointing `VITE_API_URL` to it. It shares `.env`, `catalog.json`, `docker-compose.yml` and the MongoDB collections with the Nest template.

## Setup

1. **MongoDB**: `docker compose up -d --wait` starts it (data persists in the `mongo-data` volume; `docker compose down` stops it). If port 27017 is taken, run `MONGO_PORT=27018 docker compose up -d --wait` and change the port in `MONGODB_URI`.
2. **Clerk**: `CLERK_SECRET_KEY`. Add a webhook to `/webhooks/clerk` (events `user.created`, `user.updated`, `user.deleted`) and put its signing secret in `CLERK_WEBHOOK_SIGNING_SECRET`.
3. **Stripe**: `STRIPE_SECRET_KEY` from the same account or sandbox where you create the prices. Create one price per product in `catalog.json` and give it the same lookup key. Plans with `interval: month|year` are subscriptions; `lifetime` plans and packs are one-time payments.
4. **Stripe webhook**: send `checkout.session.completed`, `invoice.paid` and `customer.subscription.*` to `/webhooks/stripe`. Locally: `stripe listen --forward-to localhost:3000/webhooks/stripe` and copy the `whsec_` into `STRIPE_WEBHOOK_SECRET`.
5. `FRONTEND_URL` must match the React app's origin (CORS and Clerk's authorized party). `FREE_CREDITS` sets the welcome credits (default 10).

Behind a proxy in production, run uvicorn with `--proxy-headers` so rate limiting sees the real client IP.
