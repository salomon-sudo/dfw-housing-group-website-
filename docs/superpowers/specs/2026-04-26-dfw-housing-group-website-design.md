# DFW Housing Group — Website Design Spec

**Date:** 2026-04-26
**Project:** DFW Housing Group marketing website
**Status:** Approved

---

## 1. Overview

A marketing website for DFW Housing Group, a real estate investment firm that raises capital for residential (single-family and multifamily) properties in the Dallas–Fort Worth metro. The site's primary goals are:

1. **Lead generation** — get potential investors to contact the team or schedule a call
2. **Portfolio showcase** — demonstrate a track record of completed projects

The site does not include an investor portal or authenticated dashboard.

---

## 2. Target Audience

Both accredited and non-accredited retail investors. The design and copy must be approachable and educational while maintaining a professional, trust-building tone.

---

## 3. Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | Next.js 14 (App Router) | Fast, SEO-friendly, React-based |
| Styling | Tailwind CSS | Utility-first, consistent spacing |
| Portfolio data | JSON files in `/data` | No CMS needed; add a project by editing a file |
| Contact form | Formspree (free tier) | Form-to-email, no backend required |
| Hosting | Vercel (free tier) | Instant deploys, custom domain, HTTPS |
| Images | `/public` folder + Next.js `<Image>` | Auto-optimized |

---

## 4. Pages & Routes

| Route | Page | Purpose |
|---|---|---|
| `/` | Home | Hero, metrics bar, How It Works teaser, portfolio teaser, CTA |
| `/about` | About Us | Company story, mission, focus, values — no individual bios |
| `/how-it-works` | How It Works | 4-step investor process + FAQ strip |
| `/portfolio` | Portfolio | Filterable grid of past projects |
| `/contact` | Contact | Contact form + Schedule a Call panel |

A shared **Navbar** and **Footer** appear on every page.

---

## 5. Visual Design System

### Brand Colors

| Token | Value | Usage |
|---|---|---|
| `teal-500` | `#14b8a6` | Primary CTA, accents, step numbers, metric values |
| `teal-600` | `#0d9488` | Hover state for primary buttons |
| `teal-100` | `#f0fdfa` | Card backgrounds, step number circles |
| `teal-200` | `#99f6e4` | Borders on teal-tinted elements |
| `gray-900` | `#111827` | Hero background, footer, headings |
| `gray-800` | `#1f2937` | Hero gradient dark stop |
| `gray-700` | `#374151` | Secondary text, nav links |
| `gray-500` | `#6b7280` | Body text, labels |
| `gray-400` | `#9ca3af` | Hero subtext, metadata |
| `gray-200` | `#e5e7eb` | Borders, dividers |
| `gray-100` | `#f3f4f6` | Subtle section backgrounds |
| `slate-50` | `#f8fafc` | Alternate section background |
| `white` | `#ffffff` | Primary background |

### Typography

- **Font:** System UI stack (`-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`)
- **H1:** 56px / 800 weight / -0.02em letter-spacing / 1.15 line-height
- **H2:** 2rem (32px) / 800 weight / 1.2 line-height
- **H3 (cards):** 1.05rem / 700 weight
- **Body:** 1rem / 400 weight / 1.65–1.7 line-height
- **Small/meta:** 0.78–0.875rem / 500 weight
- **Labels:** 0.72rem / 700 weight / 2px letter-spacing / uppercase

### Spacing

- **Section vertical padding:** 100px top and bottom
- **Container horizontal padding:** 48px (desktop), 24px (mobile)
- **Card gap:** 24–28px
- **Card internal padding:** 28–36px

### Responsive Breakpoints

- **Desktop:** ≥1024px — full multi-column layouts
- **Tablet:** 640–1023px — 2-column grids, reduced padding
- **Mobile:** <640px — single-column, stacked nav (hamburger menu)

### Border Radius

- Cards: 12–14px
- Buttons: 6px
- Chips/badges: 20px (pill)
- Step number circles: 50% (circle)

### Shadows

- Cards (resting): `0 2px 12px rgba(0,0,0,0.05)`
- Cards (hover): `0 8px 28px rgba(0,0,0,0.10)`
- Navbar: `0 1px 4px rgba(0,0,0,0.06)`

---

## 6. Components

### Navbar
- Sticky, `z-index: 100`
- Logo (left) + nav links + "Get Started" CTA button (right)
- Logo source: `C:\Users\salom\Dropbox\DFW Housing Group\Website\Logo\DFW logo.jpg`
- Copy to `/public/logo.jpg` during setup
- Height: ~80px with 18px vertical padding

### Footer
- Dark background (`#111827`)
- Logo (inverted to white, CSS `filter: brightness(0) invert(1)`) on left
- Copyright text on right

### Buttons

| Variant | Style |
|---|---|
| Primary | `bg-teal-500 text-white font-bold rounded-md`, hover: `bg-teal-600` |
| Secondary (on dark bg) | `border-2 border-white/50 text-white`, hover: `bg-white/10 border-white` |
| Outline | `border-2 border-teal-500 text-teal-500`, hover: `bg-teal-500 text-white` |

All buttons: `font-size: 0.875–1rem`, `padding: 10–14px 22–32px`, `border-radius: 6px`, `font-weight: 700`

### Section Label Pattern
Every section opens with:
1. Small teal uppercase label (e.g., "HOW IT WORKS")
2. Bold H2 title
3. Optional gray subtitle (max-width ~560px, centered)

---

