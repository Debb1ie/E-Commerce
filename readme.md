# FORMA — Ecommerce & Designer Platform

> A complete React-based storefront and design toolkit for ecommerce brands and independent designers. Built entirely in hardcoded JSX — no raw HTML files, no templates.

---

## ✦ Live Features

### 🛍 Ecommerce
- Curated product grid with animated cards
- Add to cart with live badge counter in the navbar
- Slide-in cart drawer with item management and order total
- Per-product accent colors and hover states
- "✓ ADDED" confirmation feedback on each card

###  Designer Tools
- **6 built-in tool cards** — Colour Wheel, Contrast Checker, Gradient Studio, Type Pairer, Grid Composer, Shadow Forge
- **Interactive Palette Generator** — click any palette row to preview it, get live CSS `:root` variable output, copy to clipboard with one click
- Hover-activated tool cards with full color transitions

###  Navigation
- Fixed navbar with smooth-scroll to all 5 sections: Shop, Designers, Tools, Palette, Contact
- Active link tracking as you scroll
- Frosted-glass effect kicks in after 60px scroll
- Cart icon with animated bounce badge

###  Animations
| Element | Animation |
|---|---|
| Hero heading | Staggered fade-up on load |
| Hero word cycle | Rotates through DESIGN / CRAFT / CURATE / INSPIRE / SHIP every 3.2s |
| Hero background | Orbiting rings, floating dot, pulsing particles |
| Marquee ticker | Continuously scrolling category strip |
| Section reveals | Scroll-triggered fade-up via IntersectionObserver |
| Product cards | Spring-up on hover (`cubic-bezier` bounce) |
| Tool cards | Rust color flood + icon rotation on hover |
| Cart drawer | Slides in from right |
| Custom cursor | Dual-layer dot + lagging ring that morphs on interactive elements |

---

##  Getting Started

### Prerequisites

- Node.js 18+
- A React environment (Vite, Create React App, or Claude.ai artifact renderer)

### Run Locally

```bash
# Clone or copy the JSX file into your project
cp forma-ecommerce.jsx src/App.jsx

# Install dependencies (React only — no extra libraries needed)
npm install

# Start dev server
npm run dev
```

### Use as a Claude Artifact

Paste the contents of `forma-ecommerce.jsx` directly into a Claude artifact window. It will render instantly — no build step required.

---

##  File Structure

```
forma-ecommerce.jsx   ← Single-file React app (all styles, logic, and components)
README.md             ← You are here
```

Everything lives in one `.jsx` file by design. Styles are injected via a `<style>` tag using a CSS string, and all components are co-located for portability.

---

##  Component Map

```
App
├── Cursor            — Custom dual-layer animated cursor
├── Nav               — Fixed navbar with scroll-spy and cart button
├── Hero              — Full-screen hero with animated text and orbiting shapes
├── Marquee           — Auto-scrolling category ticker
├── Shop              — Product grid section
│   └── ProductCard   — Individual card with hover, add-to-cart, and feedback state
├── Tools             — Designer toolkit grid
├── PaletteSection    — Interactive CSS palette generator
├── CartDrawer        — Slide-in cart with item list, remove, total, and checkout
└── Footer            — Links, socials, and credits
```

---

##  Design System

### Color Tokens

| Token | Hex | Usage |
|---|---|---|
| `ink` | `#0A0A0F` | Primary dark background, text |
| `paper` | `#F5F0E8` | Light background, body text on dark |
| `cream` | `#EDE8DC` | Section backgrounds |
| `rust` | `#C4472A` | Primary accent, CTAs, active states |
| `gold` | `#D4A847` | Secondary accent, stats, tool icons |
| `sage` | `#4A6741` | Tertiary accent, success states |
| `slate` | `#2E3A4E` | Muted text, prices |
| `mist` | `#A8B5C2` | Subdued text, placeholders |

### Typography

| Role | Font | Source |
|---|---|---|
| Display / Headings | Playfair Display | Google Fonts |
| Mono / UI Labels | DM Mono | Google Fonts |
| Body / Descriptions | Georgia | System |

---

##  Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 18 (JSX) |
| Styling | Inline styles + injected CSS string |
| Fonts | Google Fonts (Playfair Display, DM Mono) |
| Animations | CSS keyframes + IntersectionObserver |
| State | `useState` / `useEffect` / `useRef` |
| Build | None required — works as a single artifact |

No Tailwind. No CSS modules. No external UI libraries. Pure React and CSS.

---

##  Accessibility Notes

- All interactive elements have `:hover` and `:active` states
- Color contrast follows WCAG AA guidelines for text on backgrounds
- Scroll behavior uses native `scrollIntoView` with `behavior: smooth`
- Cart count badge is visually and semantically present

---

##  Known Limitations

- Cart data is in-memory only — resets on page reload (no localStorage or backend)
- Tool cards are UI demos — no live tool logic is wired
- Palette export copies CSS text; no Figma/Sketch API integration
- Cursor animation is mouse-only (hidden on touch devices by default)

---

## 🗺 Roadmap Ideas

- [ ] Connect to a real product API (Shopify Storefront, Medusa, etc.)
- [ ] Persistent cart via `localStorage` or a backend
- [ ] Live colour extraction from image uploads
- [ ] WCAG contrast checker logic in the Contrast Checker tool
- [ ] Mobile responsive layout and touch-friendly interactions
- [ ] Dark / light mode toggle

---

##  License

---
