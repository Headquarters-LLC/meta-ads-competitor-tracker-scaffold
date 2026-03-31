# Meta Ads Tracker

Competitor ad tracker built on the Meta/Facebook Ad Library via the ScrapeCreators API.

## Stack

- Vite + React 19 + Tailwind CSS 3
- Zustand for state management
- date-fns for date formatting
- ScrapeCreators API (client-side in V1, migrate to Vercel serverless later)

## Commands

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run preview` — preview production build

## Project Structure

```
src/
  api/scrapecreators.js       # API client — 4 endpoints (company/ads, search/ads, search/companies, ad details)
  data/competitors.js          # Competitor list (pageId, name, color) — sample data, swap with real pages
  store/useStore.js            # Zustand store — competitors, filters, ads, loading state, alerts
  hooks/useAds.js              # Fetch hook — calls API for selected competitors, detects new ads for alerts
  components/
    Header.jsx                 # Logo + Fetch Ads button
    CompetitorSelector.jsx     # Toggle competitor chips on/off
    AdCard.jsx                 # Single ad card (image, body, title, CTA, status, link)
    AdGallery.jsx              # Responsive grid of merged/sorted ads from all selected competitors
    AlertsPanel.jsx            # New-ad alerts (currently not in layout, available for re-adding)
    Filters.jsx                # Status/media/sort dropdowns (currently not in layout, available for re-adding)
    ErrorBoundary.jsx          # Catches render errors to prevent white screen
  App.jsx                      # Root layout
  main.jsx                     # Entry point with React Router
```

## ScrapeCreators API

- Base URL: `https://api.scrapecreators.com/v1/facebook/adLibrary`
- Auth: `x-api-key` header with key from `VITE_SCRAPECREATORS_API_KEY`
- Key endpoints used:
  - `GET /company/ads` — fetch ads by `pageId` or `companyName`
  - `GET /search/ads` — keyword search across all advertisers
  - `GET /search/companies` — find page IDs by company name
  - `GET /ad` — single ad details by ID
- Pagination: cursor-based (`cursor` param from previous response)
- Response shape: `{ results: [...ads], cursor: "..." }` for company/ads
- **Gotcha:** `snapshot.body` returns `{text: "..."}` not a plain string. Always use `txt()` helper to unwrap.

## Conventions

- Keep the UI minimal — logo, fetch button, competitor chips, ad gallery
- Use plain objects (not Sets or Maps) in Zustand store for reactivity
- API key is client-side exposed in V1 — plan is to move to Vercel serverless functions
- Competitors are defined in `src/data/competitors.js` — edit this file to change tracked pages
- Sample competitors are Nike, Adidas, PUMA, New Balance (real page IDs)

## Environment

Requires `.env` at project root:
```
VITE_SCRAPECREATORS_API_KEY=your_key_here
```

Do not commit `.env` — it's in `.gitignore`. See `.env.example` for template.
