# Car Damage Reports Frontend

Frontend app for managing car damage reports with feature-flag-driven UI and action gating against a Laravel backend.

## Tech Stack

- Next.js (App Router)
- TypeScript
- React
- CSS Modules
- Typed API helpers in `src/lib/api`
- Feature flag provider/hooks in `src/components/feature-flags` and `src/hooks`

## Prerequisites

- Node.js 20+ recommended
- npm (comes with Node.js)
- Running backend API (Laravel) accessible from this app

## How To Run

1. Install dependencies:

```bash
npm install
```

2. Create local environment file:

```bash
cp .env.example .env.local
```

3. Configure environment variables in `.env.local`:

- `API_BASE_URL`
- `NEXT_PUBLIC_API_BASE_URL`
- `NEXT_PUBLIC_FEATURE_FLAGS_USER_ID`
- `NEXT_PUBLIC_FEATURE_FLAGS_ENVIRONMENT`

4. Start development server:

```bash
npm run dev
```

5. Open the app:

- Root: [http://localhost:3000](http://localhost:3000)
- Reports page: [http://localhost:3000/reports](http://localhost:3000/reports)

## Available Scripts

- `npm run dev` - Start local development server
- `npm run build` - Build production bundle
- `npm run start` - Start production server (after build)
- `npm run lint` - Run ESLint checks

## Project Structure

```text
frontend/
├── public/                         # Static assets
├── src/
│   ├── app/                        # Next.js App Router routes/layouts
│   │   ├── reports/
│   │   │   ├── page.tsx            # Reports list
│   │   │   ├── new/page.tsx        # Create report
│   │   │   └── [id]/
│   │   │       ├── page.tsx        # Report details
│   │   │       └── edit/page.tsx   # Edit report
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── reports/                # Report UI blocks/forms/pages
│   │   ├── feature-flags/          # Feature flag provider + gates
│   │   ├── ui/                     # Shared UI helpers (alerts/notices)
│   │   └── Providers.tsx
│   ├── hooks/
│   │   └── useFeatureFlags.ts
│   ├── lib/
│   │   ├── api/                    # API clients (reports, feature flags, http)
│   │   └── feature-flags/          # Flag config/constants/error handling
│   └── types/                      # Shared TypeScript types
├── README.md
├── package.json
├── tsconfig.json
└── next.config.ts
```

## Feature Flag Behavior Demonstrated

- **Conditional components** (visibility)
  - `DamagePhotosSection` -> `show_damage_photos_section`
  - `RepairEstimatePanel` -> `show_repair_estimate_panel`
  - `ReportHistoryTimeline` -> `show_report_history_timeline`
- **Conditional features** (action gating)
  - Edit report -> `allow_report_editing`
  - Upload photo -> `allow_photo_upload`
- **V1/V2 form rollout**
  - New report form switches by `enable_damage_report_v2_form`
- **Stale flag protection**
  - On backend `403 FEATURE_DISABLED` during edit/photo upload, the app:
    - shows a user-facing alert
    - refetches flags
    - prevents silent failure
