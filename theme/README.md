# Minibee Shopify Theme

A complete, production-ready Shopify theme for **Minibee Baby Boutique** — Scandinavian minimalism × luxury kids retail.

---

## Deployment

### Prerequisites

Install the Shopify CLI:

```bash
npm install -g @shopify/cli @shopify/theme
```

### 1 — Connect to your store

```bash
cd theme
shopify theme dev --store your-store.myshopify.com
```

This opens a preview URL and hot-reloads on file changes.

### 2 — Push to live theme

```bash
shopify theme push --store your-store.myshopify.com
```

Or push to a specific theme ID:

```bash
shopify theme push --theme 123456789 --store your-store.myshopify.com
```

### 3 — Pull from live theme (to sync)

```bash
shopify theme pull --store your-store.myshopify.com
```

### 4 — Package for upload via Shopify Admin

```bash
cd theme
zip -r ../minibee-theme.zip .
```

Then go to **Shopify Admin → Online Store → Themes → Add theme → Upload zip**.

---

## Theme Structure

```
theme/
├── layout/
│   └── theme.liquid          ← Master layout (head, nav, cart drawer, footer, JS)
├── templates/
│   ├── index.json            ← Homepage section order
│   ├── collection.liquid     ← PLP with filters + sort
│   ├── product.liquid        ← PDP with gallery, variants, qty
│   └── cart.liquid           ← Cart page
├── sections/
│   ├── header.liquid         ← Sticky nav, search, mobile menu
│   ├── hero.liquid           ← Full-height hero with trust badges
│   ├── featured-collection.liquid ← Bestsellers grid
│   ├── category-grid.liquid  ← 4-column category cards
│   ├── lifestyle-band.liquid ← Dark editorial band + stats
│   ├── value-props.liquid    ← 4 USP icons
│   ├── newsletter.liquid     ← Email signup with Shopify form
│   └── footer.liquid         ← Multi-column footer + social
├── snippets/
│   ├── product-card.liquid   ← Reusable product card (quick add, wishlist)
│   ├── breadcrumb.liquid     ← Context-aware breadcrumbs
│   ├── pagination.liquid     ← Previous/Next + page numbers
│   ├── cart-drawer-items.liquid ← Cart drawer line items
│   └── icon-*.liquid         ← SVG icon set (Lucide-style)
├── assets/
│   ├── minibee.css           ← All styles (tokens + components + responsive)
│   └── minibee.js            ← Cart drawer, add-to-cart AJAX, variants, gallery
├── config/
│   ├── settings_schema.json  ← Theme editor settings
│   └── settings_data.json    ← Default values
└── locales/
    └── en.default.json       ← All translatable strings
```

---

## After Deployment Checklist

- [ ] **Navigation** — Create a "main-menu" link list in Shopify Admin → Navigation
- [ ] **Collections** — Assign the featured-collection section to a real collection
- [ ] **Hero product** — Pick a featured product in the hero section settings
- [ ] **Category images** — Upload images in each category block (Category grid section)
- [ ] **Lifestyle images** — Upload 2 product lifestyle images in the lifestyle-band section
- [ ] **Newsletter** — Verify `contact[tags]` = `newsletter` is captured correctly (or wire to Klaviyo)
- [ ] **Footer menus** — Create 3 link lists (shop, help, company) and assign them in footer blocks
- [ ] **Social links** — Add Instagram/Facebook/TikTok/Pinterest URLs in footer blocks
- [ ] **Favicon** — Upload a 32×32 favicon in Theme Settings → Favicon
- [ ] **Reviews app** — Install a reviews app (Judge.me, Okendo, etc.) and wire to the `product.liquid` rating display
- [ ] **Wishlist** — Current wishlist uses localStorage; for persistent wishlists add Wishlist King or similar
- [ ] **Payment icons** — Enable payment providers in Shopify Payments settings

---

## Customization

All sections are fully customizable via the Shopify Theme Editor (**Online Store → Themes → Customize**).

Key section settings:
- **Hero** — heading, subheading, CTAs, trust badges, floating badges, featured product or image
- **Category grid** — up to 4 category cards, each with image, title, subtitle, link, background color
- **Featured collection** — pick any collection, control products shown (2–8)
- **Lifestyle band** — dark editorial section with stats (up to 4) and images (up to 2)
- **Value props** — 4 items with icon, title, description
- **Newsletter** — heading, subheading, gradient colors, disclaimer
- **Footer** — 3 link columns + social links + brand description

---

## Design Tokens (CSS custom properties)

All design decisions live as CSS custom properties in `assets/minibee.css`:

| Token | Value | Use |
|---|---|---|
| `--cream` | `#FAF7F2` | Primary background |
| `--parchment` | `#F3EDE3` | Alt background |
| `--sand` | `#E8DDD0` | Borders |
| `--charcoal` | `#2C2420` | Primary text / button bg |
| `--honey` | `#D4A853` | Accent / CTAs |
| `--blush` | `#F2D9D0` | Warm pastel |
| `--sage` | `#C8D8C0` | Green pastel |
| `--sky` | `#C8D8E8` | Blue pastel |
| `--font-display` | Sora | Headings |
| `--font-body` | Inter | Body text |

---

## Fonts

Sora and Inter are loaded from Google Fonts CDN in `layout/theme.liquid`. Both are free and open source. For self-hosting (GDPR compliance), download the fonts and serve them from `assets/`.
