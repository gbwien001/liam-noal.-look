# Liam Looks (Next.js + TypeScript + Tailwind)

An MVP to curate and monetize outfits inspired by Liam/Noel Gallagher. Includes:
- Persona chooser landing (Liam/Noel)
- Looks list + detail pages with affiliate redirect API
- Social sharing (Web Share API + Facebook share link + Copy Link)
- Minimal CMP banner
- **Admin sourcing** (/admin/sources) using Google CSE, Reddit OAuth, Shutterstock APIs (no scraping)

## Quick start
```bash
npm i
cp .env.local.example .env.local
# fill keys: GOOGLE_CSE_ID, GOOGLE_API_KEY, REDDIT_CLIENT_ID/SECRET/USER_AGENT, SHUTTERSTOCK_CLIENT_ID/SECRET
npm run dev
```

Open http://localhost:3000

## Add images
- Place licensed thumbnails at `/public/people/liam.jpg` and `/public/people/noel.jpg`.
- Optional Oasis wordmark: save the PD-textlogo as `/public/brand/oasis-wordmark.svg` (see Privacy for trademark caveat).

## Replace affiliate URLs
Edit `data/looks.ts` and swap `affiliateUrl: '#'` with your deep links (Awin/CJ/Skimlinks/Amazon).

## Legal
This project includes disclaimers. Using third‑party logos or editorial images may require permission. Always respect API terms and licenses.
