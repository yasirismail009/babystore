# Minibee Design System

**Premium baby clothing & toy store — Scandinavian minimalism × luxury kids retail**

> Source: GitHub repo `yasirismail009/babystore` (was empty at time of creation). The entire design system is extrapolated from the brand brief.
> If you have Figma files or updated brand assets, drop them in and reference this README for guidance.

---

## Brand Overview

**Minibee** is a premium baby clothing and educational toy boutique. The brand occupies the intersection of Scandinavian simplicity and luxury children's retail — think clean neutral palettes, oversized Sora typography, soft organic textures, and Montessori-inspired product curation.

**Tagline themes:** "Dressed for every little adventure." / "Soft on skin. Kind to the planet."

---

## CONTENT FUNDAMENTALS

- **Tone:** Warm, reassuring, and quietly confident. Never shouts. Speaks to the parent, not the child.
- **Voice:** First-person plural ("We believe…") when brand-speaking. Second-person ("Your littlest…") when addressing the customer.
- **Casing:** Sentence case for body copy; Title Case for CTAs and product names; ALL CAPS (tracked wide) for overlines only.
- **Emoji:** Never used in UI. Optional in social captions only.
- **Numbers:** Always write as numerals ($34, 0–3m, 100%).
- **Product naming:** Short, poetic two-word names (Organic Onesie, Cloud Romper, Soft Bunny).
- **Vibe words:** cozy, premium, organic, gentle, crafted, intentional, Scandinavian.

---

## VISUAL FOUNDATIONS

### Colors
| Token | Hex | Use |
|---|---|---|
| `--cream` | `#FAF7F2` | Primary background |
| `--parchment` | `#F3EDE3` | Alt background, cards |
| `--sand` | `#E8DDD0` | Borders, dividers |
| `--warm-gray` | `#C4B8A8` | Tertiary text, icons |
| `--taupe` | `#8B7D6B` | Secondary text |
| `--charcoal` | `#2C2420` | Primary text, CTA bg |
| `--blush` | `#F2D9D0` | Baby girl / warm accent |
| `--sage` | `#C8D8C0` | Organic / eco accent |
| `--sky` | `#C8D8E8` | Baby boy / cool accent |
| `--lavender` | `#D8D0E8` | Soft toy accent |
| `--butter` | `#F0E8C8` | Warm toy accent |
| `--honey` | `#D4A853` | Primary brand accent, CTAs |

### Typography
- **Display / Headlines:** Sora (Google Fonts), weights 700–800, tight letter-spacing (−1px to −2px)
- **Body / UI:** Inter (Google Fonts), weights 300–600
- **Overlines:** Inter 500, ALL CAPS, letter-spacing 4px
- **Scale:** 12px → 96px (see `colors_and_type.css`)

### Backgrounds
- Solid cream/parchment for most sections
- Dark charcoal (`#2C2420`) for lifestyle/editorial bands
- Soft pastel washes for product category backgrounds
- No full-bleed photography in the base system (swap in with real assets)

### Spacing & Layout
- Max content width: 1280px, centered
- Section vertical padding: 64–100px
- Card gutter: 20–28px
- Base unit: 4px

### Corner Radii
- Small UI (tags, pills): 9999px (pill)
- Cards: 14–22px
- Hero cards: 32px
- Buttons: 9999px (pill)

### Shadows
- Cards: `0 2px 8px rgba(44,36,32,.08)`
- Hover: `0 4px 20px rgba(44,36,32,.10)`
- Elevated: `0 8px 40px rgba(44,36,32,.12)`

### Animation
- Easing: `cubic-bezier(0.16, 1, 0.3, 1)` (spring-like, fast settle)
- Duration: 150ms (fast), 250ms (base), 400ms (slow)
- Hover: translateY(−4px) + shadow upgrade on product cards
- Buttons: translateY(−2px) + deeper shadow

### Glassmorphism
Used on nav (backdrop-filter: blur(16px)) and hero badge overlays. Background: `rgba(250,247,242,0.88)`.

### Imagery
- Color palette: warm neutrals, soft pastels, desaturated lifestyle
- Style: Scandinavian flat-lay, natural light, wooden surfaces, linen textures
- Product illustrations: Minimal SVG line-drawings on pastel grounds (in `assets/products/`)

---

## ICONOGRAPHY

- **Icon library:** Lucide Icons (CDN: `unpkg.com/lucide`) — consistent 1.5px stroke, rounded caps
- **Size:** 16–24px in UI; 18px standard; 14px inline
- **Color:** matches `--taupe` at rest; `--honey` for active/accent states
- **No custom icon font** — Lucide covers all needs
- **SVG product illustrations** in `assets/products/` — 8 hand-drawn SVGs matching brand palette
- **Logo/wordmark** in `assets/brand/logo.svg` — hex-capsule bee mark + Sora wordmark

---

## File Index

```
/
├── README.md                    ← This file
├── SKILL.md                     ← Claude Code skill definition
├── colors_and_type.css          ← CSS custom properties (tokens)
├── fonts/                       ← (empty — uses Google Fonts CDN)
├── assets/
│   ├── brand/
│   │   └── logo.svg             ← Minibee wordmark + bee mark
│   ├── products/
│   │   ├── organic-onesie.svg
│   │   ├── linen-set.svg
│   │   ├── knit-cardigan.svg
│   │   ├── cloud-romper.svg
│   │   ├── merino-sweater.svg
│   │   ├── woodland-toy.svg
│   │   ├── soft-bunny.svg
│   │   └── sensory-blocks.svg
│   └── icons/                   ← (Lucide via CDN)
└── ui_kits/
    └── storefront/
        └── index.html           ← Interactive storefront prototype (Home → PLP → PDP → Cart)
```

### UI Kits

| Kit | Path | Description |
|---|---|---|
| Storefront | `ui_kits/storefront/index.html` | Full e-commerce prototype: Home, PLP (with filters), PDP (gallery, size/color picker, quantity), Cart |

---

## Further Exploration

- GitHub repo: https://github.com/yasirismail009/babystore
- Lucide icons: https://lucide.dev
- Sora typeface: https://fonts.google.com/specimen/Sora
- Inter typeface: https://fonts.google.com/specimen/Inter
- GOTS certification (referenced in copy): https://global-standard.org
