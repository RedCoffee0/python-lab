# REd.Coffee

A premium specialty coffee project focused on traceable lots, careful processing, experimental fermentation, and a cinematic digital experience.

## Website

The first Next.js website implementation is in `app/`.

- Cinematic intro with enter and skip controls
- Editorial homepage with origin, process, collection, limited-lot, and philosophy sections
- Thai / English interface toggle
- Responsive navigation and product-category filters
- Limited-lot interest modal (front-end demonstration only)
- Reduced-motion support

## Run locally

From the repository root:

```bash
cd redcoffee
npm install
npm run dev
```

Then open the local URL printed by Next.js (normally `http://localhost:3000`).

## Important implementation notes

- Product categories are planned categories, not live purchasable products.
- The interest form is a visual/front-end demonstration. It does not save data or send email.
- There is no authentication, inventory, payment, order processing, or Supabase integration yet.
- Photography currently uses externally hosted Unsplash images; replace these with approved REd.Coffee photography before production.
- External Google Fonts are loaded by CSS.
- The website has been committed and read back from GitHub. A production build and browser/device QA have not yet been run.

## Technical direction

Approved project stack baseline: GitHub, GitHub Codespaces, Next.js with TypeScript, Vercel, Supabase (PostgreSQL, Auth, and Storage), Cloudflare, and GitHub Actions.

## Content integrity

Do not invent farms, producers, inventory, tasting notes, certifications, harvest details, or product availability. Publish lot-specific facts only after they are verified.
