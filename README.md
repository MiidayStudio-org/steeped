# Steeped — Performance Cold Brew Coffee

An editorial, interactive D2C coffee brand website built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, **Three.js**, **GSAP**, and **Lenis**. Designed around a warm Swiss-editorial aesthetic with a shape-shifting 3D WebGL hero, glossy studio product showcase, slide-out cart drawer, and buttery smooth scrolling.

---

## ✨ Features

- **Interactive 3D WebGL Can Showcase (`CoffeeCan3D`):** Real-time Three.js 355 ml aluminum can with procedural condensation droplets, starburst compass badge, `Steeped` serif typography, orbiting 3D roasted coffee beans, cursor tilt, and 360° drag rotation.
- **Shape-Shifting Flavor Hero (`DialedHero`):** Full-bleed gradient backdrop and floating top-right `Buy Now` card that seamlessly shift across **Original Black** (Crimson), **Toasted Vanilla** (Cobalt Blue), and **Smooth Mocha** (Plum Burgundy).
- **Studio Tabletop Product Showcase (`ProductShowcase`):** 3-column upright `CanVisual` studio grid with contact shadows, inverted tabletop mirror reflections, `Monthly Subscription (Save 15%) / One-Time Purchase` toggle, and `Prev` / dial-tick / `Next` controls spanning all 4 SKUs (including the 3-can `Variety Pack`).
- **Slide-Out Cart Drawer (`CartDrawer` & `CartContext`):** Persistent bag state with `$60` free-shipping progress bar, quantity controls, item removal, Lenis background scroll locking, and order confirmation state.
- **Editorial Sections (`4 / 8` Grid):**
  - **Steeped for Teams (`EditorialStatement`):** Wholesale studio stocking section with parallax photography and sample-drop request form.
  - **Testimonials (`TestimonialsSection`):** 3-column flat studio review cards.
  - **FAQ (`FaqSection`):** Clean hairline accordion for cold brew, subscription, and wholesale questions.
  - **Newsletter & Monumental Footer (`EmailCtaFooter`):** Minimal email signup and full-width `Steeped` display wordmark.
- **Buttery Smooth Scrolling (`LenisProvider`):** Low-inertia Lenis (`lerp: 0.06`) synchronized directly with `gsap.ticker` and `ScrollTrigger.update`, plus smooth `#section` anchor transitions and scroll-scrubbed parallax.
- **Secret Easter Egg (`LiquidEasterEgg`):** Typing `STEEPED` or `SADNESS` anywhere on the page (or clicking the footer trigger) activates a full-screen vermilion wave unlocking promo code `STEEPED5`.
- **Custom App Icons:** Vector starburst `app/icon.svg` and `180×180` PNG `app/apple-icon.tsx`.

---

## 🛠️ Tech Stack

- **Framework:** Next.js `16.3.2` (App Router) & React `19.2.8`
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`) with `@theme` tokens
- **Typography:** `Instrument Serif` (editorial display headings & wordmarks) + `Plus Jakarta Sans` (body & micro-labels) via `next/font/google`
- **3D & Motion:** `three` (`@types/three`), `gsap` (`@gsap/react`, `ScrollTrigger`), `lenis` (`lenis/react`)
- **Icons:** `lucide-react`

---

## 📁 Active Project Structure

```text
Coffee-cafe/
├── app/
│   ├── apple-icon.tsx          # Dynamic 180x180 Apple touch icon (next/og)
│   ├── globals.css             # Tailwind v4 @theme palette & animation keyframes
│   ├── icon.svg                # Steeped starburst favicon
│   ├── layout.tsx              # Root layout, Google Fonts, CartProvider, Preloader, LenisProvider
│   └── page.tsx                # Renders CalibreHome
├── lib/
│   └── coffeeData.ts           # Flavors, hero palettes, testimonials, and FAQ data
├── components/
│   ├── cart/
│   │   ├── CartContext.tsx     # Cart state, totals, and free-shipping threshold ($60)
│   │   └── CartDrawer.tsx      # Slide-out cart drawer with Lenis scroll lock
│   ├── effects/
│   │   └── LiquidEasterEgg.tsx # Secret keyboard/click liquid promo overlay
│   ├── faq/
│   │   └── FaqSection.tsx      # Hairline FAQ accordion
│   ├── footer/
│   │   └── EmailCtaFooter.tsx  # Newsletter CTA & monumental Steeped footer
│   ├── hero/
│   │   ├── CanVisual.tsx       # Crisp upright SVG can artwork (normal & tight tabletop modes)
│   │   ├── CoffeeCan3D.tsx     # Three.js WebGL 3D can, floating beans & CanvasTexture
│   │   └── DialedHero.tsx      # Shape-shifting full-bleed hero & top-right Buy Now card
│   ├── home/
│   │   └── CalibreHome.tsx     # Main page coordinator
│   ├── loading/
│   │   └── Preloader.tsx       # GSAP intro preloader (0% -> 100%)
│   ├── nav/
│   │   └── Navbar.tsx          # Full-width transparent-to-frosted editorial navbar
│   ├── reviews/
│   │   └── TestimonialsSection.tsx
│   ├── scroll/
│   │   └── LenisProvider.tsx   # GSAP-synced Lenis smooth scroll wrapper
│   ├── shop/
│   │   └── ProductShowcase.tsx # 3-column studio tabletop showcase & carousel
│   └── statement/
│       └── EditorialStatement.tsx # Steeped for Teams & wholesale sample form
└── public/
    └── images/                 # Studio & editorial photography assets
```

---

## 🎨 Theme Tokens (`app/globals.css`)

| Token | CSS Variable | Hex | Usage |
| :--- | :--- | :--- | :--- |
| **Paper** | `--color-paper` | `#fcfcfc` | Primary editorial page background |
| **Off-White** | `--color-offwhite` | `#f2f2f2` | Quick-buy card & review card fill |
| **Warm Grey** | `--color-warmgrey` | `#e4dfdb` | Teams/FAQ soft neutral surfaces |
| **Espresso** | `--color-espresso` | `#281b13` | Primary ink & hairline borders |
| **Espresso Black** | `--color-espresso-black` | `#140e0a` | Footer surface |
| **Crimson** | `--color-crimson` | `#c10017` | Original Black accent |
| **Cobalt** | `--color-cobalt` | `#2b95c5` | Toasted Vanilla accent |
| **Mocha** | `--color-mocha` | `#671f31` | Smooth Mocha accent |
| **Vermilion** | `--color-vermilion` | `#ff4c24` | Easter egg & highlight accent |

---

## ⚙️ Getting Started

### 1. Prerequisites

- **Node.js** v18 or later (tested on Node `v24.16.0` / npm `11.13.0`)

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Typecheck, Lint & Production Build

```bash
npx tsc --noEmit
npx next build --webpack
npm run start
```

> **Note:** On Windows environments where Turbopack encounters child-process PostCSS restrictions, `npx next build --webpack` produces the full static production build cleanly.
