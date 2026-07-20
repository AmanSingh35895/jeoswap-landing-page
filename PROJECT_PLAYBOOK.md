# Jeoswap Project Playbook

## Purpose
This file is the working reference for the `jeoswap-landing-page` project.

Use it to keep the build consistent as the website expands. The project is built with:

- **Next.js 16** App Router (Turbopack)
- **React 19**
- **TypeScript** (ES2022 target)
- **Tailwind CSS** (primary styling engine, custom design tokens)
- **Supabase** (form submissions database)
- **Lucide React** (icons)

> **Note:** `@gluestack-ui/themed` is installed but **not actively used** in the current forms or components. All UI is Tailwind-native to avoid style injection conflicts. If Gluestack is reintroduced in the future, use CSS module scoping to prevent collisions with Tailwind.

## Current Route Map

- `/` — Homepage
- `/solutions` — Solutions overview
- `/find-station` — Station finder
- `/technology` — Technology platform
- `/company` — About Jeoswap
- `/media` — Press & newsletter
- `/contact` — Contact form
- `/partners` — Partner application
- `/careers` — Careers page
- `/early-access` — Early access waitlist
- `/resources` — Resources
- `/legal` — Privacy, Terms, Cookies
- `/platform` — Platform overview

## Project Structure

```text
src/
  app/                   Next.js routes and app-level files
    api/forms/           POST endpoint → validates → inserts into Supabase
  components/
    forms/               Form components (5 forms, all with inline validation)
    layout/              Header (mobile + desktop), footer, page shell
    providers/           LocationProvider (geolocation + reverse geocoding context)
    sections/            Page-specific content sections organized by route
    ui/                  Shared reusable components:
                           - ButtonLink, Container, EyebrowPill
                           - PhoneInput (country selector + search)
                           - CityInput (location-aware autocomplete)
                           - HeroSection (unified hero layout for 5+ pages)
  config/                Site config, navigation, metadata inputs
  data/                  Static content objects per page
  hooks/                 Client-side hooks (useHasMounted)
  lib/                   Helpers (form-utils, supabase client, site-metadata)
  types/                 Shared TypeScript types

public/
  images/                Page assets, exports, illustrations
  icons/                 Project-specific icons or SVG assets
```

## Core Architecture

### Form Submission Pipeline

```
Form Component → submitForm() → POST /api/forms → validateFormPayload() → convertCamelToSnake() → Supabase INSERT → form_submissions table
```

All 5 forms (contact, early-access, partner, newsletter, coming-soon) flow through this single pipeline. Field names are camelCase in the frontend and auto-converted to snake_case for the database.

### Inline Validation Pattern

Complex forms use a consistent pattern:
1. `fieldErrors` state tracks per-field error messages
2. `touched` state tracks which fields the user has interacted with
3. Validation runs **on blur** (single field) and **on submit** (all fields)
4. Invalid fields get red border + ring highlighting
5. Error messages appear with an `AlertCircle` icon below the field
6. Errors auto-clear when the input becomes valid

### Location System

- `LocationProvider` wraps the entire app (in `layout.tsx`)
- Auto-requests geolocation 1.5 seconds after page load
- Reverse geocodes coordinates via OpenStreetMap Nominatim API
- Exposes `city`, `region`, `country` via React Context
- `CityInput` component consumes this context to show the detected city at the top of suggestions

### Mobile Navigation

- Desktop: horizontal nav bar with hover dropdown for Company submenu
- Mobile (< 768px): hamburger button → full-screen overlay menu
- Company submenu expands inline with animated chevron
- "Get Early Access" CTA pinned at the bottom
- Body scroll lock + auto-close on route change

### HeroSection Component

A unified hero layout component used by 5 pages (Careers, Company, Technology, Partners, Early Access). Props include:
- `eyebrow` / `badge` — top pill label
- `title` / `description` — main copy
- `ctas` — action buttons
- `image` / `rightContent` — right column content
- `theme` — light or dark mode

## Scalability Rules

### 1. Keep pages thin
Each route file in `src/app/.../page.tsx` should compose sections and metadata, not hold UI logic.

### 2. Move repeated UI into shared components
- `src/components/ui` — low-level reusable blocks
- `src/components/layout` — shells and page framing
- `src/components/sections` — reusable marketing sections

### 3. Keep content separate from structure
- `src/data` — page content (copy, stats, lists)
- `src/config` — cross-site navigation and configuration

### 4. Use the Tailwind-native pattern
All new components should follow the Tailwind-native approach demonstrated in `PhoneInput` and `CityInput`. Avoid mixing CSS-in-JS libraries with Tailwind.

### 5. Reuse metadata helpers
Every page should export metadata using `buildMetadata()` from `src/lib/site-metadata.ts`.

## Design System

- **Typography**: Inter (body), Public Sans (secondary)
- **Colors**: Soft light surfaces, dark hero/CTA emphasis, green (#006e2d) mobility-tech accent
- **Layout**: Rounded cards (rounded-xl/2xl/3xl), large CTAs, glassmorphism for overlays
- **Design Tokens**: Custom properties defined in `globals.css` (surface-container-low, outline-variant, secondary-container, etc.)

## Recommended Build Workflow

When building a new page:

1. Create the route at `src/app/<route>/page.tsx`
2. Create page-specific sections in `src/components/sections/<route>/`
3. Move copy, stats, and labels into `src/data/<route>.ts`
4. Use `HeroSection` for the hero block
5. Add any new shared components to `src/components/ui`
6. Verify with `npm run lint` and `npm run build`

## Technical Checklist

Before considering a page complete:

- [ ] Route renders correctly at desktop and mobile
- [ ] Header/footer links work
- [ ] Page metadata is set via `buildMetadata()`
- [ ] Mobile spacing and layout verified (375px+)
- [ ] No horizontal overflow
- [ ] Remote images configured in `next.config.ts` if used
- [ ] Lint passes
- [ ] Build passes

## Maintenance Note

Update this file whenever one of these changes:

- Route structure
- Layout architecture
- Design system direction
- Form submission pipeline
- Component library additions
- Major dependencies
