# Lumièn — Home & Lifestyle Storefront

A polished, fully responsive **ecommerce storefront** built with **Angular 20**, hand-crafted **SCSS**, and a modern signals-based architecture. Built as a portfolio centerpiece to demonstrate production-quality UI design and front-end engineering.

> **Lumièn** — *"Considered objects for the modern home."* A fictional premium home & lifestyle brand.

![Angular](https://img.shields.io/badge/Angular-20-DD0031?logo=angular&logoColor=white)
![SCSS](https://img.shields.io/badge/Styling-Pure_SCSS-CC6699?logo=sass&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)

---

## ✨ Highlights

- **Editorial, high-end visual design** — warm palette, `Fraunces` display serif + `Inter`, generous whitespace, considered micro-interactions.
- **Full storefront flow** — Home → Shop (filter/sort/search) → Product detail → slide-in Cart.
- **Modern Angular 20** — 100% standalone components, **signals** for all state, `@if`/`@for` control flow, lazy-loaded routes, `inject()`.
- **Reactive cart** — `signal` + `computed` store with **localStorage persistence**, free-shipping progress bar, quantity steppers.
- **Hand-written SCSS design system** — design tokens (CSS custom properties), reusable primitives (buttons, chips, tags), no UI framework.
- **Motion** — scroll-reveal via `IntersectionObserver`, animated marquee, route **view transitions**, hover states throughout.
- **Responsive & accessible** — mobile nav drawer, off-canvas filters, keyboard focus styles, `prefers-reduced-motion` support, ARIA labels.

## 🧱 Architecture

```
src/app
├── core
│   ├── models/product.ts           # typed domain model
│   ├── data/products.ts            # mock catalogue (12 products)
│   └── services
│       ├── catalog.service.ts      # query / filter / sort / related
│       └── cart.service.ts         # signal store + localStorage
├── shared
│   ├── header/                     # sticky nav, cart badge, mobile menu
│   ├── footer/                     # newsletter, links, socials
│   ├── cart-drawer/                # slide-in cart with totals
│   ├── product-card/               # reusable card w/ quick-add
│   └── reveal.directive.ts         # scroll-into-view animation
└── pages
    ├── home/                       # hero, categories, bestsellers, editorial, testimonials
    ├── shop/                       # filterable, sortable catalogue
    ├── product/                    # gallery, options, accordions, related
    └── about/                      # brand story, values, stats
```

## 🚀 Getting started

```bash
npm install
npm start          # dev server → http://localhost:4200
npm run build      # production build → dist/lumien
```

## 🎨 Customising

- **Brand colours / type** live as tokens at the top of [`src/styles.scss`](src/styles.scss).
- **Products** are defined in [`src/app/core/data/products.ts`](src/app/core/data/products.ts) — swap names, prices, images.
- Product photography uses Unsplash CDN URLs; replace with your own assets for a real store.

---

*Built by Anil. Want a storefront like this for your brand? Let's talk.*
