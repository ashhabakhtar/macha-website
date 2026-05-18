# 🍵 MACHA — Pure Ceremonial Matcha from Uji, Japan

> A premium, single-page e-commerce website for a ceremonial matcha brand — built with modern web technologies, scroll-driven animations, and a cinematic dark-green aesthetic.

---

## 🎬 Website Demo

<!-- ─────────────────────────────────────────────────────────────────────────
     GitHub supports <video> tags for .mp4 / .webm files committed to the repo.
     The recording below (assets/preview.webp) is an animated WebP walkthrough.
     ───────────────────────────────────────────────────────────────────────── -->

<div align="center">

### 🖥️ Live Walkthrough — Scroll through all 10 sections

![MACHA Website Demo](./assets/preview.webp)

> *Animated recording — shows Hero → About → History → Products → Gallery → Footer*

</div>

### 📸 Section Screenshots

<table>
  <tr>
    <td align="center">
      <strong>Gallery — 9-Image Bento Grid</strong><br/>
      <img src="./assets/screenshot_gallery.png" alt="Gallery Section" width="480"/>
    </td>
    <td align="center">
      <strong>Gallery — Bento Grid (Scrolled)</strong><br/>
      <img src="./assets/screenshot_gallery2.png" alt="Gallery Scrolled" width="480"/>
    </td>
  </tr>
  <tr>
    <td align="center" colspan="2">
      <strong>About Section — Stacked Images + Philosophy</strong><br/>
      <img src="./assets/screenshot_about.png" alt="About Section" width="600"/>
    </td>
  </tr>
</table>

> **💡 Tip for GitHub:** To embed a full `.mp4` video in the README, go to any GitHub **Issue** or **Release**, drag-and-drop your `.mp4` file, copy the generated URL (e.g. `https://github.com/user-attachments/...`), and paste it here using:
> ```html
> <video src="YOUR_GITHUB_CDN_URL" controls autoplay loop muted></video>
> ```

---

## 📋 Table of Contents

