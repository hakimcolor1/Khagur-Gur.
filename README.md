# রসবাড়ি (Roshbari): খেজুর গুড় landing page

One-page shop site for date palm jaggery (patali, jhola and nolen gur).
Live at **<https://khajur-gur.vercel.app>**

Customers pick products, fill in name / phone / address, and the order is sent to the shop's
WhatsApp as a ready-made message. There is no database or backend; payment is cash on delivery.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Before pushing, check that the production build works:

```bash
npm run build
```

## Where to change things

| I want to change…                                 | Edit this                                    |
| ------------------------------------------------- | -------------------------------------------- |
| Prices, product names, sizes, badges              | `src/lib/data.ts` → `products`               |
| Phone, WhatsApp, email, social links              | `src/lib/data.ts` → `site`                   |
| Delivery charge / time (inside & outside Dhaka)   | `src/lib/data.ts` → `site.delivery`          |
| FAQ, recipe, buyer's guide, benefits, gallery     | `src/lib/data.ts` (one list each)            |
| The WhatsApp order message format                 | `src/lib/order.ts` → `buildWhatsAppMessage`  |
| Colours and fonts                                 | `src/app/globals.css` (`@theme` block)       |
| Page title / share preview (Facebook, WhatsApp)   | `src/app/layout.tsx` → `metadata`            |
| Order of the sections, or hide one                | `src/app/page.tsx`                           |
| Photos                                            | `public/images/` (keep the same file names)  |

Most text that is not in `data.ts` (headings, paragraphs) is written directly in the section's
component inside `src/components/`.

## How the code is laid out

```text
src/
  app/
    layout.tsx        fonts, page title, <html> wrapper
    page.tsx          lists the sections in order
    globals.css       colours, fonts, popup (SweetAlert) styles
  lib/
    data.ts           all content and prices + small helpers (Bangla digits, ৳ format, WhatsApp link)
    order.ts          cart totals, phone check, WhatsApp message, confirm-popup HTML
    alerts.ts         SweetAlert2 presets (toast + dialog)
  components/
    ui.tsx            shared pieces: Container, SectionTitle, Reveal (fade-in), Logo
    CartProvider.tsx  the cart (React context), used by cards, header, order form
    Navbar.tsx, Hero.tsx, Products.tsx, Story.tsx, Process.tsx, Guide.tsx,
    QuoteBanner.tsx, Recipe.tsx, Gallery.tsx, FAQ.tsx, Footer.tsx
                      one file per section of the page
    FloatingActions.tsx  WhatsApp button, back-to-top, mobile cart bar
    order/
      OrderForm.tsx   the order section and what happens on "confirm"
      ProductPicker.tsx, CartList.tsx
```

The cart lives only in memory, so refreshing the page empties it.

## Tech

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4: colours are defined in `globals.css`, e.g. `--color-brand` gives `bg-brand`
- framer-motion for the light fade-in animations (turned off if the visitor prefers reduced motion)
- react-icons, sweetalert2

> Next.js 16 changed some APIs. When unsure, check the docs bundled in `node_modules/next/dist/docs/`.
> Example: for an image that must load first, use `loading="eager"` + `fetchPriority="high"` (`priority` is deprecated).

## Deploy

The repo is connected to Vercel. Every push to `main` deploys automatically to
<https://khajur-gur.vercel.app> (takes about 20 seconds).

If the site looks wrong after a change but the code is right, delete the `.next` folder and build again.
