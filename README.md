# Jeoswap Landing Page

India's Smart Energy Ecosystem — Upgrading old technology to new Lithium Batteries, Home Energy Solutions, and BLDC Fans.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS (utility-first, custom design tokens in `globals.css`)
- **Database**: Supabase (form submissions)
- **Fonts**: Inter, Fraunces (via `next/font`)
- **Icons**: Lucide React

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Install & Run

```bash
npm install
npm run dev
```

Open [https://www.jeoswap.com](https://www.jeoswap.com) or `http://localhost:3000` locally.

### Environment Variables

Copy `.env.local.example` or create `.env.local` with:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Project Structure

```
src/
  app/                   Next.js routes & API routes
    api/forms/           Form submission endpoint (POST → Supabase)
  components/
    forms/               Form components (contact, checkout, etc.)
    layout/              Header (with mobile menu), footer, page shell
    providers/           LocationProvider (geolocation + reverse geocoding)
    sections/            Page-specific content sections (home, contact, store, etc.)
    ui/                  Shared components (PhoneInput, CityInput, GoogleTranslate, etc.)
  config/                Site config, navigation, metadata
  lib/                   Helpers (form-utils, supabase client, metadata builder)
  types/                 Shared TypeScript types
```

## Routes

| Route                          | Page                          |
|--------------------------------|-------------------------------|
| `/`                            | Homepage                      |
| `/store`                       | Products Storefront           |
| `/dealers`                     | Dealer network & applications |
| `/about`                       | About Jeoswap                 |
| `/contact`                     | Contact form                  |
| `/products/e-rickshaw-battery` | E-Rickshaw Battery            |
| `/products/two-wheeler-battery`| 2 Wheeler Battery             |
| `/products/bldc-fan`           | BLDC Fan                      |
| `/products/home-inverter`      | Home Inverter                 |

## Scripts

```bash
npm run dev       # Start dev server
npm run build     # Production build
npm run lint      # ESLint
npm run start     # Start production server
```
