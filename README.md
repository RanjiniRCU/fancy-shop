# GV fancy world

Repository folder: `fancy-shop`.

E-commerce front end: product catalog, cart (Zustand + local storage), checkout, and success screen. Checkout is still **simulated** (no real payment gateway).

**Store owner dashboard** (`/admin/login`): after checkout, orders are appended to `data/orders.json`; you can change order status (paid → shipped → delivered, etc.). Products can be added or edited from **Admin → Products**; changes are written to `data/products.json`. Set `ADMIN_PASSWORD` in `.env.local` (see `.env.example`). For local development only, if `ADMIN_PASSWORD` is unset, the login password defaults to **`admin`** (not for production).

---

## What you need

| Requirement | Notes |
|-------------|--------|
| **Node.js** | **≥ 18.17.0** (Next.js 14). Node 20 LTS is recommended. |
| **npm** | Comes with Node; used for install and scripts. |
| **Internet** | Product images load from `images.unsplash.com` (see `next.config.mjs`). |

Optional:

- **[nvm](https://github.com/nvm-sh/nvm)** — repo includes `.nvmrc` with `20`. Run `nvm use` in this directory before `npm install` / `npm run dev`.

**Environment variables (optional / owner):** copy `.env.example` to `.env.local` and set `ADMIN_PASSWORD` for the owner dashboard. Use `ADMIN_SESSION_SECRET` if you want a separate cookie-signing secret.

---

## Setup

```bash
cd fancy-shop
nvm use          # if you use nvm
npm install
```

---

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Development server with hot reload (default port **3000**; Next picks another if busy). |
| `npm run dev:clean` | Deletes `.next` then runs `next dev`. Use if every route returns **404** in dev (stale cache, often after file-watcher / EMFILE issues). |
| `npm run build` | Production build. |
| `npm run start` | Serves the production build (default **3000**). Run `build` first. |
| `npm run lint` | ESLint (Next.js config). |

Open the URL printed in the terminal (e.g. `http://localhost:3000`).

---

## Troubleshooting

- **404 on every page in dev** — Stop all `next dev` instances for this folder, then run `npm run dev:clean`.
- **`EMFILE: too many open files`** (macOS) — Before dev: `ulimit -n 10240` (same shell session), then `npm run dev`.
- **Wrong Node version** — `node -v` must be ≥ 18.17.0. Use `nvm use` / upgrade Node.

---

## Project layout (high level)

| Path | Role |
|------|------|
| `src/app/` | Next.js App Router: pages, `layout.tsx`, `not-found.tsx`, `globals.css`, fonts |
| `src/components/` | UI: `Navbar`, `Footer`, `ProductCard`, `CartDrawer`, … |
| `src/lib/` | Catalog helpers (`catalog-meta`, `catalog.server`), `orders`, `types`, `format`, `shop` |
| `src/store/cart.ts` | Zustand cart + `localStorage` persistence |
| `data/products.json` | Catalog source (also editable from **Admin → Products**) |
| `data/orders.json` | Orders appended when customers complete checkout |
| `src/app/admin/` | Owner login, orders dashboard, product CRUD |
| `next.config.mjs` | Image remote patterns, `/shop` → `/products` redirect |

---

## Routes

| URL | Page |
|-----|------|
| `/` | Home |
| `/products` | Shop (filters, search, sort). Query: `?category=…` |
| `/products/[id]` | Product detail (unknown id → 404) |
| `/shop` | Redirects to `/products` |
| `/cart` | Cart |
| `/checkout` | Demo checkout (no real charge) |
| `/success` | After “place order”; query: `?order=…&email=…` |
| `/admin/login` | Store owner sign-in |
| `/admin` | Orders list and status updates |
| `/admin/products` | Add / edit / delete catalog items |

---

## Customizing products

Use **Admin → Products** (after login), or edit **`data/products.json`** directly. Category chips and the home page use the same category order as in code (`src/lib/catalog-meta.ts`). The default catalog uses **Bangles**, **Neck chains**, **Bracelets**, **Earrings**, **Rings**, **Keychains**, **Bags**, **Watches**, **Hair clips & bands**, **Perfume**, and **Makeup**.

Remote images must stay under allowed hosts in **`next.config.mjs`** (`images.remotePatterns`), or use local files / the `public/` folder.

**Contact details** (email, phone, Instagram) live in **`src/lib/contact.ts`** so the footer, About, and Privacy pages stay in sync.

**India storefront:** Prices in **`data/products.json` are INR** (whole rupees). Currency formatting and number grouping use **`en-IN`**. Shipping rules and GST rate for cart/checkout live in **`src/lib/shop.ts`** (free shipping threshold, flat rate, 18% GST demo).

---

## Tech stack

- **Next.js** 14 (App Router), **React** 18, **TypeScript**
- **Tailwind CSS** 3
- **Zustand** (cart state + persist)

---

## Deploy

Build output is a standard Node Next app: `npm run build` then `npm run start`, or deploy to [Vercel](https://vercel.com/docs/frameworks/nextjs) / any host that supports Next.js 14.

**File-based orders and catalog:** writing `data/orders.json` and `data/products.json` from API routes works on a **long-lived Node server** or local dev. Many serverless hosts use **read-only** filesystems or ephemeral disks, so those writes may not persist. For production, plan a **database** (e.g. Supabase, PlanetScale) and optional **object storage** for images, plus a real **payment provider** (Razorpay, etc.).
