# Background Startup Website

Production-oriented Next.js website for [backgroundstartup.com](https://backgroundstartup.com), designed for deployment on Vercel.

## Local development

Requirements: Node.js 22.13 or newer and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Lead delivery

Copy `.env.example` to `.env.local` and set `LEAD_WEBHOOK_URL`. The `/api/apply` route validates required fields, rejects incomplete applications, and forwards valid submissions as JSON. It returns an explicit error when no endpoint is configured or delivery cannot be confirmed; the UI never shows a success state without a successful endpoint response.

Optional variables:

- `LEAD_WEBHOOK_SECRET` - sent as a server-side bearer token to the configured endpoint.
- `NEXT_PUBLIC_BOOKING_URL` - adds a booking CTA after a confirmed delivery.

## Editable business content

Verified company facts, navigation, investment ranges, business models, statistics, FAQs, team placeholders, case-study placeholders, contact details, and social links are centralized in `data/site.ts`.

Before public launch, replace or confirm:

- Public email, phone, address, and social links.
- Founder and leadership names, biographies, portraits, and company timeline.
- Approved verified case-study content.
- Final ownership and contractual wording for each opportunity.
- Final privacy policy, terms, entity identity, and jurisdiction details.
- Lead webhook and optional booking URL.

## Vercel deployment

Import the repository into Vercel, add the production environment variables, and deploy with the standard Next.js preset. No custom build command is required.
