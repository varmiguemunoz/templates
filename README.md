<div align="center">

# 🧩 App Templates

**Arranca tu próxima app con auth, pagos y créditos funcionando desde el día uno.**
**Start your next app with auth, payments and credits working from day one.**

[🇪🇸 Español](#-español) · [🇬🇧 English](#-english)

</div>

---

## 🇪🇸 Español

### ✨ Qué hay aquí

Cuatro templates que comparten el mismo producto: inicio de sesión con **Clerk**, planes y paquetes de créditos con **Stripe**, y un **saldo de créditos** que se descuenta en cada acción de pago.

| Carpeta | Qué es | Stack | Puerto |
| --- | --- | --- | --- |
| 🎨 `react/` | Frontend (SPA) | React 19 · Vite · React Router · TanStack Query · Tailwind v4 | `5173` |
| 🐱 `nest/` | Backend (API) | NestJS · MongoDB · arquitectura hexagonal estricta | `3000` |
| 🐍 `python/` | Backend (API) | FastAPI · MongoDB · arquitectura hexagonal estricta | `3000` |
| ▲ `next/` | App completa, sin backend aparte | Next.js 16 · Server Actions · MongoDB · Tailwind v4 | `3000` |

> 💡 `nest/` y `python/` son **intercambiables**: mismo contrato HTTP, mismo `.env`, mismo `catalog.json` y mismas colecciones de MongoDB. El frontend de React funciona con cualquiera de los dos.

### 🧭 ¿Cuál combinación uso?

- 🎨 + 🐱 **React + Nest**: frontend y backend separados, todo en TypeScript.
- 🎨 + 🐍 **React + Python**: frontend separado y backend en Python (ideal si vas a meter IA o datos).
- ▲ **Next solo**: un único proyecto que se despliega de una vez. Lo más simple de mantener.

### 🧰 Requisitos

| Herramienta | Para qué | Instalar |
| --- | --- | --- |
| 🟢 Node.js 20+ y **pnpm** | `react/`, `nest/`, `next/` | `npm i -g pnpm` |
| 🐍 Python 3.13+ y **uv** | `python/` | `brew install uv` |
| 🐳 Docker | MongoDB local | [docker.com](https://www.docker.com/products/docker-desktop/) |
| 💳 Stripe CLI y jq | precios y webhooks en local | `brew install stripe/stripe-cli/stripe jq` |
| 🚇 ngrok *(opcional)* | webhook de Clerk en local | `brew install ngrok` |

Necesitas además una cuenta gratis en [Clerk](https://dashboard.clerk.com) y otra en [Stripe](https://dashboard.stripe.com).

### 🚀 Instalación rápida

#### 🐱 Nest

```bash
cd nest
pnpm install
cp .env.example .env     # llénalo con la guía de variables 👇
pnpm db:up               # MongoDB en Docker
pnpm dev                 # http://localhost:3000
```

#### 🐍 Python

```bash
cd python
uv sync
cp .env.example .env     # el mismo .env de nest sirve tal cual
docker compose up -d --wait
uv run dev               # http://localhost:3000
```

#### 🎨 React

```bash
cd react
pnpm install
cp .env.example .env     # VITE_API_URL apunta a nest o python
pnpm dev                 # http://localhost:5173
```

#### ▲ Next

```bash
cd next
pnpm install
cp .env.example .env.local
pnpm db:up
pnpm dev                 # http://localhost:3000
```

> ⚠️ Nest, Python y Next usan el puerto `3000`. Corre uno a la vez o cambia `PORT` en el `.env`.

### 🔑 Variables de entorno, paso a paso

#### 🗺️ Mapa rápido

| Variable | Dónde va | De dónde sale |
| --- | --- | --- |
| `MONGODB_URI` | nest · python · next | 🍃 [MongoDB](#-1-mongodb) |
| `CLERK_SECRET_KEY` | nest · python · next | 🔐 [Clerk](#-2-clerk) |
| `VITE_CLERK_PUBLISHABLE_KEY` | react | 🔐 [Clerk](#-2-clerk) |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | next | 🔐 [Clerk](#-2-clerk) |
| `CLERK_WEBHOOK_SIGNING_SECRET` | nest · python · next | 🔐 [Clerk](#-2-clerk) |
| `STRIPE_SECRET_KEY` | nest · python · next | 💳 [Stripe](#-3-stripe) |
| `STRIPE_WEBHOOK_SECRET` | nest · python · next | 💳 [Stripe](#-3-stripe) |
| `FRONTEND_URL` | nest · python | 🌐 [URLs](#-4-urls-y-créditos) |
| `VITE_API_URL` | react | 🌐 [URLs](#-4-urls-y-créditos) |
| `APP_URL` | next | 🌐 [URLs](#-4-urls-y-créditos) |
| `PORT` · `FREE_CREDITS` | backends · next | 🌐 [URLs](#-4-urls-y-créditos) |

#### 🍃 1. MongoDB

En local no tienes que crear nada: `pnpm db:up` (o `docker compose up -d --wait` en Python) levanta Mongo en Docker.

```env
MONGODB_URI=mongodb://localhost:27017/app?directConnection=true
```

- 🔁 Si el puerto `27017` está ocupado: `MONGO_PORT=27018 pnpm db:up` y cambia el puerto en la URI.
- ☁️ En producción usa [MongoDB Atlas](https://www.mongodb.com/atlas): crea un cluster → **Connect** → **Drivers** → copia la cadena `mongodb+srv://...`.

#### 🔐 2. Clerk

**Llaves de la app**

1. Entra a [dashboard.clerk.com](https://dashboard.clerk.com) y crea una aplicación.
2. Abre la página **API keys**.
3. Copia la **Publishable key** (`pk_test_...`) en el frontend:
   - React → `VITE_CLERK_PUBLISHABLE_KEY`
   - Next → `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
4. Copia la **Secret key** (`sk_test_...`) en `CLERK_SECRET_KEY` del backend o de Next.

> ⚠️ Frontend y backend deben usar **la misma aplicación** de Clerk.

**Webhook (sincroniza nombre, email y foto)**

1. Expón tu app con ngrok: `ngrok http 3000` y copia la URL `https://....ngrok-free.app`.
2. En Clerk ve a **Webhooks** → **Add Endpoint**.
3. **Endpoint URL**: `https://TU-URL.ngrok-free.app/webhooks/clerk`.
4. Suscríbete a `user.created`, `user.updated` y `user.deleted`, y pulsa **Create**.
5. En la página del endpoint, pulsa el 👁️ de **Signing Secret** y cópialo en `CLERK_WEBHOOK_SIGNING_SECRET`.

> 💡 En local el webhook es opcional: la app crea el usuario en tu base la primera vez que entra. Si no lo configuras, deja cualquier valor en `CLERK_WEBHOOK_SIGNING_SECRET` para que arranque.

#### 💳 3. Stripe

**Llave secreta**

1. En [dashboard.stripe.com](https://dashboard.stripe.com) entra en **modo test** o en un **sandbox**.
2. Ve a **Developers** → **API keys** y copia la **Secret key** (`sk_test_...`) en `STRIPE_SECRET_KEY`.

> 🚨 La key tiene que ser **del mismo sandbox o cuenta** donde creas los precios. Si no, la página de planes sale vacía. Truco: la key empieza por `sk_test_51` + el id de la cuenta (`acct_1XXXX` → `sk_test_51XXXX...`).

**Precios del catálogo**

Cada producto de `catalog.json` necesita un precio en Stripe con el mismo **lookup key**. Con la CLI (haz `stripe login` primero, en la misma cuenta):

```bash
PRO=$(stripe products create -d name="Pro" | jq -r .id)

stripe prices create -d product=$PRO -d currency=usd -d unit_amount=1900  -d "recurring[interval]=month" -d lookup_key=pro_monthly
stripe prices create -d product=$PRO -d currency=usd -d unit_amount=19000 -d "recurring[interval]=year"  -d lookup_key=pro_yearly
stripe prices create -d product=$PRO -d currency=usd -d unit_amount=29900 -d lookup_key=pro_lifetime

stripe prices create -d currency=usd -d unit_amount=500  -d "product_data[name]=100 credits"  -d lookup_key=pack_100
stripe prices create -d currency=usd -d unit_amount=2000 -d "product_data[name]=500 credits"  -d lookup_key=pack_500
stripe prices create -d currency=usd -d unit_amount=6000 -d "product_data[name]=2000 credits" -d lookup_key=pack_2000
```

- 💵 `unit_amount` va en centavos.
- 🔁 Los planes `month`/`year` son recurrentes; `lifetime` y los paquetes son pago único.
- ✏️ Para cambiar un precio después, crea uno nuevo con la misma key y `-d transfer_lookup_key=true`.
- 📁 El catálogo está en `nest/catalog.json`, `python/catalog.json` y `next/src/config/catalog.json`.

**Webhook**

- 🧪 **En local**, deja corriendo:

  ```bash
  stripe listen --forward-to localhost:3000/webhooks/stripe
  ```

  Copia el `whsec_...` que imprime en `STRIPE_WEBHOOK_SECRET`.

- 🌍 **En producción**, en Stripe ve a **Developers** → **Webhooks** → **Add endpoint**:
  - URL: `https://tu-dominio.com/webhooks/stripe`
  - Eventos: `checkout.session.completed`, `invoice.paid`, `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`
  - Copia su **Signing secret** en `STRIPE_WEBHOOK_SECRET`.

> ⚠️ Cada forma de recibir webhooks tiene su propio secret: el de `stripe listen` no sirve para el endpoint del Dashboard, ni al revés.

#### 🌐 4. URLs y créditos

| Variable | Valor en local | Para qué |
| --- | --- | --- |
| `FRONTEND_URL` | `http://localhost:5173` | CORS y origen permitido por Clerk (nest/python). Sin `/` al final. |
| `VITE_API_URL` | `http://localhost:3000` | A qué backend le habla React. |
| `APP_URL` | `http://localhost:3000` | A dónde vuelve el usuario después de pagar (next). |
| `PORT` | `3000` | Puerto del backend. |
| `FREE_CREDITS` | `10` | Créditos de bienvenida para cada usuario nuevo. |

### 🎨 Temas

React y Next traen 5 temas listos. Se elige uno en `app.config.json`.

| Tema | Estilo |
| --- | --- |
| 🃏 `cardroom` *(por defecto)* | Mesa de cartas: verde oscuro, dorado y marfil |
| 👾 `arcade` | Arcade retro: negro, azul y amarillo |
| 🪵 `tobacco` | Terminal café con naranja, navegación arriba |
| 🎩 `noir` | Club privado: negro, crema y vino |
| ✉️ `postal` | Claro, azul ultramar y bermellón |

- 🎨 **React**: prueba otro tema con `?theme=noir` en la URL (solo en desarrollo).
- ▲ **Next**: `APP_THEME=noir pnpm dev`.
- ➕ Cómo crear uno nuevo: sección *Themes* del `DESIGN.md` de cada frontend.

### 🧯 Problemas comunes

| Síntoma | Solución |
| --- | --- |
| 🙈 "Aún no hay planes" | La `STRIPE_SECRET_KEY` es de otra cuenta o sandbox, o faltan precios con su lookup key. Revisa los avisos `No active Stripe price...` en la consola y reinicia el backend (el catálogo se guarda 5 minutos). |
| 🍃 `getaddrinfo ENOTFOUND <id-de-contenedor>` | Agrega `?directConnection=true` a `MONGODB_URI`. |
| 🔌 El puerto 27017 o 3000 está ocupado | Usa `MONGO_PORT` o cambia `PORT`. |
| 🚫 Stripe responde 400 a los webhooks | El `whsec_` no corresponde a la forma en que los recibes (`stripe listen` o Dashboard). |
| 🐢 Next no recarga en caliente | Abre `localhost`, no `127.0.0.1`. |
| 🔒 401 en todas las rutas | Frontend y backend usan aplicaciones de Clerk distintas, o `FRONTEND_URL` no coincide con la URL del frontend. |

### 📐 Reglas del código

- 🧒 Legible para alguien junior: funciones cortas y nombres que se explican solos.
- 🤐 Sin comentarios: si el código los necesita, se refactoriza.
- 🧭 Imports con `@/` (o `app.` en Python), nunca `../../`.
- 📦 pnpm siempre en JS y uv en Python. Sin tests unitarios.
- 📖 Cada template tiene su `AGENTS.md` con la arquitectura y las reglas al detalle.

---

## 🇬🇧 English

### ✨ What's inside

Four templates that share the same product: sign-in with **Clerk**, plans and credit packs with **Stripe**, and a **credit balance** that goes down with every paid action.

| Folder | What it is | Stack | Port |
| --- | --- | --- | --- |
| 🎨 `react/` | Frontend (SPA) | React 19 · Vite · React Router · TanStack Query · Tailwind v4 | `5173` |
| 🐱 `nest/` | Backend (API) | NestJS · MongoDB · strict hexagonal architecture | `3000` |
| 🐍 `python/` | Backend (API) | FastAPI · MongoDB · strict hexagonal architecture | `3000` |
| ▲ `next/` | Full app, no separate backend | Next.js 16 · Server Actions · MongoDB · Tailwind v4 | `3000` |

> 💡 `nest/` and `python/` are **interchangeable**: same HTTP contract, same `.env`, same `catalog.json` and same MongoDB collections. The React frontend works with either one.

### 🧭 Which combo should I use?

- 🎨 + 🐱 **React + Nest**: separate frontend and backend, all TypeScript.
- 🎨 + 🐍 **React + Python**: separate frontend with a Python backend (great if AI or data work is coming).
- ▲ **Next alone**: one project, deployed in one go. The simplest to maintain.

### 🧰 Requirements

| Tool | For | Install |
| --- | --- | --- |
| 🟢 Node.js 20+ and **pnpm** | `react/`, `nest/`, `next/` | `npm i -g pnpm` |
| 🐍 Python 3.13+ and **uv** | `python/` | `brew install uv` |
| 🐳 Docker | local MongoDB | [docker.com](https://www.docker.com/products/docker-desktop/) |
| 💳 Stripe CLI and jq | local prices and webhooks | `brew install stripe/stripe-cli/stripe jq` |
| 🚇 ngrok *(optional)* | local Clerk webhook | `brew install ngrok` |

You also need a free [Clerk](https://dashboard.clerk.com) account and a [Stripe](https://dashboard.stripe.com) account.

### 🚀 Quick start

#### 🐱 Nest

```bash
cd nest
pnpm install
cp .env.example .env     # fill it in with the env guide 👇
pnpm db:up               # MongoDB in Docker
pnpm dev                 # http://localhost:3000
```

#### 🐍 Python

```bash
cd python
uv sync
cp .env.example .env     # the nest .env works as is
docker compose up -d --wait
uv run dev               # http://localhost:3000
```

#### 🎨 React

```bash
cd react
pnpm install
cp .env.example .env     # VITE_API_URL points to nest or python
pnpm dev                 # http://localhost:5173
```

#### ▲ Next

```bash
cd next
pnpm install
cp .env.example .env.local
pnpm db:up
pnpm dev                 # http://localhost:3000
```

> ⚠️ Nest, Python and Next all use port `3000`. Run one at a time or change `PORT` in the `.env`.

### 🔑 Environment variables, step by step

#### 🗺️ Quick map

| Variable | Goes in | Comes from |
| --- | --- | --- |
| `MONGODB_URI` | nest · python · next | 🍃 [MongoDB](#-1-mongodb-1) |
| `CLERK_SECRET_KEY` | nest · python · next | 🔐 [Clerk](#-2-clerk-1) |
| `VITE_CLERK_PUBLISHABLE_KEY` | react | 🔐 [Clerk](#-2-clerk-1) |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | next | 🔐 [Clerk](#-2-clerk-1) |
| `CLERK_WEBHOOK_SIGNING_SECRET` | nest · python · next | 🔐 [Clerk](#-2-clerk-1) |
| `STRIPE_SECRET_KEY` | nest · python · next | 💳 [Stripe](#-3-stripe-1) |
| `STRIPE_WEBHOOK_SECRET` | nest · python · next | 💳 [Stripe](#-3-stripe-1) |
| `FRONTEND_URL` | nest · python | 🌐 [URLs](#-4-urls-and-credits) |
| `VITE_API_URL` | react | 🌐 [URLs](#-4-urls-and-credits) |
| `APP_URL` | next | 🌐 [URLs](#-4-urls-and-credits) |
| `PORT` · `FREE_CREDITS` | backends · next | 🌐 [URLs](#-4-urls-and-credits) |

#### 🍃 1. MongoDB

Nothing to create locally: `pnpm db:up` (or `docker compose up -d --wait` in Python) starts Mongo in Docker.

```env
MONGODB_URI=mongodb://localhost:27017/app?directConnection=true
```

- 🔁 If port `27017` is taken: `MONGO_PORT=27018 pnpm db:up` and change the port in the URI.
- ☁️ In production use [MongoDB Atlas](https://www.mongodb.com/atlas): create a cluster → **Connect** → **Drivers** → copy the `mongodb+srv://...` string.

#### 🔐 2. Clerk

**App keys**

1. Go to [dashboard.clerk.com](https://dashboard.clerk.com) and create an application.
2. Open the **API keys** page.
3. Copy the **Publishable key** (`pk_test_...`) into the frontend:
   - React → `VITE_CLERK_PUBLISHABLE_KEY`
   - Next → `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
4. Copy the **Secret key** (`sk_test_...`) into `CLERK_SECRET_KEY` in the backend or in Next.

> ⚠️ Frontend and backend must use **the same** Clerk application.

**Webhook (keeps name, email and photo in sync)**

1. Expose your app with ngrok: `ngrok http 3000` and copy the `https://....ngrok-free.app` URL.
2. In Clerk go to **Webhooks** → **Add Endpoint**.
3. **Endpoint URL**: `https://YOUR-URL.ngrok-free.app/webhooks/clerk`.
4. Subscribe to `user.created`, `user.updated` and `user.deleted`, then click **Create**.
5. On the endpoint page, click the 👁️ next to **Signing Secret** and copy it into `CLERK_WEBHOOK_SIGNING_SECRET`.

> 💡 Locally the webhook is optional: the app creates the user in your database on their first visit. If you skip it, put any value in `CLERK_WEBHOOK_SIGNING_SECRET` so the app boots.

#### 💳 3. Stripe

**Secret key**

1. In [dashboard.stripe.com](https://dashboard.stripe.com) switch to **test mode** or a **sandbox**.
2. Go to **Developers** → **API keys** and copy the **Secret key** (`sk_test_...`) into `STRIPE_SECRET_KEY`.

> 🚨 The key must come from **the same sandbox or account** where you create the prices. Otherwise the plans page stays empty. Tip: the key starts with `sk_test_51` + the account id (`acct_1XXXX` → `sk_test_51XXXX...`).

**Catalog prices**

Every product in `catalog.json` needs a Stripe price with the same **lookup key**. With the CLI (run `stripe login` first, on the same account):

```bash
PRO=$(stripe products create -d name="Pro" | jq -r .id)

stripe prices create -d product=$PRO -d currency=usd -d unit_amount=1900  -d "recurring[interval]=month" -d lookup_key=pro_monthly
stripe prices create -d product=$PRO -d currency=usd -d unit_amount=19000 -d "recurring[interval]=year"  -d lookup_key=pro_yearly
stripe prices create -d product=$PRO -d currency=usd -d unit_amount=29900 -d lookup_key=pro_lifetime

stripe prices create -d currency=usd -d unit_amount=500  -d "product_data[name]=100 credits"  -d lookup_key=pack_100
stripe prices create -d currency=usd -d unit_amount=2000 -d "product_data[name]=500 credits"  -d lookup_key=pack_500
stripe prices create -d currency=usd -d unit_amount=6000 -d "product_data[name]=2000 credits" -d lookup_key=pack_2000
```

- 💵 `unit_amount` is in cents.
- 🔁 `month`/`year` plans are recurring; `lifetime` and packs are one-time payments.
- ✏️ To change a price later, create a new one with the same key and `-d transfer_lookup_key=true`.
- 📁 The catalog lives in `nest/catalog.json`, `python/catalog.json` and `next/src/config/catalog.json`.

**Webhook**

- 🧪 **Locally**, keep this running:

  ```bash
  stripe listen --forward-to localhost:3000/webhooks/stripe
  ```

  Copy the `whsec_...` it prints into `STRIPE_WEBHOOK_SECRET`.

- 🌍 **In production**, in Stripe go to **Developers** → **Webhooks** → **Add endpoint**:
  - URL: `https://your-domain.com/webhooks/stripe`
  - Events: `checkout.session.completed`, `invoice.paid`, `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`
  - Copy its **Signing secret** into `STRIPE_WEBHOOK_SECRET`.

> ⚠️ Each way of receiving webhooks has its own secret: the `stripe listen` one doesn't work for the Dashboard endpoint, and vice versa.

#### 🌐 4. URLs and credits

| Variable | Local value | What for |
| --- | --- | --- |
| `FRONTEND_URL` | `http://localhost:5173` | CORS and Clerk's allowed origin (nest/python). No trailing `/`. |
| `VITE_API_URL` | `http://localhost:3000` | Which backend React talks to. |
| `APP_URL` | `http://localhost:3000` | Where users land after paying (next). |
| `PORT` | `3000` | Backend port. |
| `FREE_CREDITS` | `10` | Welcome credits for every new user. |

### 🎨 Themes

React and Next ship 5 ready-made themes. Pick one in `app.config.json`.

| Theme | Look |
| --- | --- |
| 🃏 `cardroom` *(default)* | Card room: deep green, brass and ivory |
| 👾 `arcade` | Retro arcade: black, blue and yellow |
| 🪵 `tobacco` | Brown terminal with orange, top navigation |
| 🎩 `noir` | Members' club: black, cream and oxblood |
| ✉️ `postal` | Light, ultramarine and vermilion |

- 🎨 **React**: try another theme with `?theme=noir` in the URL (development only).
- ▲ **Next**: `APP_THEME=noir pnpm dev`.
- ➕ How to make a new one: the *Themes* section in each frontend's `DESIGN.md`.

### 🧯 Troubleshooting

| Symptom | Fix |
| --- | --- |
| 🙈 "No plans yet" | `STRIPE_SECRET_KEY` belongs to another account or sandbox, or prices with the lookup keys are missing. Check the `No active Stripe price...` warnings in the console and restart the backend (the catalog is cached for 5 minutes). |
| 🍃 `getaddrinfo ENOTFOUND <container-id>` | Add `?directConnection=true` to `MONGODB_URI`. |
| 🔌 Port 27017 or 3000 is taken | Use `MONGO_PORT` or change `PORT`. |
| 🚫 Stripe gets 400 on webhooks | The `whsec_` doesn't match how you receive them (`stripe listen` or Dashboard). |
| 🐢 Next doesn't hot reload | Open `localhost`, not `127.0.0.1`. |
| 🔒 401 on every route | Frontend and backend use different Clerk applications, or `FRONTEND_URL` doesn't match the frontend URL. |

### 📐 Code rules

- 🧒 Readable for a junior developer: short functions and names that explain themselves.
- 🤐 No comments: if code needs one, it gets refactored.
- 🧭 Imports with `@/` (or `app.` in Python), never `../../`.
- 📦 pnpm for JS and uv for Python, always. No unit tests.
- 📖 Every template has its own `AGENTS.md` with the full architecture and rules.

---

<div align="center">

Hecho con ☕ y 🎮 · Made with ☕ and 🎮

</div>
