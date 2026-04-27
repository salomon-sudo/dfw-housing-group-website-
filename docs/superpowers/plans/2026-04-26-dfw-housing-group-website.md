# DFW Housing Group Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a 5-page Next.js 14 marketing website for DFW Housing Group that generates investor leads and showcases the company's residential real estate track record.

**Architecture:** Next.js 14 App Router with TypeScript and Tailwind CSS. All pages are statically generated. Portfolio data lives in `/data/projects.json` — no database or CMS. Contact form submits to Formspree. Deployed on Vercel at DFWHG.com.

**Tech Stack:** Next.js 14, TypeScript, Tailwind CSS, Formspree, Vercel

---

## File Map

```
realestate-website/
├── app/
│   ├── layout.tsx              Root layout: Navbar + Footer wrapping every page
│   ├── globals.css             Tailwind directives + global resets
│   ├── page.tsx                Home page
│   ├── about/page.tsx          About page
│   ├── how-it-works/page.tsx   How It Works page
│   ├── portfolio/page.tsx      Portfolio page (client component for filter state)
│   └── contact/page.tsx        Contact page
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          Sticky navbar: logo, nav links, CTA button, hamburger
│   │   └── Footer.tsx          Dark footer: inverted logo + copyright
│   ├── ui/
│   │   ├── Button.tsx          Primary / Secondary / Outline button variants
│   │   ├── PageHero.tsx        Short dark hero reused on inner pages
│   │   └── SectionHeader.tsx   Teal label + H2 + optional subtitle
│   ├── home/
│   │   ├── HeroSection.tsx     Full homepage hero with badge, headline, CTAs
│   │   ├── MetricsBar.tsx      4-stat bar: $10M+, 50+, 40%+, 5mo
│   │   ├── HowItWorksTeaser.tsx 3-card process teaser
│   │   └── PortfolioTeaser.tsx  3-card portfolio preview strip
│   ├── portfolio/
│   │   ├── PortfolioCard.tsx   Single project card: image, type chip, title, ROI
│   │   └── PortfolioGrid.tsx   Filter chips + responsive project grid
│   └── contact/
│       └── ContactForm.tsx     Controlled form + Formspree submission
├── data/
│   └── projects.json           Portfolio project records
├── lib/
│   └── portfolio.ts            filterProjects() — pure function, unit tested
├── types/
│   └── project.ts              Project and ProjectType TypeScript types
├── __tests__/
│   ├── lib/portfolio.test.ts
│   └── components/ContactForm.test.tsx
└── public/
    ├── logo.jpg                Copied from Dropbox
    └── portfolio/              Project photos (added manually by owner)
```

---

## Task 1: Project Setup

**Files:**
- Remove: `package.json`, `bun.lockb`, `node_modules/` (created by bun for xlsx scripts)
- Remove: `calc-stats.js`, `read-xlsx.js`, `inject-logo.js` (utility scripts, not part of the app)
- Create: full Next.js 14 project scaffold

- [ ] **Step 1: Clean up the temporary files**

```bash
cd C:/Users/salom/Documents/realestate-website
rm -f package.json bun.lockb calc-stats.js read-xlsx.js inject-logo.js
rm -rf node_modules
```

- [ ] **Step 2: Scaffold Next.js 14 project in the existing directory**

```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --no-src-dir --import-alias "@/*" --yes
```

Expected output ends with: `Success! Created ... at C:\Users\salom\Documents\realestate-website`

If prompted about existing files, choose to overwrite.

