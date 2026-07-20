# Deployment Guide

## Environment Variables

Before deploying, ensure these variables are set in your deployment environment:

### Supabase (Required)
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

These are already in `.env.local` for development.

## Vercel Deployment

### Step 1: Connect GitHub
1. Go to [vercel.com](https://vercel.com)
2. Sign in or create an account
3. Click "Import Project"
4. Select "Import Git Repository"
5. Connect your GitHub account and select the `jeoswap-landing-page` repository

### Step 2: Configure Project
1. Framework: **Next.js** (should auto-detect)
2. Root Directory: `./` (or blank)
3. Build Command: `npm run build` (auto-detected)
4. Output Directory: `.next` (auto-detected)

### Step 3: Add Environment Variables
In Vercel dashboard:
- Go to **Settings > Environment Variables**
- Add both `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- Set them for **Production**, **Preview**, and **Development** as needed

### Step 4: Deploy
Click **Deploy** and wait for the build to complete.

### Step 5: GitHub Actions Setup (Optional)
If you want automatic deploys on push to `main`:

1. In GitHub repository settings, go to **Secrets and variables > Actions**
2. Add these secrets:
   - `VERCEL_TOKEN`: [Get from Vercel settings](https://vercel.com/account/tokens)
   - `VERCEL_ORG_ID`: Your Vercel organization ID
   - `VERCEL_PROJECT_ID`: Found in your project's `vercel.json` or dashboard

3. Push to `main` and the GitHub Actions workflow will deploy automatically

## Production Checklist

- [x] Build passes locally (`npm run build`)
- [x] Lint passes (`npm run lint`)
- [x] All 14 routes render correctly
- [x] 404 page configured
- [x] Forms submit to Supabase (contact, early-access, partner, newsletter, coming-soon)
- [x] Inline field validation working on all complex forms
- [x] PhoneInput with country search functional
- [x] CityInput with geolocation detection functional
- [x] Mobile hamburger navigation working
- [x] No horizontal overflow at 375px+
- [x] Environment variables configured

## Post-Deployment

1. Test all form submissions in production
2. Verify Supabase `form_submissions` table receives data
3. Check phone country codes render correctly
4. Test geolocation prompt and city suggestions
5. Test mobile navigation on real devices (iOS Safari, Android Chrome)
6. Monitor for errors in Vercel dashboard

## External Services

| Service | Purpose | Dashboard |
|---------|---------|-----------|
| Supabase | Form submissions DB | [supabase.com/dashboard](https://supabase.com/dashboard) |
| OpenStreetMap Nominatim | Reverse geocoding (free, no key) | — |
| Vercel | Hosting & CI/CD | [vercel.com/dashboard](https://vercel.com/dashboard) |