- [Overview](#overview)
- [Live Demo](#live-demo)
- [Tech Stack](#tech-stack)
  - [Frontend Framework](#frontend-framework)
  - [Styling](#styling)
  - [Animations](#animations)
  - [Typography & Fonts](#typography--fonts)
  - [Icons](#icons)
  - [Image Handling](#image-handling)
- [Backend & Data](#backend--data)
- [Database](#database)
- [Project Structure](#project-structure)
- [Page Sections](#page-sections)
- [Assets & Media](#assets--media)
- [Design System](#design-system)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Deployment](#deployment)
- [Sources & References](#sources--references)


---

## Overview

**MACHA** is a fully responsive, production-ready front-end e-commerce storefront for a premium Japanese matcha brand. It features:

- Cinematic full-screen hero with parallax scroll zoom
- Scroll-driven video playback section
- Animated timeline of matcha's 1,000-year history
- Product catalogue with a live cart drawer (add/remove/update quantity)
- Recipe cards with expandable step-by-step instructions
- Masonry reviews section
- 9-tile bento gallery with hover effects
- Blog / editorial section
- Fully responsive footer with contact form UI

---

## Live Demo

> Run locally with `npm run dev` → [http://localhost:3000](http://localhost:3000)
> Deployable to **GitHub Pages** via `npm run build` (static export configured).

---

## Tech Stack

### Frontend Framework

| Technology | Version | Role |
|---|---|---|
| **Next.js** | 16.2.6 | React framework, routing, static export, `<Image>` optimisation |
| **React** | 19.2.4 | UI component library |
| **ReactDOM** | 19.2.4 | DOM rendering |
| **TypeScript** | ^5 | Static typing across all `.tsx` / `.ts` files |

> **Why Next.js?** The App Router (`app/`) enables per-component server/client rendering, metadata SEO tags, and easy static export (`output: "export"`) for GitHub Pages deployment.

---

### Styling

| Technology | Version | Role |
|---|---|---|
| **Vanilla CSS** (`globals.css`) | — | Core design system: tokens, layout, animations, utilities |
| **TailwindCSS** | ^4 | Utility layer (imported via `@import "tailwindcss"`) |
| **@tailwindcss/postcss** | ^4 | PostCSS integration for Tailwind v4 |
| **CSS Custom Properties** | — | Design tokens (`--green-deep`, `--cream`, `--gold`, etc.) |
| **CSS Grid & Flexbox** | — | All layouts (bento gallery, timeline, product grid) |
| **Glassmorphism** | — | Cards (`backdrop-filter: blur`, semi-transparent backgrounds) |
| **CSS Animations** | — | `fadeUp`, `fadeIn`, `float`, `scrollBounce`, `shimmer` keyframes |
| **IntersectionObserver API** | — | Scroll-reveal animations on all section cards |

The design is **token-first** — all colours, spacing, and borders reference CSS variables defined in `:root`.

---

### Animations

| Technology | Version | Role |
|---|---|---|
| **GSAP** | ^3.15.0 | GreenSock Animation Platform — scroll-linked and timeline animations |
| **@gsap/react** | ^2.1.2 | React hooks integration (`useGSAP`) |
| **CSS Transitions** | — | Hover effects, drawer open/close, image scale-on-hover |
| **requestAnimationFrame** | — | Parallax scroll zoom on the Hero background (native browser API) |
| **IntersectionObserver** | — | Staggered reveal animations (all major section cards) |

**Video Section** uses native `<video>` playback rate driven by the user's scroll position (no library needed).

---

### Typography & Fonts

All fonts are loaded from **Google Fonts** via `<link>` in `app/layout.tsx`.

| Font | Weights | Used For |
|---|---|---|
| **Playfair Display** | 400, 500, 600, 700 (+ italic) | All headings (`h1`–`h4`), section titles, stat numbers |
| **Inter** | 300, 400, 500, 600 | Body text, navigation, descriptions, buttons |
| **Noto Serif JP** | 300, 400, 500 | Japanese kanji decorators (抹茶の道, 写真集, 歴史, etc.) |

> Source: [Google Fonts](https://fonts.google.com/)

---

### Icons

| Library | Version | Role |
|---|---|---|
| **lucide-react** | ^1.16.0 | SVG icon set — shopping bag, X close, chevrons, star, etc. |

> Source: [lucide.dev](https://lucide.dev/)

---

### Image Handling

| Technology | Role |
|---|---|
| **Next.js `<Image>`** | Lazy loading, automatic `width`/`height`, `fill` layout mode, `sizes` for responsive art direction |
| **`unoptimized: true`** | Required for static export (`output: "export"`) — disables server-side optimisation |
| **AI-Generated Images** | All product/gallery/lifestyle photos generated with **Google Gemini image generation** |

---

## Backend & Data

> ⚠️ **This is a pure front-end project. There is no backend server.**

All data is **hardcoded as TypeScript arrays** inside each component file:

| Data | Location | Type |
|---|---|---|
| Product catalogue | `ProductsSection.tsx` | `Product[]` — id, name, grade, weight, price, desc, img |
| Recipe list | `RecipesSection.tsx` | Array with steps, tags, difficulty, time |
| Blog articles | `BlogSection.tsx` | Array with title, excerpt, date, category, img |
| Customer reviews | `ReviewsSection.tsx` | Array with name, rating, review text |
| History timeline | `HistorySection.tsx` | Array with year, era, title, body, img |
| Gallery items | `GallerySection.tsx` | Array with img, title, subtitle, grid size |
| Cart state | `page.tsx` | React `useState` — items, quantities, open/close |

**Cart logic** is handled entirely in React state (`useState` + `useCallback`) in `app/page.tsx` and passed down as props — no Redux, no Zustand, no external state library.

---

## Database

> ❌ **No database is used in this project.**

The project is a **static front-end only** application. There is no:
- Server-side database (no PostgreSQL, MySQL, MongoDB, etc.)
- Firebase / Supabase backend
- API routes (no `app/api/` directory)
- Authentication system

**If you were to extend this to production**, the recommended stack would be:

| Need | Recommended Tool |
|---|---|
| Product / order data | Shopify Storefront API or Supabase (PostgreSQL) |
| CMS for blog/recipes | Contentful, Sanity.io, or Notion API |
| Auth | NextAuth.js + Supabase |
| Payments | Stripe |
| Deployment | Vercel (with SSR) or GitHub Pages (static) |

---

## Project Structure

```
matcha-app/
├── app/
│   ├── layout.tsx              # Root layout — fonts, metadata, <html>
│   ├── page.tsx                # Main page — cart state, section composition
│   ├── globals.css             # Design system: tokens, animations, utilities
│   └── components/
│       ├── Navbar.tsx          # Fixed nav, scroll-aware, cart icon
│       ├── HeroSection.tsx     # Parallax zoom hero + CTAs
│       ├── VideoSection.tsx    # Scroll-driven video playback
│       ├── AboutSection.tsx    # Brand story + stacked images + pillars
│       ├── HistorySection.tsx  # Alternating timeline (868 AD → Today)
│       ├── ProductsSection.tsx # Product grid + Add to Cart
│       ├── CartDrawer.tsx      # Slide-in cart with qty controls
│       ├── RecipesSection.tsx  # 3 recipe cards with expandable steps
│       ├── BlogSection.tsx     # Editorial / blog article cards
│       ├── ReviewsSection.tsx  # CSS masonry customer reviews
│       ├── GallerySection.tsx  # 9-image bento grid gallery
│       └── FooterSection.tsx   # Contact form UI + links + social
├── public/
│   ├── Firefly.jpg             # Hero background image
│   ├── mp222.mp4               # Scroll-driven video
│   └── images/
│       ├── matcha_uji_farm.png         # Uji tea farm (AI-generated)
│       ├── matcha_ceremony_woman.png   # Tea ceremony (AI-generated)
│       ├── matcha_chawan.png           # Matcha bowl (AI-generated)
│       ├── matcha_bamboo_whisk.png     # Chasen whisk (AI-generated)
│       ├── matcha_icecream.png         # Matcha dessert (AI-generated)
│       ├── matcha_garden.png           # Tea garden (AI-generated)
│       ├── matcha_powder.png           # Ceremonial powder (AI-generated)
│       ├── matcha_latte.png            # Matcha latte (AI-generated)
│       ├── matcha_lemonade.png         # Matcha lemonade (AI-generated)
│       ├── matcha_lifestyle.png        # Lifestyle shot (AI-generated)
│       ├── matcha_cake.png             # Matcha cake (AI-generated)
│       └── stone_grinding.png         # Granite mill (AI-generated)
├── next.config.ts              # Static export, trailingSlash, unoptimized images
├── tsconfig.json               # TypeScript config
├── eslint.config.mjs           # ESLint + eslint-config-next
├── postcss.config.mjs          # PostCSS with Tailwind v4 plugin
└── package.json                # All dependencies
```

---

## Page Sections

| # | Section | Component | Key Feature |
|---|---|---|---|
| 1 | **Hero** | `HeroSection.tsx` | Parallax scroll-zoom background + animated CTAs |
| 2 | **Video** | `VideoSection.tsx` | Scroll-driven video: speed linked to scroll velocity |
| 3 | **About** | `AboutSection.tsx` | Dual stacked images, brand philosophy, 4 pillar cards |
| 4 | **History** | `HistorySection.tsx` | Alternating left/right timeline, 868 AD → Today, all with images |
| 5 | **Products** | `ProductsSection.tsx` | 3-column grid, add-to-cart, grade badges |
| 6 | **Recipes** | `RecipesSection.tsx` | 3 recipe cards, expandable step lists |
| 7 | **Blog** | `BlogSection.tsx` | Editorial cards with category tags + read time |
| 8 | **Reviews** | `ReviewsSection.tsx` | CSS masonry, star ratings, verified badges |
| 9 | **Gallery** | `GallerySection.tsx` | 5-column bento grid, 9 images, hover label reveal |
| 10 | **Footer** | `FooterSection.tsx` | Contact form UI, nav links, social icons, scroll-to-top |

---

## Assets & Media

### Images
All product and lifestyle images were **AI-generated** using **Google Gemini image generation** (Gemini 3.1 Flash Image model). No stock photos were used.

| Image File | Subject | Section Used |
|---|---|---|
| `Firefly.jpg` | Lush matcha landscape | Hero background |
| `matcha_uji_farm.png` | Uji tea terraces at sunrise | Gallery hero, About top, History |
| `matcha_ceremony_woman.png` | Woman in kimono at tea ceremony | Gallery, About bottom, History |
| `matcha_chawan.png` | Whisked matcha in chawan bowl | Gallery, History (Today) |
| `matcha_bamboo_whisk.png` | Bamboo chasen in matcha | Gallery |
| `matcha_icecream.png` | Matcha ice cream dessert | Gallery, Recipes |
| `matcha_garden.png` | Tea garden close-up | Gallery, History |
| `matcha_powder.png` | Ceremonial matcha being poured | Gallery |
| `matcha_latte.png` | Iced matcha latte | Gallery, Recipes |
| `matcha_lemonade.png` | Sparkling matcha lemonade | Recipes |
| `matcha_lifestyle.png` | Lifestyle / table setting | Gallery |
| `matcha_cake.png` | Matcha pound cake | Recipes |
| `stone_grinding.png` | Granite millstone | Gallery, History |

### Video
| File | Source | Used In |
|---|---|---|
| `mp222.mp4` | Original brand footage | VideoSection — scroll-driven playback |

---

## Design System

Defined in `app/globals.css` under `:root`:

```css
--green-deep:   #0f1f0f   /* Darkest green background */
--green-dark:   #1a2e1a   /* Card / surface backgrounds */
--green-mid:    #4a7c59   /* Primary interactive green */
--green-light:  #7db87a   /* Secondary accent */
--green-bright: #a8d5a2   /* Highlight text, tags */
--cream:        #f5f0e8   /* Primary text colour */
--gold:         #c8a96e   /* Star ratings, gold badges */
--bg:           #080d08   /* Page background (section--dark) */
--bg-2:         #0d1a0d   /* Alternate section (section--dark2) */
```

**Reusable component classes:**
- `.card` — glassmorphism card (backdrop-blur + semi-transparent)
- `.card--green` — green-tinted variant for stats and floating badges
- `.btn--primary` / `.btn--outline` — pill-shaped CTA buttons
- `.tag--green` / `.tag--gold` — category and grade badges
- `.reveal` / `.reveal-left` / `.reveal-right` — scroll-triggered fade-in classes
- `.section-header` — centred eyebrow + title + subtitle block
- `.masonry` — CSS column-based masonry for reviews

---

## Getting Started

### Prerequisites
- **Node.js** ≥ 18.x
- **npm** ≥ 9.x

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/matcha-app.git
cd matcha-app

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build static export to `/out` folder |
| `npm start` | Start production server (not used for static export) |
| `npm run lint` | Run ESLint across the project |

---

## Deployment

This project is configured for **GitHub Pages** static export.

```bash
# Build static files into /out
npm run build

# Deploy the /out folder to GitHub Pages
# (use GitHub Actions or gh-pages npm package)
```

**`next.config.ts` settings for static export:**
```ts
output: "export"       // Generates static HTML/CSS/JS
trailingSlash: true    // Required for GitHub Pages routing
images: { unoptimized: true }  // No server needed for <Image>
basePath: ""           // Set to "/repo-name" for non-root deployments
```

---

## Sources & References

### Frameworks & Libraries
| Source | URL |
|---|---|
| Next.js Documentation | https://nextjs.org/docs |
| React Documentation | https://react.dev |
| TypeScript Handbook | https://www.typescriptlang.org/docs |
| TailwindCSS v4 Docs | https://tailwindcss.com/docs |
| GSAP Documentation | https://gsap.com/docs/v3 |
| @gsap/react | https://gsap.com/resources/React |
| Lucide Icons | https://lucide.dev |

### Fonts
| Font | Source |
|---|---|
| Playfair Display | https://fonts.google.com/specimen/Playfair+Display |
| Inter | https://fonts.google.com/specimen/Inter |
| Noto Serif JP | https://fonts.google.com/noto/specimen/Noto+Serif+JP |

### Images
| Tool | URL |
|---|---|
| Google Gemini Image Generation | https://gemini.google.com |
| Next.js Image Component | https://nextjs.org/docs/app/api-reference/components/image |

### Browser APIs Used
| API | MDN Reference |
|---|---|
| IntersectionObserver | https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API |
| requestAnimationFrame | https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame |
| CSS Custom Properties | https://developer.mozilla.org/en-US/docs/Web/CSS/--* |
| CSS Grid | https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout |
| backdrop-filter | https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter |

### Design Inspiration
| Inspiration | Reference |
|---|---|
| Japanese minimalism | Traditional Chado (茶道) aesthetics |
| Glassmorphism | https://css.glass |
| Bento grid layouts | Apple product pages, Vercel design language |
| Dark premium e-commerce | Cha Ling, Ippodo Tea Co., Matchaful |

---

## License

This project is for **educational and portfolio purposes** only. Brand name "MACHA," all copy, and AI-generated images are fictional and not affiliated with any real company.

---

<div align="center">
  <p>Built with ❤️ and 🍵 matcha</p>
  <p><strong>MACHA</strong> · 茶 · Since 868 AD</p>
</div>