- [ ] **Step 3: Copy the logo to public/**

```bash
cp "C:/Users/salom/Dropbox/DFW Housing Group/Website/Logo/DFW logo.jpg" public/logo.jpg
```

- [ ] **Step 4: Create the portfolio photos placeholder directory**

```bash
mkdir -p public/portfolio
```

- [ ] **Step 5: Verify the dev server runs**

```bash
npm run dev
```

Open http://localhost:3000 — should show the default Next.js welcome page.
Stop the server with Ctrl+C.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: scaffold Next.js 14 project with Tailwind"
```

---

## Task 2: TypeScript Types & Portfolio Data

**Files:**
- Create: `types/project.ts`
- Create: `data/projects.json`

- [ ] **Step 1: Create the Project type**

Create `types/project.ts`:

```typescript
export type ProjectType = 'fix-flip' | 'multifamily' | 'single-family';

export interface Project {
  id: string;
  title: string;
  type: ProjectType;
  location: string;
  year: number;
  roi: number;
  image: string;
  description: string;
}
```

- [ ] **Step 2: Create the portfolio data file**

Create `data/projects.json`:

```json
[
  {
    "id": "proj-001",
    "title": "Single-Family Renovation",
    "type": "fix-flip",
    "location": "Dallas, TX",
    "year": 2024,
    "roi": 35,
    "image": "/portfolio/placeholder.jpg",
    "description": "Full renovation of a single-family home in Dallas, delivered on time and on budget."
  },
  {
    "id": "proj-002",
    "title": "Multifamily Acquisition",
    "type": "multifamily",
    "location": "Fort Worth, TX",
    "year": 2024,
    "roi": 28,
    "image": "/portfolio/placeholder.jpg",
    "description": "Acquisition and stabilization of a 4-unit multifamily property in Fort Worth."
  },
  {
    "id": "proj-003",
    "title": "Fix & Flip — Brockbank Dr",
    "type": "fix-flip",
    "location": "Dallas, TX",
    "year": 2023,
    "roi": 51,
    "image": "/portfolio/placeholder.jpg",
    "description": "Strategic purchase below market value with targeted cosmetic improvements."
  },
  {
    "id": "proj-004",
    "title": "Single-Family — Cedar Hill",
    "type": "single-family",
    "location": "Cedar Hill, TX",
    "year": 2023,
    "roi": 72,
    "image": "/portfolio/placeholder.jpg",
    "description": "High-ROI single-family rehab completed in under 60 days."
  },
  {
    "id": "proj-005",
    "title": "Multifamily Airbnb Conversion",
    "type": "multifamily",
    "location": "Euless, TX",
    "year": 2023,
    "roi": 56,
    "image": "/portfolio/placeholder.jpg",
    "description": "Converted a residential property into a high-performing short-term rental asset."
  },
  {
    "id": "proj-006",
    "title": "Fix & Flip — Denton",
    "type": "fix-flip",
    "location": "Denton, TX",
    "year": 2022,
    "roi": 42,
    "image": "/portfolio/placeholder.jpg",
    "description": "Full gut renovation in a high-demand Denton neighborhood."
  }
]
```

- [ ] **Step 3: Commit**

```bash
git add types/ data/
git commit -m "feat: add Project types and portfolio seed data"
```

---

## Task 3: Portfolio Filter Logic (TDD)

**Files:**
- Create: `lib/portfolio.ts`
- Create: `__tests__/lib/portfolio.test.ts`

- [ ] **Step 1: Install Jest and React Testing Library**

```bash
npm install --save-dev jest jest-environment-jsdom @testing-library/react @testing-library/jest-dom @types/jest ts-jest
```

- [ ] **Step 2: Configure Jest**

Create `jest.config.ts`:

```typescript
import type { Config } from 'jest';
const config: Config = {
  testEnvironment: 'jsdom',
  transform: { '^.+\\.tsx?$': ['ts-jest', { tsconfig: { jsx: 'react-jsx' } }] },
  moduleNameMapper: { '^@/(.*)$': '<rootDir>/$1' },
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
};
export default config;
```

Create `jest.setup.ts`:

```typescript
import '@testing-library/jest-dom';
```

Add to `package.json` scripts:

```json
"test": "jest",
"test:watch": "jest --watch"
```

- [ ] **Step 3: Write the failing tests**

Create `__tests__/lib/portfolio.test.ts`:

```typescript
import { filterProjects } from '@/lib/portfolio';
import type { Project } from '@/types/project';

const projects: Project[] = [
  { id: '1', title: 'A', type: 'fix-flip',      location: 'Dallas, TX',    year: 2024, roi: 30, image: '', description: '' },
  { id: '2', title: 'B', type: 'multifamily',   location: 'Fort Worth, TX', year: 2024, roi: 25, image: '', description: '' },
  { id: '3', title: 'C', type: 'single-family', location: 'Denton, TX',     year: 2023, roi: 40, image: '', description: '' },
  { id: '4', title: 'D', type: 'fix-flip',      location: 'Dallas, TX',    year: 2023, roi: 50, image: '', description: '' },
];

describe('filterProjects', () => {
  it('returns all projects when filter is "all"', () => {
    expect(filterProjects(projects, 'all')).toHaveLength(4);
  });

  it('returns only fix-flip projects', () => {
    const result = filterProjects(projects, 'fix-flip');
    expect(result).toHaveLength(2);
    expect(result.every(p => p.type === 'fix-flip')).toBe(true);
  });

  it('returns only multifamily projects', () => {
    const result = filterProjects(projects, 'multifamily');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('2');
  });

  it('returns only single-family projects', () => {
    const result = filterProjects(projects, 'single-family');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('3');
  });

  it('returns empty array if no projects match filter', () => {
    expect(filterProjects([], 'fix-flip')).toEqual([]);
  });
});
```

- [ ] **Step 4: Run tests — expect FAIL**

```bash
npm test -- --testPathPattern=portfolio
```

Expected: FAIL — `Cannot find module '@/lib/portfolio'`

- [ ] **Step 5: Implement filterProjects**

Create `lib/portfolio.ts`:

```typescript
import type { Project, ProjectType } from '@/types/project';

export type FilterValue = ProjectType | 'all';

export function filterProjects(projects: Project[], filter: FilterValue): Project[] {
  if (filter === 'all') return projects;
  return projects.filter(p => p.type === filter);
}
```

- [ ] **Step 6: Run tests — expect PASS**

```bash
npm test -- --testPathPattern=portfolio
```

Expected: PASS — 5 tests passed

- [ ] **Step 7: Commit**

```bash
git add lib/ __tests__/ jest.config.ts jest.setup.ts
git commit -m "feat: add portfolio filter logic with tests"
```

---

## Task 4: Shared UI Primitives

**Files:**
- Create: `components/ui/Button.tsx`
- Create: `components/ui/SectionHeader.tsx`
- Create: `components/ui/PageHero.tsx`

- [ ] **Step 1: Create Button component**

Create `components/ui/Button.tsx`:

```typescript
import Link from 'next/link';

type Variant = 'primary' | 'secondary' | 'outline';

interface ButtonProps {
  variant?: Variant;
  href?: string;
  children: React.ReactNode;
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-teal-500 text-white hover:bg-teal-600',
  secondary:
    'border-2 border-white/50 text-white hover:bg-white/10 hover:border-white',
  outline:
    'border-2 border-teal-500 text-teal-500 hover:bg-teal-500 hover:text-white',
};

const base =
  'inline-block font-bold rounded-md transition-colors duration-200 text-sm px-6 py-3 cursor-pointer';

export default function Button({
  variant = 'primary',
  href,
  children,
  className = '',
  type = 'button',
  disabled = false,
}: ButtonProps) {
  const classes = `${base} ${variantClasses[variant]} ${className}`;
  if (href) {
    return <Link href={href} className={classes}>{children}</Link>;
  }
  return (
    <button type={type} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}
```

- [ ] **Step 2: Create SectionHeader component**

Create `components/ui/SectionHeader.tsx`:

```typescript
interface SectionHeaderProps {
  label: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}

export default function SectionHeader({
  label,
  title,
  subtitle,
  center = true,
}: SectionHeaderProps) {
  return (
    <div className={center ? 'text-center' : ''}>
      <p className="text-teal-500 text-xs font-bold tracking-[2px] uppercase mb-3">
        {label}
      </p>
      <h2 className="text-gray-900 text-3xl font-extrabold leading-tight mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className={`text-gray-500 text-base leading-relaxed ${center ? 'max-w-xl mx-auto' : 'max-w-xl'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
```

- [ ] **Step 3: Create PageHero component**

Create `components/ui/PageHero.tsx`:

```typescript
interface PageHeroProps {
  title: string;
  subtitle?: string;
}

export default function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <section className="bg-gradient-to-br from-gray-900 to-gray-800 py-16 px-6 lg:px-12 text-center">
      <h1 className="text-white text-4xl font-extrabold leading-tight tracking-tight">
        {title}
      </h1>
      {subtitle && (
        <p className="text-gray-400 text-lg mt-4 max-w-xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </section>
  );
}
```

- [ ] **Step 4: Commit**

```bash
git add components/ui/
git commit -m "feat: add Button, SectionHeader, PageHero UI primitives"
```

---

## Task 5: Navbar Component

**Files:**
- Create: `components/layout/Navbar.tsx`

- [ ] **Step 1: Create Navbar**

Create `components/layout/Navbar.tsx`:

```typescript
'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Button from '@/components/ui/Button';

const links = [
  { href: '/about', label: 'About' },
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 lg:px-12 flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0">
          <Image
            src="/logo.jpg"
            alt="DFW Housing Group"
            width={160}
            height={44}
            className="h-11 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-gray-700 hover:text-teal-500 transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <Button href="/contact" variant="primary" className="text-sm px-5 py-2.5">
            Get Started
          </Button>
        </div>

        {/* Hamburger (mobile) */}
        <button
          className="md:hidden p-2 text-gray-700"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <div className="w-6 h-0.5 bg-current mb-1.5 transition-all" />
          <div className="w-6 h-0.5 bg-current mb-1.5 transition-all" />
          <div className="w-6 h-0.5 bg-current transition-all" />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-200 px-6 py-4 flex flex-col gap-4">
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-gray-700"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <Button href="/contact" variant="primary" className="text-sm w-full text-center">
            Get Started
          </Button>
        </div>
      )}
    </nav>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/layout/Navbar.tsx
