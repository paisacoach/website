# Paisa Coach website (paisacoach.in)

React + Vite + Tailwind. Pages:

| Page | File | Notes |
|---|---|---|
| Home | `index.html` → `src/App.tsx` | features, plans and prices, download (coming soon) |
| Privacy Policy | `privacy/index.html` | text from the app (`src/legal/documents.json`) |
| Terms of Service | `terms/index.html` | text from the app |
| Refund & Cancellation | `refund/index.html` | text from the app |
| Delete your account | `delete-account/index.html` | required by Google Play |
| Contact & grievance | `contact/index.html` | support + grievance officer (DPDP Act) |

Every page is its own HTML file, so any static host serves `/privacy/`, `/terms/` … without rewrites.

## Commands

```bash
npm install
npm run dev        # local preview
npm run build      # → dist/ (upload / deploy this folder)
npm run lint
node scripts/sync-legal.mjs   # after changing the legal texts in the app repo: copy them here
```

## Before going live (Razorpay / Google Play need these on the site)

- `src/config/site.ts → business`: legal name, address, grievance officer name + email (now "to be added").
- The app repo's `docs/privacy/*.md`: fill the `<…>` placeholders, run its `node scripts/legal-content.mjs`, then
  `node scripts/sync-legal.mjs` here. Highlighted text on the legal pages = still a placeholder.
- Store links: `APP_LAUNCH_STATUS = 'launched'` and `GOOGLE_PLAY_URL` in `src/config/site.ts` once the app is live.
