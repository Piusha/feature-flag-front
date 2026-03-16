# Car Damage Reports Frontend

Production-style Next.js + TypeScript frontend for a take-home assessment.  
It demonstrates feature-flag-driven UI rendering and feature-gated actions against a Laravel backend.

## Tech

- Next.js App Router
- TypeScript
- CSS Modules
- Small typed API client (`src/lib/api`)
- Feature flags context + hook (`src/components/feature-flags`, `src/hooks`)

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create env file:

```bash
cp .env.example .env.local
```

3. Update backend URL / context values if needed:
- `API_BASE_URL`
- `NEXT_PUBLIC_API_BASE_URL`
- `NEXT_PUBLIC_FEATURE_FLAGS_USER_ID`
- `NEXT_PUBLIC_FEATURE_FLAGS_ENVIRONMENT`

4. Run:

```bash
npm run dev
```

Open [http://localhost:3000/reports](http://localhost:3000/reports).

## What Is Demonstrated

- **Conditional components** (feature flag visibility):
  - `DamagePhotosSection` -> `show_damage_photos_section`
  - `RepairEstimatePanel` -> `show_repair_estimate_panel`
  - `ReportHistoryTimeline` -> `show_report_history_timeline`
- **Conditional features** (action gating):
  - Edit report -> `allow_report_editing`
  - Upload photo -> `allow_photo_upload`
- **V1/V2 form rollout**:
  - New report form switches by `enable_damage_report_v2_form`
- **Stale flag protection**:
  - If backend returns `403 FEATURE_DISABLED` during edit/photo upload:
    - show user-facing alert
    - refetch flags
    - avoid silent failure
