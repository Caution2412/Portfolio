# Plan — Move the Portfolio to Anjali's Own Free-Tier Hosting

The finished portfolio (site, admin panel, all content) moves off Emergent onto Anjali's own accounts: database on MongoDB Atlas, backend API on Railway, website on Vercel, served at her own domain anjali-singh.in. Total cost stays $0/month; the site visitors see and use remains identical — only the infrastructure underneath changes.

## Who it's for
Anjali Singh, sole owner and admin of the portfolio. Visitors experience no change except the new domain.

## Core features and experience
- The same public site (home, work, case studies, content, about, journey, testimonials, contact) served at anjali-singh.in
- The same admin panel at /admin with the same login, working across the new hosts
- The contact form still saves enquiries and emails them to Anjali
- All existing content and images carry over, including the details Anjali edited herself in the admin panel
- SEO tags, sitemap and share cards already point at anjali-singh.in and become correct the moment the domain is live

## User flow
Visitor opens anjali-singh.in → website loads from Vercel → data comes from the Railway API → content lives in Atlas. Admin logs in at anjali-singh.in/admin as before. Contact enquiries save to Atlas and email Anjali.

## UI/UX feel
Unchanged. The migration is invisible by design; any visual difference is a bug.

## Implementation phases
- **Phase 1 (built on approval): Backend live on Railway + Atlas.** Anjali completes the secure key card with a Railway account-level token (avatar → Account Settings → Tokens → New Token → workspace scope). The backend is deployed to Railway with all settings (Atlas connection, admin login, email notification, security keys). Checks: the API answers, the database seeds itself with the current site content, admin login works on the new backend, images serve.
- **Phase 2 (next): Frontend on Vercel + domain.** The website deploys to Vercel (Anjali's token is already saved) pointed at the Railway API. anjali-singh.in is attached; Anjali pastes two DNS records at her registrar (exact values provided). Full live verification: every page, admin, contact form, SEO tags on the real domain.
- **Phase 3 (later): Hardening.** Cloud image storage so future admin uploads survive redeploys (existing 25+ images are baked in and safe); optional $5/month Railway upgrade to remove free-tier sleeping; refresh the export ZIP.

## Assumptions
- The secure card will be completed once, with a workspace-scoped Railway account token — this is the only outstanding blocker; everything else is ready
- $0/month is the goal; free-tier backend sleeping after ~10 idle minutes is accepted (first visit after idle takes up to a minute, then normal)
- Anjali owns anjali-singh.in and can edit its DNS records at her registrar
- The Atlas password shared in chat earlier will be rotated in Atlas before use, since chat is not a secure channel
- Atlas Network Access will be opened to 0.0.0.0/0 (required by Railway's changing addresses); Anjali does this in Atlas → Network Access when prompted during phase 1 if the connection is refused
- Content as it currently exists (including admin edits) is what gets seeded on the new database
- The Emergent deployment remains live as a fallback until the new stack passes all checks; nothing is deleted from Emergent