git commit -m "feat: add sticky Navbar with mobile hamburger menu"
```

---

## Task 6: Footer Component

**Files:**
- Create: `components/layout/Footer.tsx`

- [ ] **Step 1: Create Footer**

Create `components/layout/Footer.tsx`:

```typescript
import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 py-8 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link href="/">
          <Image
            src="/logo.jpg"
            alt="DFW Housing Group"
            width={140}
            height={38}
            className="h-9 w-auto object-contain brightness-0 invert"
          />
        </Link>
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} DFW Housing Group. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/layout/Footer.tsx
git commit -m "feat: add Footer with inverted logo"
```

---

## Task 7: Root Layout & Global Styles

**Files:**
- Modify: `app/globals.css`
- Modify: `app/layout.tsx`

- [ ] **Step 1: Update globals.css**

Replace the contents of `app/globals.css` with:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  body {
    @apply text-gray-900 bg-white;
  }
}
```

- [ ] **Step 2: Update root layout**

Replace `app/layout.tsx` with:

```typescript
import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'DFW Housing Group — Real Estate Investment',
  description:
    'DFW Housing Group connects accredited and retail investors to residential real estate opportunities in the Dallas–Fort Worth market.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
```

- [ ] **Step 3: Start dev server and verify Navbar + Footer appear**

```bash
npm run dev
```

Open http://localhost:3000 — Navbar (with logo) and Footer should appear on the default page. Stop with Ctrl+C.

- [ ] **Step 4: Commit**

```bash
git add app/globals.css app/layout.tsx
git commit -m "feat: wire Navbar and Footer into root layout"
```

---

## Task 8: Home Page — Hero & Metrics Bar

**Files:**
- Create: `components/home/HeroSection.tsx`
- Create: `components/home/MetricsBar.tsx`

- [ ] **Step 1: Create HeroSection**

Create `components/home/HeroSection.tsx`:

```typescript
import Button from '@/components/ui/Button';

export default function HeroSection() {
  return (
    <section
      className="relative overflow-hidden py-36 px-6 lg:px-12 text-center"
      style={{
        background: 'linear-gradient(160deg, #0f1f2e 0%, #0d2137 40%, #0b3d2e 100%)',
      }}
    >
      {/* Radial teal overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 60% 0%, rgba(20,184,166,0.18) 0%, transparent 65%)',
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        {/* Badge */}
        <span className="inline-block bg-teal-500/15 text-teal-300 text-xs font-bold px-4 py-1.5 rounded-full border border-teal-500/30 tracking-widest uppercase mb-7">
          Dallas · Fort Worth Real Estate
        </span>

        {/* Headline */}
        <h1
          className="text-white font-extrabold leading-tight mb-7"
          style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', letterSpacing: '-0.02em' }}
        >
          Invest in{' '}
          <span className="text-teal-400">Residential Real Estate</span>
          <br />
          Across the DFW Market
        </h1>

        {/* Subheadline */}
        <p className="text-gray-400 text-lg leading-relaxed mb-11 max-w-[580px] mx-auto">
          DFW Housing Group connects accredited and retail investors to
          high-quality residential opportunities in one of the fastest-growing
          metros in the United States.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button href="/contact" variant="primary" className="text-base px-8 py-3.5">
            Invest With Us
          </Button>
          <Button href="/portfolio" variant="secondary" className="text-base px-8 py-3.5">
            See Our Portfolio
          </Button>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Create MetricsBar**

Create `components/home/MetricsBar.tsx`:

```typescript
const metrics = [
  { value: '$10M+', label: 'Capital Deployed',   highlight: true  },
  { value: '50+',   label: 'Projects Completed', highlight: false },
  { value: '40%+',  label: 'Avg. ROI Per Deal',  highlight: true  },
  { value: '5 mo',  label: 'Avg. Hold Time',     highlight: false },
];