## 7. Page-by-Page Content Spec

### Home (`/`)

1. **Navbar** — sticky
2. **Hero** — dark gradient bg (`#0f1f2e` → `#0b3d2e`), teal radial overlay; badge chip, H1 headline, subheadline (max 580px), two CTA buttons
3. **Metrics Bar** — white bg; 4 stats with dividers: Capital Deployed, Projects Completed, Avg. Annual Return, Market Focus. Numbers at 2.5rem teal/dark, labels uppercase gray.
4. **How It Works teaser** — 3 cards (Connect → Review → Invest), `slate-50` background
5. **Portfolio teaser** — 3 project cards with photo placeholder, title, location. "View Full Portfolio →" outline button
6. **Footer**

> **Real stats from Track Record (3).xlsx — 49 completed projects:**
> - Capital Deployed: **$9M+** ($8,981,316 total purchase + rehab)
> - Projects Completed: **49+**
> - Avg ROI per Deal: **35%** (total profit ÷ total capital per project)
> - Avg Hold Time: **6 months** (179 days average)
> - Total Profit Generated: $2,835,793

### About (`/about`)

1. **Navbar**
2. **Page hero** — short dark hero with page title (reuse hero pattern at reduced height ~60px padding)
3. **Mission / Focus / Values** — 3-column card grid
4. **Company story** — 2-column layout: text block (left) + company stats block (right) showing key metrics (capital deployed, projects, market)
5. **Dark CTA banner** — "Ready to invest with us?" with "Get Started" button
6. **Footer**

> Content is company-focused only. No individual names, bios, or photos.

### How It Works (`/how-it-works`)

1. **Navbar**
2. **Page hero** — short, dark
3. **4-step process** (left column) + **FAQ accordion strip** (right column)
   - Step 1: Schedule an Intro Call
   - Step 2: Review Available Deals
   - Step 3: Sign & Fund
   - Step 4: Receive Returns
4. **FAQ items:**
   - **What is the minimum investment?** — Minimum investment amounts vary by deal. Contact us to learn about current opportunities and thresholds.
   - **Do I need to be accredited?** — No. DFW Housing Group works with both accredited and non-accredited investors. Some deals may have different eligibility requirements — our team will walk you through the details.
   - **How are returns paid out?** — Returns are distributed at project completion. You will receive regular progress updates throughout the project lifecycle, and your principal plus returns are paid out once the property is sold or refinanced.
   - **How long are projects typically?** — Most of our residential projects run 6–18 months depending on the scope — from a focused fix-and-flip to a full multifamily acquisition. We provide a projected timeline for every deal.
   - **Is my investment secure?** — All investments are backed by the underlying real estate asset. As a lender or equity partner, your capital is tied to a physical property in the DFW market. We provide full transparency on each deal's structure and risk profile before you commit.
   - **How do I get started?** — Simply reach out via our contact form or email us at info@DFWHG.com. We'll schedule a quick intro call to understand your goals and share current opportunities.
5. **CTA banner** — link to Contact
6. **Footer**

### Portfolio (`/portfolio`)

1. **Navbar**
2. **Page hero** — short, dark
3. **Filter chips** — All, Single-Family, Multifamily, Fix & Flip, Dallas, Fort Worth
4. **Project grid** — 3 columns on desktop, 2 on tablet, 1 on mobile
5. Each project card:
   - Photo (from `/public/portfolio/`)
   - Project type chip
   - Title, location, year
   - ROI badge (e.g., "+22% ROI")
6. **Footer**

> Portfolio data stored in `/data/projects.json`. Each entry: `{ id, title, type, location, year, roi, image, description }`.

### Contact (`/contact`)

1. **Navbar**
2. **Page hero** — short, dark
3. **Split layout:**
   - Left: contact form (First Name, Last Name, Email, Investor Type dropdown [Accredited / Non-Accredited], Message). Submits via Formspree to **info@DFWHG.com**.
   - Right: "Get In Touch" panel — teal-tinted card with phone and email CTA. Shows phone **(940) 222-2384** and email **info@DFWHG.com**. Buttons: `tel:9402222384` and `mailto:info@DFWHG.com`.
4. **Footer**

---

## 8. Portfolio Data Model

File: `/data/projects.json`

```json
[
  {
    "id": "proj-001",
    "title": "Single-Family Renovation",
    "type": "fix-flip",
    "location": "Dallas, TX",
    "year": 2024,
    "roi": 22,
    "image": "/portfolio/proj-001.jpg",
    "description": "Short description of the project."
  }
]
```

Filter chips map to the `type` field: `fix-flip`, `multifamily`, `single-family`.

---

## 9. Assets

| Asset | Source | Destination |
|---|---|---|
| Logo (color) | `C:\Users\salom\Dropbox\DFW Housing Group\Website\Logo\DFW logo.jpg` | `/public/logo.jpg` |
| Logo (BMP alt) | `C:\Users\salom\Dropbox\DFW Housing Group\Website\Logo\DFW logo.bmp` | Convert to PNG if needed |
| Project photos | Owner to provide | `/public/portfolio/` |

---

## 10. Deployment

- Repo: local → push to GitHub → connect to Vercel
- Custom domain: **DFWHG.com** (already owned)
- Environment variable: `NEXT_PUBLIC_FORMSPREE_ID` — Formspree form ID for contact form

---

## 11. Out of Scope

- Investor portal / authenticated dashboard
- Active deal listings (future phase)
- Blog or educational content section
- Payment processing
- CMS integration
