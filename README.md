# Zoe Florist

A florist storefront built with Next.js, TypeScript, and Supabase. The shopping flow goes from browsing bouquets to building a cart, checking out, and reviewing past orders. [Open the live storefront](https://zoeflorist.vercel.app).

## Features

- Product catalog, favorites, and a shopping cart.
- Customer sign-in, profile creation, and order history.
- Server-side price validation when submitting an order.
- Admin screens for managing products and orders.

## Local development

Use Node.js 20.9 or later and npm. Configure your own Supabase project with the matching database schema, authentication settings, and access policies. The repository contains the application code and expects an existing backend.

Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in your own `.env.local`. For shipping estimates, configure the server-side `RAJAONGKIR_API_KEY` and `RAJAONGKIR_ORIGIN_CITY_ID`.

```bash
npm ci
npm run dev
```

## Source map

- [Catalog](app/katalog) and [cart](app/keranjang) show the customer flow.
- [Order actions](app/actions/orders.ts) handle order submission.
- [Admin tools](app/admin) manage products and orders.
