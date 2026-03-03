# Multi-Branch Supermarket Management System

## Repository Structure

```text
app/                    # Next.js App Router pages
components/             # UI and layout components
lib/                    # Auth/Firebase/store/cache/domain helpers
functions/              # Firebase Cloud Functions (TypeScript)
scripts/seed.ts         # Development seed script
firestore.rules         # Firestore RBAC and branch scoping rules
firestore.indexes.json  # Firestore composite indexes
docs/firestore-schema.md# Data model notes and index strategy
```

## Setup

1. Install dependencies:
   - `npm install`
   - `npm --prefix functions install`
2. Copy env template:
   - `cp .env.example .env.local`
3. Fill Firebase public and admin credentials in `.env.local`.
4. (Optional) seed demo data: `npm run seed`.

## Local Run

- Web: `npm run dev`
- Typecheck: `npm run typecheck`
- Lint: `npm run lint`

## Functions

- Build: `npm --prefix functions run build`
- Deploy: `npm --prefix functions run deploy`

## Deployment Notes

- Deploy Firestore config: `firebase deploy --only firestore`
- Deploy functions: `firebase deploy --only functions`
- Sensitive workflows are server-side (invoice numbers, audit, aggregation, alerts).
