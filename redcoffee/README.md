# REd.Coffee

A premium specialty coffee project focused on traceable lots, careful processing, experimental fermentation, and a cinematic digital experience.

## Current website experience

The Next.js application is in `app/`.

- Full-screen, user-controlled cinematic opening with a coffee-landscape visual
- Editorial story sequence: origin, craft/process, lot philosophy, planned collection, and transparency
- Scroll reading indicator and reveal-on-scroll transitions
- Thai / English interface toggle
- Responsive navigation and product-category filters
- Lot-information modal that clearly states no reservations or sales are currently open
- Reduced-motion support and Escape-key dismissal for overlays

## Run locally

From the repository root:

```bash
cd redcoffee
npm install
npm run dev
```

## Product and operational truth

- REd.Coffee is in its early development stage. The collection cards are category previews, not purchasable products.
- No coffee lot is currently open for reservation or sale.
- The lot modal is informational only. It does not collect email addresses, create reservations, or send notifications.
- Authentication, inventory, lot genealogy, waitlist, payment, order processing, logistics, and Supabase integration are not implemented yet.
- Current photography and fonts are externally hosted placeholders. Replace them with licensed / REd.Coffee-owned assets before production.
- No production build or full browser/device QA has yet been run. Do not describe the site as production-ready.

## Design direction

The experience uses original REd.Coffee content and layout decisions informed by public-facing patterns observed on Onyx Coffee Lab and Tim Wendelboe: strong origin storytelling, process transparency, clear coffee-lot information, and editorial product presentation. It does not copy their text, branding, or source code.

See [docs/design-direction.md](docs/design-direction.md) for the reference analysis and implementation boundaries.

## Technical direction

Approved project stack baseline: GitHub, GitHub Codespaces, Next.js with TypeScript, Vercel, Supabase (PostgreSQL, Auth, and Storage), Cloudflare, and GitHub Actions.

## Content integrity

Do not invent farms, producers, inventory, tasting notes, certifications, harvest details, or product availability. Publish lot-specific facts only after they are verified.
