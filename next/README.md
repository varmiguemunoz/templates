# Next.js template

```bash
pnpm install
cp .env.example .env.local
pnpm db:up    # MongoDB in Docker on localhost:27017
pnpm dev      # http://localhost:3000
```

One app, no external backend: pages render on the server, mutations are Server Actions and the Stripe and Clerk webhooks are route handlers. Same screens and themes as the React template, and the same MongoDB collections as the Nest and Python templates.

## Setup

1. **MongoDB**: `pnpm db:up` starts it with `docker-compose.yml` (data persists in the `mongo-data` volume; `pnpm db:down` stops it). If port 27017 is taken, run `MONGO_PORT=27018 pnpm db:up` and change the port in `MONGODB_URI`.
2. **Clerk**: `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY`. Add a webhook to `/webhooks/clerk` (events `user.created`, `user.updated`, `user.deleted`) and put its signing secret in `CLERK_WEBHOOK_SIGNING_SECRET`.
3. **Stripe**: `STRIPE_SECRET_KEY` from the same account or sandbox where you create the prices. Create one price per product in `src/config/catalog.json` and give it the same lookup key. Plans with `interval: month|year` are subscriptions; `lifetime` plans and packs are one-time payments.
4. **Stripe webhook**: send `checkout.session.completed`, `invoice.paid` and `customer.subscription.*` to `/webhooks/stripe`. Locally: `stripe listen --forward-to localhost:3000/webhooks/stripe` and copy the `whsec_` into `STRIPE_WEBHOOK_SECRET`.
5. `APP_URL` is the public URL of the app (Stripe sends the user back there). `FREE_CREDITS` sets the welcome credits (default 10).

- Name, theme and default language: `src/config/app.config.json`.
- Themes: `cardroom` (default), `arcade`, `tobacco`, `noir`, `postal`. Preview any of them with `APP_THEME=<name> pnpm dev`. How to add one: `DESIGN.md`, section Themes.
- URLs carry the language (`/es/credits`, `/en/credits`); the proxy adds it when missing and remembers the last one in a cookie.
