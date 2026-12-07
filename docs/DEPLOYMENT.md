# Deployment & Environment Guide

## Environment Variables
Copy `.env.example` to `.env.local` and configure:
- `RESEND_API_KEY`: API key from Resend for trial class & admissions enquiry emails.
- `ENQUIRY_TO_EMAIL`: Destination inbox (default: `supriyasjapacademy@gmail.com`).
- `ENQUIRY_FROM_EMAIL`: Verified sender email address for Resend.
- `NEXT_PUBLIC_SITE_URL`: Canonical production URL (e.g. `https://www.supriyasjapacademy.com`).

## Scripts
- `pnpm run dev` — Start local development server on `http://localhost:3000`.
- `pnpm run lint` — Run ESLint checks.
- `pnpm run build` — Build production bundle.
- `pnpm run start` — Start production server.
