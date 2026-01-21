# A1010 Frontend

React + Vite + TypeScript single-page app using Redux Toolkit Query for API calls.

## Structure
```
src/
  app/                 # App shell: routes, layout, providers
    App.tsx
    layout/            # Header, Footer, Favicon, AppLayout
    providers/         # NavigationProvider

  modules/             # Feature pages and close-by UI
    home/page.tsx
    about/page.tsx, TeamMemberCard.tsx
    projects/page.tsx, ProjectItem.tsx
    contact/page.tsx

  redux/               # Data layer
    api/
      baseApi.ts       # RTK Query base configuration
      site/siteApi.ts  # Website endpoints + generated hooks (useGet*Query, useSubmitContactFormMutation)
    store.ts           # Redux store wiring

  shared/              # Reusable building blocks
    ui/                # Presentational components (forms, slideshow, SEO, nav, etc.)
    hooks/             # Cross-feature hooks (useSlideshow, usePageLoading)
    lib/               # Helpers (env)
    types/             # Shared types
  fonts/               # Local fonts
  main.tsx             # App bootstrap
  index.css            # Global styles
```

- Pages now call `siteApi` hooks directly (e.g., `useGetHomepageQuery`, `useGetSiteSettingsQuery`) instead of relying on `useWebsiteData`. Prefer the generated hooks for new work.
- The API layer is centralized in `redux/api/site/siteApi.ts` and injected via `baseApi` to keep expansion simple.

## Scripts
- `npm run dev` – start dev server
- `npm run build` – type-check + production build
- `npm run preview` – preview production build
- `npm run lint` / `npm run format` – lint/format

## Getting Started
```bash
npm install
npm run dev
```
Open http://localhost:5173