export default function MetricsBar() {
  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4">
        {metrics.map((m, i) => (
          <div
            key={m.label}
            className={`text-center py-10 px-6 ${
              i < metrics.length - 1 ? 'border-r border-gray-200' : ''
            }`}
          >
            <p
              className={`text-4xl font-extrabold tracking-tight leading-none mb-2 ${
                m.highlight ? 'text-teal-500' : 'text-gray-900'
              }`}
            >
              {m.value}
            </p>
            <p className="text-gray-500 text-xs font-medium uppercase tracking-widest">
              {m.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add components/home/HeroSection.tsx components/home/MetricsBar.tsx
git commit -m "feat: add homepage Hero and MetricsBar components"
```

---

## Task 9: Home Page — How It Works Teaser, Portfolio Teaser & Full Assembly

**Files:**
- Create: `components/home/HowItWorksTeaser.tsx`
- Create: `components/home/PortfolioTeaser.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Create PortfolioCard** *(must exist before PortfolioTeaser imports it)*

Create `components/portfolio/PortfolioCard.tsx`:

```typescript
import Image from 'next/image';
import type { Project } from '@/types/project';

const typeLabels: Record<string, string> = {
  'fix-flip': 'Fix & Flip',
  'multifamily': 'Multifamily',
  'single-family': 'Single-Family',
};

interface PortfolioCardProps {
  project: Project;
}

export default function PortfolioCard({ project }: PortfolioCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-200">
      <div className="relative h-48 bg-gradient-to-br from-teal-500 to-teal-700">
        {project.image && project.image !== '/portfolio/placeholder.jpg' && (
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
          />
        )}
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="bg-gray-900 text-teal-400 text-xs font-semibold px-2.5 py-1 rounded">
            {typeLabels[project.type] ?? project.type}
          </span>
          <span className="text-teal-500 text-sm font-bold">+{project.roi}% ROI</span>
        </div>
        <h3 className="text-gray-900 font-bold text-base mb-1">{project.title}</h3>
        <p className="text-gray-400 text-xs">{project.location} · {project.year}</p>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Create HowItWorksTeaser**

Create `components/home/HowItWorksTeaser.tsx`:

```typescript
import Link from 'next/link';
import SectionHeader from '@/components/ui/SectionHeader';

const steps = [
  {
    num: '1',
    title: 'Connect With Us',
    body: 'Schedule a call to discuss your investment goals, timeline, and how much capital you're looking to deploy.',
  },
  {
    num: '2',
    title: 'Review Opportunities',
    body: 'We share active residential deals in the DFW market — each with full financial projections and property details.',
  },
  {
    num: '3',
    title: 'Invest & Earn',
    body: 'Commit your capital and receive regular updates. Returns are distributed at project completion.',
  },
];

export default function HowItWorksTeaser() {
  return (
    <section className="bg-slate-50 py-24 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="How It Works"
          title="Simple, Transparent Process"
          subtitle="From your first conversation to your first return — here's how we work together."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mt-14">
          {steps.map(s => (
            <div
              key={s.num}
              className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-200"
            >
              <div className="w-12 h-12 rounded-full bg-teal-50 border-2 border-teal-200 flex items-center justify-center text-teal-500 font-extrabold text-lg mb-5">
                {s.num}
              </div>
              <h3 className="text-gray-900 font-bold text-base mb-3">{s.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/how-it-works"
            className="text-teal-500 font-semibold text-sm hover:underline"
          >
            Learn more about the process →
          </Link>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Create PortfolioTeaser**

Create `components/home/PortfolioTeaser.tsx`:

```typescript
import Link from 'next/link';
import projectsData from '@/data/projects.json';
import type { Project } from '@/types/project';
import PortfolioCard from '@/components/portfolio/PortfolioCard';
import SectionHeader from '@/components/ui/SectionHeader';
import Button from '@/components/ui/Button';

const featured = (projectsData as Project[]).slice(0, 3);

export default function PortfolioTeaser() {
  return (
    <section className="bg-white py-24 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="Our Work"
          title="Recent Projects"
          subtitle="A track record built on execution, transparency, and results."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {featured.map(p => (
            <PortfolioCard key={p.id} project={p} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Button href="/portfolio" variant="outline">
            View Full Portfolio →
          </Button>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Assemble the Home page**

Replace `app/page.tsx` with:

```typescript
import HeroSection from '@/components/home/HeroSection';
import MetricsBar from '@/components/home/MetricsBar';
import HowItWorksTeaser from '@/components/home/HowItWorksTeaser';
import PortfolioTeaser from '@/components/home/PortfolioTeaser';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MetricsBar />
      <HowItWorksTeaser />
      <PortfolioTeaser />
    </>
  );
}
```

- [ ] **Step 5: Run dev server and visually verify the home page**

```bash
npm run dev
```

Open http://localhost:3000. Confirm: sticky navbar, dark hero with buttons, 4-stat metrics bar, 3 How It Works cards, 3 portfolio cards, footer. Stop with Ctrl+C.

- [ ] **Step 6: Commit**

```bash
git add components/home/ components/portfolio/PortfolioCard.tsx app/page.tsx
git commit -m "feat: complete home page with hero, metrics, HIW teaser, portfolio teaser"
```

---

## Task 10: Portfolio Page

**Files:**
- Create: `components/portfolio/PortfolioGrid.tsx`
- Create: `app/portfolio/page.tsx`

- [ ] **Step 1: Create PortfolioGrid with filter chip state**

Create `components/portfolio/PortfolioGrid.tsx`:

```typescript
'use client';
import { useState } from 'react';
import type { Project } from '@/types/project';
import { filterProjects, type FilterValue } from '@/lib/portfolio';
import PortfolioCard from './PortfolioCard';

const filters: { value: FilterValue; label: string }[] = [
  { value: 'all',           label: 'All'           },
  { value: 'fix-flip',      label: 'Fix & Flip'    },
  { value: 'multifamily',   label: 'Multifamily'   },
  { value: 'single-family', label: 'Single-Family' },
];

interface PortfolioGridProps {
  projects: Project[];
}

export default function PortfolioGrid({ projects }: PortfolioGridProps) {
  const [active, setActive] = useState<FilterValue>('all');
  const visible = filterProjects(projects, active);

  return (
    <div>
      {/* Filter chips */}
      <div className="flex flex-wrap gap-3 mb-10">
        {filters.map(f => (
          <button
            key={f.value}
            onClick={() => setActive(f.value)}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-colors duration-150 ${
              active === f.value
                ? 'bg-teal-500 border-teal-500 text-white'
                : 'bg-teal-50 border-teal-200 text-teal-700 hover:bg-teal-100'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map(p => (
          <PortfolioCard key={p.id} project={p} />
        ))}
      </div>

      {visible.length === 0 && (
        <p className="text-gray-400 text-center py-16">No projects found for this filter.</p>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Create the Portfolio page**

Create `app/portfolio/page.tsx`:

```typescript
import PageHero from '@/components/ui/PageHero';
import SectionHeader from '@/components/ui/SectionHeader';
import PortfolioGrid from '@/components/portfolio/PortfolioGrid';
import projectsData from '@/data/projects.json';
import type { Project } from '@/types/project';

export const metadata = {
  title: 'Portfolio | DFW Housing Group',
  description: 'Browse completed residential real estate projects across Dallas–Fort Worth.',
};

export default function PortfolioPage() {
  const projects = projectsData as Project[];
  return (
    <>
      <PageHero
        title="Our Portfolio"
        subtitle="50+ completed projects across the Dallas–Fort Worth metro."
      />
      <section className="py-24 px-6 lg:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            label="Past Projects"
            title="A Track Record You Can See"
            subtitle="Each project reflects our commitment to quality, execution, and investor returns."
          />
          <div className="mt-12">
            <PortfolioGrid projects={projects} />
          </div>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 3: Run dev server and verify filter chips work**

```bash
npm run dev
```

Open http://localhost:3000/portfolio. Click each filter chip — cards should update. Stop with Ctrl+C.

- [ ] **Step 4: Commit**

```bash
git add components/portfolio/PortfolioGrid.tsx app/portfolio/
git commit -m "feat: add Portfolio page with filterable project grid"
```

---

## Task 11: About Page

**Files:**
- Create: `app/about/page.tsx`

- [ ] **Step 1: Create About page**

Create `app/about/page.tsx`:

```typescript
import PageHero from '@/components/ui/PageHero';
import SectionHeader from '@/components/ui/SectionHeader';
import Button from '@/components/ui/Button';

export const metadata = {
  title: 'About | DFW Housing Group',
  description: 'Learn about DFW Housing Group — our mission, focus, and values.',
};

const pillars = [
  {
    label: 'Our Mission',
    body: 'Make residential real estate investment accessible to everyone — from first-time investors to seasoned capital allocators in the Dallas–Fort Worth market.',
  },
  {
    label: 'Our Focus',
    body: 'Single-family and multifamily residential properties across the DFW metro — one of the top-performing housing markets in the United States.',
  },
  {
    label: 'Our Values',
    body: 'Transparency, accountability, and results. We treat every dollar of investor capital with the same care we would our own.',
  },
];

const stats = [
  { value: '$10M+', label: 'Capital Deployed'   },
  { value: '50+',   label: 'Projects Completed' },
  { value: '40%+',  label: 'Avg. ROI Per Deal'  },
  { value: '5 mo',  label: 'Avg. Hold Time'     },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About DFW Housing Group"
        subtitle="A real estate investment firm built on transparency, execution, and results."
      />

      {/* Mission / Focus / Values */}
      <section className="py-24 px-6 lg:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            label="Who We Are"
            title="Built for the DFW Market"
            subtitle="DFW Housing Group was founded to connect everyday investors with real residential real estate opportunities — no gatekeeping, no minimum pedigree required."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mt-14">
            {pillars.map(p => (
              <div
                key={p.label}
                className="bg-slate-50 rounded-2xl border border-gray-200 p-8"
              >
                <p className="text-teal-500 text-xs font-bold tracking-[2px] uppercase mb-3">
                  {p.label}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company story + stats */}
      <section className="py-24 px-6 lg:px-12 bg-slate-50">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-teal-500 text-xs font-bold tracking-[2px] uppercase mb-3">
              Our Story
            </p>
            <h2 className="text-gray-900 text-3xl font-extrabold leading-tight mb-6">
              Why We Invest in DFW
            </h2>
            <p className="text-gray-600 text-base leading-relaxed mb-4">
              Dallas–Fort Worth is one of the fastest-growing metropolitan areas in the
              country. Consistent population growth, a strong job market, and a persistent
              housing shortage create ideal conditions for residential real estate investment.
            </p>
            <p className="text-gray-600 text-base leading-relaxed">
              DFW Housing Group was built to capitalize on this market — sourcing
              undervalued properties, executing precise renovations, and delivering returns
              to the investors who make it possible.
            </p>
          </div>

          {/* Stats block */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map(s => (
              <div
                key={s.label}
                className="bg-white rounded-2xl border border-gray-200 p-8 text-center shadow-sm"
              >
                <p className="text-teal-500 text-4xl font-extrabold tracking-tight mb-2">
                  {s.value}
                </p>
                <p className="text-gray-500 text-xs uppercase tracking-widest font-medium">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gray-900 py-16 px-6 lg:px-12">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-white text-2xl font-bold mb-2">
              Ready to invest with us?
            </h2>
            <p className="text-gray-400 text-sm">
              Schedule a call and let us walk you through our current opportunities.
            </p>
          </div>
          <Button href="/contact" variant="primary" className="flex-shrink-0">
            Get Started
          </Button>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Run dev server and verify**

```bash
npm run dev
```

Open http://localhost:3000/about. Confirm 3 pillar cards, story + stats grid, dark CTA banner. Stop with Ctrl+C.

- [ ] **Step 3: Commit**

```bash
git add app/about/
git commit -m "feat: add About page with mission, story, and CTA"
```

---

## Task 12: How It Works Page

**Files:**
- Create: `components/ui/Accordion.tsx`
- Create: `app/how-it-works/page.tsx`

- [ ] **Step 1: Create Accordion component**

Create `components/ui/Accordion.tsx`:

```typescript
'use client';
import { useState } from 'react';

interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
}

export default function Accordion({ items }: AccordionProps) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="divide-y divide-gray-200 border border-gray-200 rounded-xl overflow-hidden">
      {items.map((item, i) => (
        <div key={i} className="bg-white">
          <button
            className="w-full text-left px-6 py-4 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
            onClick={() => setOpen(open === i ? null : i)}
          >
            <span className="text-gray-900 font-semibold text-sm">{item.question}</span>
            <span className="text-teal-500 font-bold text-lg flex-shrink-0">
              {open === i ? '−' : '+'}
            </span>
          </button>
          {open === i && (
            <div className="px-6 pb-5">
              <p className="text-gray-500 text-sm leading-relaxed">{item.answer}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Create How It Works page**

Create `app/how-it-works/page.tsx`:

```typescript
import PageHero from '@/components/ui/PageHero';
import SectionHeader from '@/components/ui/SectionHeader';
import Accordion from '@/components/ui/Accordion';
import Button from '@/components/ui/Button';

export const metadata = {
  title: 'How It Works | DFW Housing Group',
  description: 'Learn how to invest with DFW Housing Group — from your first call to your first return.',
};

const steps = [
  {
    num: '1',
    title: 'Schedule an Intro Call',
    body: 'Tell us about your goals, investment experience, and how much you're looking to deploy. This is a no-pressure conversation.',
  },
  {
    num: '2',
    title: 'Review Available Deals',
    body: 'We share active residential opportunities — each with full projections, timelines, and a clear risk profile so you can make an informed decision.',
  },
  {
    num: '3',
    title: 'Sign & Fund',
    body: 'Complete the investment paperwork and transfer your capital. Our team handles all property acquisition, renovation management, and oversight.',
  },
  {
    num: '4',
    title: 'Receive Returns',
    body: 'Get regular project updates throughout. Once the property is sold or refinanced, your principal plus returns are distributed to you.',
  },
];

const faqs = [
  {
    question: 'What is the minimum investment?',
    answer:
      'Minimum investment amounts vary by deal. Contact us to learn about current opportunities and thresholds.',
  },
  {
    question: 'Do I need to be accredited?',
    answer:
      'No. DFW Housing Group works with both accredited and non-accredited investors. Some deals may have different eligibility requirements — our team will walk you through the details.',
  },
  {
    question: 'How are returns paid out?',
    answer:
      'Returns are distributed at project completion. You will receive regular progress updates throughout the project lifecycle, and your principal plus returns are paid out once the property is sold or refinanced.',
  },
  {
    question: 'How long are projects typically?',
    answer:
      'Most of our residential projects run 6–18 months depending on scope — from a focused fix-and-flip to a full multifamily acquisition. We provide a projected timeline for every deal.',
  },
  {
    question: 'Is my investment secure?',
    answer:
      'All investments are backed by the underlying real estate asset. As a lender or equity partner, your capital is tied to a physical property in the DFW market. We provide full transparency on each deal\'s structure and risk profile before you commit.',
  },
  {
    question: 'How do I get started?',
    answer:
      'Simply reach out via our contact form or email us at info@DFWHG.com. We\'ll schedule a quick intro call to understand your goals and share current opportunities.',
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        title="How It Works"
        subtitle="A simple, transparent process from first conversation to first return."
      />

      {/* Steps + FAQ */}
      <section className="py-24 px-6 lg:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            label="Process"
            title="How We Work With Investors"
            center={false}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-14">
            {/* Steps */}
            <div className="flex flex-col gap-8">
              {steps.map(s => (
                <div key={s.num} className="flex gap-5">
                  <div className="w-12 h-12 flex-shrink-0 rounded-full bg-teal-50 border-2 border-teal-200 flex items-center justify-center text-teal-500 font-extrabold text-lg">
                    {s.num}
                  </div>
                  <div>
                    <h3 className="text-gray-900 font-bold text-base mb-2">{s.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{s.body}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* FAQ */}
            <div>
              <p className="text-xs font-bold tracking-[2px] uppercase text-gray-400 mb-4">
                Frequently Asked Questions
              </p>
              <Accordion items={faqs} />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gray-900 py-16 px-6 lg:px-12">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-white text-2xl font-bold mb-2">Ready to take the next step?</h2>
            <p className="text-gray-400 text-sm">Reach out and we'll walk you through current opportunities.</p>
          </div>
          <Button href="/contact" variant="primary" className="flex-shrink-0">
            Contact Us
          </Button>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 3: Run dev server and verify accordion**

```bash
npm run dev
```

Open http://localhost:3000/how-it-works. Click FAQ items to confirm accordion opens/closes. Stop with Ctrl+C.

- [ ] **Step 4: Commit**

```bash
git add components/ui/Accordion.tsx app/how-it-works/
git commit -m "feat: add How It Works page with steps and FAQ accordion"
```

---

## Task 13: Contact Page with Form (TDD)

**Files:**
- Create: `components/contact/ContactForm.tsx`
- Create: `__tests__/components/ContactForm.test.tsx`
- Create: `app/contact/page.tsx`
- Create: `.env.local`

- [ ] **Step 1: Write failing test for form validation**

Create `__tests__/components/ContactForm.test.tsx`:

```typescript
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ContactForm from '@/components/contact/ContactForm';

// Prevent actual fetch calls
global.fetch = jest.fn(() =>
  Promise.resolve({ ok: true, json: () => Promise.resolve({}) })
) as jest.Mock;

describe('ContactForm', () => {
  it('renders all form fields', () => {
    render(<ContactForm />);
    expect(screen.getByPlaceholderText('First Name')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Last Name')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Email Address')).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Your message...')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /send message/i })).toBeInTheDocument();
  });

  it('shows validation errors when submitting empty form', async () => {
    render(<ContactForm />);
    fireEvent.click(screen.getByRole('button', { name: /send message/i }));
    await waitFor(() => {
      expect(screen.getByText('First name is required')).toBeInTheDocument();
      expect(screen.getByText('Email is required')).toBeInTheDocument();
    });
  });

  it('shows error for invalid email', async () => {
    render(<ContactForm />);
    fireEvent.change(screen.getByPlaceholderText('Email Address'), {
      target: { value: 'not-an-email' },
    });
    fireEvent.click(screen.getByRole('button', { name: /send message/i }));
    await waitFor(() => {
      expect(screen.getByText('Enter a valid email')).toBeInTheDocument();
    });
  });
});
```

- [ ] **Step 2: Run test — expect FAIL**

```bash
npm test -- --testPathPattern=ContactForm
```

Expected: FAIL — `Cannot find module '@/components/contact/ContactForm'`

- [ ] **Step 3: Create ContactForm component**

Create `components/contact/ContactForm.tsx`:

```typescript
'use client';
import { useState } from 'react';
import Button from '@/components/ui/Button';

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  investorType: string;
  message: string;
}

interface FormErrors {
  firstName?: string;
  email?: string;
}

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.firstName.trim()) errors.firstName = 'First name is required';
  if (!data.email.trim()) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Enter a valid email';
  }
  return errors;
}

const inputClass =
  'w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400';

export default function ContactForm() {
  const [form, setForm] = useState<FormData>({
    firstName: '', lastName: '', email: '', investorType: '', message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  function set(field: keyof FormData, value: string) {
    setForm(f => ({ ...f, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors(e => ({ ...e, [field]: undefined }));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setStatus('submitting');
    try {
      const res = await fetch(
        `https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_ID}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: `${form.firstName} ${form.lastName}`,
            email: form.email,
            investorType: form.investorType,
            message: form.message,
          }),
        }
      );
      setStatus(res.ok ? 'success' : 'error');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="bg-teal-50 border border-teal-200 rounded-xl p-8 text-center">
        <p className="text-teal-700 font-bold text-lg mb-2">Message sent!</p>
        <p className="text-teal-600 text-sm">We'll be in touch within 1 business day.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <input
            className={inputClass}
            placeholder="First Name"
            value={form.firstName}
            onChange={e => set('firstName', e.target.value)}
          />
          {errors.firstName && (
            <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>
          )}
        </div>
        <input
          className={inputClass}
          placeholder="Last Name"
          value={form.lastName}
          onChange={e => set('lastName', e.target.value)}
        />
      </div>

      <div>
        <input
          className={inputClass}
          placeholder="Email Address"
          type="email"
          value={form.email}
          onChange={e => set('email', e.target.value)}
        />
        {errors.email && (
          <p className="text-red-500 text-xs mt-1">{errors.email}</p>
        )}
      </div>

      <select
        className={inputClass}
        value={form.investorType}
        onChange={e => set('investorType', e.target.value)}
      >
        <option value="">Investor Type (select one)</option>
        <option value="accredited">Accredited Investor</option>
        <option value="non-accredited">Non-Accredited Investor</option>
        <option value="unsure">Not Sure Yet</option>
      </select>

      <textarea
        className={`${inputClass} h-32 resize-none`}
        placeholder="Your message..."
        value={form.message}
        onChange={e => set('message', e.target.value)}
      />

      {status === 'error' && (
        <p className="text-red-500 text-sm">Something went wrong. Please try again or email us directly.</p>
      )}

      <Button type="submit" variant="primary" disabled={status === 'submitting'} className="text-base py-3.5">
        {status === 'submitting' ? 'Sending…' : 'Send Message'}
      </Button>
    </form>
  );
}
```

- [ ] **Step 4: Run tests — expect PASS**

```bash
npm test -- --testPathPattern=ContactForm
```

Expected: PASS — 3 tests passed

- [ ] **Step 5: Create .env.local**

Create `.env.local`:

```
NEXT_PUBLIC_FORMSPREE_ID=your_formspree_form_id_here
```

> To get a Formspree ID: go to formspree.io, create a free account, create a new form pointed at info@DFWHG.com, and copy the form ID (looks like `xpzgkwqr`).

Add `.env.local` to `.gitignore`:

```bash
echo ".env.local" >> .gitignore
```

- [ ] **Step 6: Create Contact page**

Create `app/contact/page.tsx`:

```typescript
import PageHero from '@/components/ui/PageHero';
import ContactForm from '@/components/contact/ContactForm';

export const metadata = {
  title: 'Contact | DFW Housing Group',
  description: 'Get in touch with DFW Housing Group to learn about investment opportunities.',
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Let's Talk"
        subtitle="Tell us about your investment goals and we'll be in touch within one business day."
      />

      <section className="py-24 px-6 lg:px-12 bg-white">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form */}
          <div>
            <h2 className="text-gray-900 text-2xl font-bold mb-6">Send Us a Message</h2>
            <ContactForm />
          </div>

          {/* Get In Touch panel */}
          <div className="bg-teal-50 border border-teal-200 rounded-2xl p-8 flex flex-col justify-center">
            <p className="text-teal-500 text-xs font-bold tracking-[2px] uppercase mb-4">
              Get In Touch
            </p>
            <h3 className="text-gray-900 text-xl font-bold mb-3">Prefer to reach out directly?</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              Call or email us — we're happy to answer questions and walk you through current opportunities.
            </p>

            <a
              href="tel:9402222384"
              className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-5 py-4 mb-4 hover:border-teal-400 transition-colors"
            >
              <span className="text-teal-500 text-xl">📞</span>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider font-medium mb-0.5">Phone</p>
                <p className="text-gray-900 font-bold text-sm">(940) 222-2384</p>
              </div>
            </a>

            <a
              href="mailto:info@DFWHG.com"
              className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-5 py-4 hover:border-teal-400 transition-colors"
            >
              <span className="text-teal-500 text-xl">✉️</span>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider font-medium mb-0.5">Email</p>
                <p className="text-gray-900 font-bold text-sm">info@DFWHG.com</p>
              </div>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 7: Run all tests**

```bash
npm test
```

Expected: all tests PASS

- [ ] **Step 8: Commit**

```bash
git add components/contact/ app/contact/ .gitignore
git commit -m "feat: add Contact page with validated Formspree form"
```

---

## Task 14: Full Test Run & Final Polish

**Files:**
- Modify: `next.config.ts` (if needed for image domains)

- [ ] **Step 1: Run full test suite**

```bash
npm test
```

Expected: all tests PASS. Fix any failures before continuing.

- [ ] **Step 2: Run TypeScript check**

```bash
npx tsc --noEmit
```

Expected: no errors. Fix any type errors before continuing.

- [ ] **Step 3: Run ESLint**

```bash
npm run lint
```

Fix any lint errors before continuing.

- [ ] **Step 4: Build the project**

```bash
npm run build
```

Expected: `Route (app)` table showing all 5 routes compiled successfully. Fix any build errors.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "chore: fix type errors and lint warnings, clean build"
```

---

## Task 15: Deployment to Netlify

- [ ] **Step 1: Configure Next.js for static export**

Update `next.config.ts` to enable static export (required for Netlify's static hosting):

```typescript
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
```

- [ ] **Step 2: Add Netlify configuration**

Create `netlify.toml` at the project root:

```toml
[build]
  command = "npm run build"
  publish = "out"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

- [ ] **Step 3: Set up Formspree**

1. Go to formspree.io, create a free account
2. Create new form → set email to `info@DFWHG.com`
3. Copy the form ID (e.g., `xpzgkwqr`)
4. Create `.env.local` (already in `.gitignore`):

```
NEXT_PUBLIC_FORMSPREE_ID=your_form_id_here
```

- [ ] **Step 4: Verify static build locally**

```bash
npm run build
```

Expected: `out/` directory created with static HTML files. Check that `out/index.html`, `out/about/index.html`, etc. exist.

- [ ] **Step 5: Push repository to GitHub**

Go to github.com, create a new private repository named `dfw-housing-group-website`, then:

```bash
git remote add origin https://github.com/YOUR_USERNAME/dfw-housing-group-website.git
git push -u origin master
```

- [ ] **Step 6: Connect to Netlify**

1. Go to netlify.com and sign in to your existing account
2. Click "Add new site" → "Import an existing project"
3. Connect to GitHub → select `dfw-housing-group-website`
4. Build settings (auto-detected from `netlify.toml`):
   - Build command: `npm run build`
   - Publish directory: `out`
5. Add environment variable: `NEXT_PUBLIC_FORMSPREE_ID` = your Formspree form ID
6. Click "Deploy site"

Expected: Netlify assigns a URL like `dfw-housing-group-website.netlify.app`

- [ ] **Step 7: Connect DFWHG.com domain**

1. In Netlify: Site settings → Domain management → Add custom domain
2. Add `DFWHG.com` and `www.DFWHG.com`
3. Netlify will show DNS records. Log in to your domain registrar and update:
   - A record: `@` → Netlify's load balancer IP (shown in Netlify dashboard)
   - CNAME record: `www` → your site's Netlify subdomain (e.g., `dfw-housing-group-website.netlify.app`)
4. Wait for DNS propagation (5–30 minutes)
5. Enable HTTPS: Netlify → Domain management → HTTPS → Verify DNS → Enable

- [ ] **Step 8: Smoke test the live site**

1. Open https://DFWHG.com
2. Navigate through all 5 pages
3. Submit the contact form with a test message — verify it arrives at info@DFWHG.com
4. Check on mobile (resize browser or use Chrome DevTools)

---

## Post-Launch: Adding Real Portfolio Photos

Once the site is live, add actual project photos:

1. Copy photos to `public/portfolio/` (e.g., `proj-001.jpg`, `proj-002.jpg`)
2. Update `data/projects.json` — set each `"image"` field to `/portfolio/proj-001.jpg`
3. Run `npm run build` locally to verify images load
4. Commit and push — Vercel auto-deploys

```bash
git add public/portfolio/ data/projects.json
git commit -m "content: add real portfolio photos"
git push
```
