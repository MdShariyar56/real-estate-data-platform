# HomeSearchData

A modern, data-driven real estate intelligence web application built with **Next.js (App Router)**, **Tailwind CSS**, and **Framer Motion**. Designed with structured market metrics, responsive layouts, smooth motion (with `useReducedMotion` support), and full Light/Dark theme compatibility.

---

## Core Sections & Components

* **Navbar (`Navbar.jsx`)**: Centered `max-w-4xl` floating capsule navigation bar in normal flow (`relative`), featuring brand identity, interactive desktop mega-menus, theme toggle, quick `Explore data` CTA, and a responsive mobile/tablet drawer with overflow-safe controls.
* **ActivityTicker (`ActivityTicker.jsx`)**: Full-width (`w-full`) market intelligence ticker with live status badge, animated category filters (`All`, `Values`, `Moves`, `Rents`, `Listings`), hover/touch & manual pause controls, speed toggle (`1x` / `2x`), and area-linked chips.
* **ValueEstimator (`ValueEstimator.jsx`)**: Interactive neighborhood valuation and asking-price simulator with animated area selection, expected price corridor bar, real-time delta/verdict readout (`tabular-nums`), and nearby comparable sales breakdown.
* **LiveSky (`LiveSky.jsx`)**: Time-of-day neighborhood preview synced to local time (`Dawn`, `Midday`, `Golden hour`, `Night`), pairing a smooth SVG lighting & window-activity scene with a `00:00 – 24:00` cycle bar and an atmosphere breakdown card.
* **DataMapPreview (`DataMapPreview.jsx`)**: Interactive neighborhood matrix with `layoutId` layer switching, sorting (`Featured`, `High → Low`, `Low → High`), 5-bar relative meters, visual average comparison, and a live area inspector panel.
* **Audience (`Audience.jsx`)**: Four-column workflow cards highlighting how buyers, renters, investors, and budget planners use market numbers first, complete with hover states and direct module links.
* **FAQ (`FAQ.jsx`)**: Expandable accordion covering platform data structure, valuation benchmarks, local shortlists, and area comparison tools, including `Expand all` / `Collapse all` controls.
* **Footer (`Footer.jsx`)**: Multi-column navigation (`Discover`, `Intelligence`, `Smart Tools`), interactive platform feature cards, brand summary, and a smooth `Back to top` control.

---

## Tech Stack & Design System

* **Framework**: Next.js (App Router)
* **Styling**: Tailwind CSS with semantic surface, border, ink, muted, brand, accent, good, and warn tokens
* **Animation & Icons**: `framer-motion` (`useReducedMotion`, `layoutId`, `AnimatePresence`) and `lucide-react`

---