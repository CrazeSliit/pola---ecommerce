# Pola — Sri Lanka's everyday market (Next.js UI prototype)

An interactive e-commerce marketplace UI built with **Next.js 15 (App Router) + React 19 + TypeScript**.
No UI framework: every token, component and animation lives in `app/globals.css`.
Product, banner and lifestyle photos are real photographs hotlinked from Unsplash (free licence).

![Pola homepage](docs/screenshots/home.png)

## Screenshots

| Light | Dark |
|---|---|
| ![Homepage, light](docs/screenshots/home.png) | ![Homepage, dark](docs/screenshots/home-dark.png) |

| Category listing | Product detail |
|---|---|
| ![Category listing](docs/screenshots/category.png) | ![Product detail](docs/screenshots/product.png) |

| Cart | Checkout |
|---|---|
| ![Cart](docs/screenshots/cart.png) | ![Checkout](docs/screenshots/checkout.png) |

| Seller Center | Design tokens |
|---|---|
| ![Seller Center](docs/screenshots/seller.png) | ![Design tokens](docs/screenshots/tokens.png) |

<p align="center">
  <img src="docs/screenshots/mobile-home.png" alt="Mobile homepage" width="260">
  &nbsp;&nbsp;
  <img src="docs/screenshots/mobile-product.png" alt="Mobile product page" width="260">
</p>

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
# or
npm run build && npm start
```

## Pages

| Route | What it shows |
|---|---|
| `/` | Homepage: all 18 sections, isometric fulfilment-hub hero (scroll-scrubbed on desktop, plays once on mobile, night scene in dark mode) |
| `/category/[slug]`, `/search?q=` | Listing: filters sidebar, dual price slider, chips, sort, grid/list, pagination, mobile bottom sheet |
| `/product/[id]` | Product detail: zoom gallery, variants, quantity, Koko line, district delivery estimate, tabs, sticky mobile buy bar |
| `/cart` | Grouped by seller, select-all, vouchers (`POLA500`, `FREESHIP`, `BANK10`), free-delivery progress |
| `/checkout` → `/order` | 5-step stepper with sliding panels and rolling totals → confirmation with tuk-tuk loop, check-mark draw and confetti |
| `/track` | Order tracking timeline that fills step by step |
| `/account` | Orders, returns, wishlist, addresses, Pola Club, settings |
| `/shop/[id]` | Seller shop with hanging ID card |
| `/seller` | Seller Center dashboard (fast 150–250ms motion only) |
| `/tokens` | Design tokens: palette with live WCAG contrast ratings, type, spacing, radii, shadows, components |
| `/motion` | Motion tokens: every easing, duration and interaction with a Replay button |

## Structure

```
app/            routes + globals.css (all tokens & components)
components/     Header, SearchBar, Chrome (footer, drawers, toasts, cookie card), IsoScene,
                Hanging (lanyard cards), Listing, ProductDetail, SellerShop, home/*
lib/            data.ts (catalogue, sellers, photos), store.tsx (cart, theme, language), i18n.ts
```

## Notes

- **Accessibility:** coral `#FF5A36` is only 3.1:1 on white, so prices and coral text use `--coral-ink` `#C93D1B` (4.75:1 on paper) and coral buttons carry navy labels (5.15:1). Discount chips use `#C1121F` with white text (6.2:1). Every pair is checked live on `/tokens`.
- `prefers-reduced-motion` removes scrubbing, sway, marquee and fly-to-cart. Everything else becomes a 150ms fade.
- Theme, language and cart are kept in `localStorage` only after the cookie card is accepted.
- Language switch covers navigation and hero copy in EN / සිං / தமி. Extend `lib/i18n.ts` for more strings.
- To change the brand, edit the tokens at the top of `app/globals.css` and the `Logo` component in `components/Header.tsx`.
- If an Unsplash photo is ever removed, the card shows a neutral placeholder instead of a broken image. Swap IDs in `lib/data.ts`.
