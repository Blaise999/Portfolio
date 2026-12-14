# Blaise Portfolio — Hiring & Project Evidence edition

19 October 2026. Extract into a new folder so you do not accidentally run an old copy.

## Run or deploy

1. Run `npm ci` and `npm run dev` inside this folder.
2. Open the local URL printed in the terminal.
3. Production: `npm run build`, then `npm start`, or deploy this source to Vercel.
4. Downloading the ZIP does not change your existing live site. Deploy the new source and redeploy after changing environment variables.

## What changed

- Nigerian projects lead: Idoko C Idoko Consulting, Fruché, ELALAN, The Delborough, Aurelia. New York work follows later.
- Ten live-site links plus the Aurelia development preview; NovaTrade and Horizon intentionally have no live-site links. Both are clearly identified as proof-of-concept projects. Live brokerage execution and production money movement are not claimed.
- GlobalEdge links to http://globaledgecourier.com/. Lumina and Aurelia are marked In development. Aurelia links to a clearly labelled development preview. WhatsApp uses +234 913 082 7339 throughout.
- Six featured projects, role/project enquiry paths, availability, LinkedIn and a downloadable, text-readable CV.
- Project type, location, status, focus, supported stack/role details and optional engineering notes. No fabricated testimonials or measured client results.
- A separate `/engineering` page explains the actual portfolio implementation.
- Contact form now submits through a server endpoint, validates input and reports provider acceptance accurately. Draft, WhatsApp and email-app fallbacks remain available.
- Protected visitor dashboard now distinguishes page views from contact, CV and project-link actions. DNT and Global Privacy Control are respected.
- Canonical metadata, social image, structured data, sitemap, robots rules and optional Search Console verification.
- Existing visual design, city hero, portrait, 14 detailed project walkthroughs, 100 screenshots and five-section interactive playroom retained. City artwork compressed to WebP and screenshot dimensions reserved.

## Email setup

Copy `.env.example` to `.env.local` locally, or add its variables in your hosting dashboard. Configure `RESEND_API_KEY`, a verified `CONTACT_FROM_EMAIL`, and optionally `CONTACT_TO_EMAIL` (defaults to blaiseidoko@gmail.com). Redeploy. Without the sender/key, the form offers direct contact fallbacks instead of claiming a message was sent. Provider acceptance is not proof of inbox delivery. Send a real test enquiry after configuring your account.

## Visitor dashboard setup

1. Run `database/analytics.sql` in Supabase SQL Editor, including on an existing installation. This adds the action-tracking columns as well as the base table and access policies.
2. Set server-only `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `ANALYTICS_ADMIN_PASSWORD` (16+ characters) and `ANALYTICS_SESSION_SECRET` (32+ characters). Never use NEXT_PUBLIC for secrets.
3. Generate a secret with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.
4. Redeploy and sign in at `/dashboard`. Test a visit from a separate private window. Dashboard polling runs every ten seconds; optional browser notifications require permission and an open dashboard.
5. Vercel supplies trusted visitor IP/location headers. Elsewhere configure a trusted reverse proxy before enabling `ANALYTICS_TRUST_PROXY=true`. Do not enable it for directly exposed servers that accept spoofed headers.

The tracker cannot identify a person's name from their IP, and privacy signals, blocked scripts or network failures can prevent records. Owner visits are excluded while signed in. Local development stores `.analytics/visits.json`; production uses Supabase. Local production mode is only suitable for a persistent single-server filesystem, never ephemeral serverless storage. Rate limits are per running server instance, not distributed across replicas.

## Search visibility

Canonical domain is `https://www.blaisetechh.com`. If the deployed domain changes, update `src/data/profile.js` and metadata references. Add `GOOGLE_SITE_VERIFICATION` after creating a Search Console property, redeploy, verify ownership and submit `/sitemap.xml`. Account verification/submission has not been performed for you.

## Checks and remaining review

Production build passed. Synthetic tests covered contact validation, provider success/failure/missing configuration, analytics authentication, same-origin checks, privacy opt-out, event validation and duplicate-event protection. No live emails or financial transactions were sent. CV was visually checked and text is selectable. ZIP integrity and project ordering checked.

Full browser/mobile interaction and Core Web Vitals testing were unavailable in this environment; inspect the deployed site on phone and desktop before launch. No specific performance score is claimed. Verify any project-specific role, stack and production integration claims against your actual delivery before publishing. Keep private repositories private; no public GitHub portfolio link has been added.
