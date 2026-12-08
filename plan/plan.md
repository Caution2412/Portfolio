# Take anjali-singh.in fully live and self-sufficient

Finish moving Anjali Singh's portfolio off the Emergent preview and onto her own accounts, then remove the last Emergent dependency (email). The site is a public portfolio with a private admin panel for editing content; it must work end-to-end on her own hosting, at her own domain, with no reliance on Emergent infrastructure.

## Who it's for

- **Anjali** (the owner) — edits content through the admin panel and receives contact-form enquiries in her own inbox.
- **Visitors and recruiters** — browse the public portfolio at her own domain.

## Core features and experience

- The public portfolio loads at the custom domain on her own hosting, with all content, images and pages working.
- The admin panel signs in on her own hosting so she can edit content (which saves to her own database).
- The contact form saves the enquiry and delivers it to her inbox via her own email service — not Emergent's.
- Image/file uploads from the admin panel are stored persistently in her own cloud storage so they survive redeploys.
- The whole stack stays on free tiers.

## User flow

1. A visitor opens the custom domain, browses pages, case studies and testimonials, and submits the contact form.
2. Anjali opens the admin login, signs in, edits content and uploads images; changes appear on the live site.
3. Enquiry emails arrive in her own inbox from her own provider.

## UI/UX feel

No visual change — the site keeps its existing editorial look and content exactly as it is. This phase is about making the backend reliable and independent, not redesigning.

## Implementation phases

### Phase 1 (built now) — Go live and self-sufficient
1. **Verify the database end-to-end** — confirm the now-allowlisted Atlas database connects from her backend, and that real content loads on the public site and in the admin panel. Fix any remaining connection issues.
2. **Verify the live site end-to-end** — every page at the custom domain, the admin login, and a real test enquiry through the contact form.
3. **Move email off Emergent** — switch the contact form to her own email provider so it keeps working independently. Needs her email-service credentials (see below).
4. **Set up cloud image storage** — so admin uploads persist across redeploys instead of living on ephemeral hosting.
5. **Final check + handoff** — one full pass over the live domain, then a plain summary of what's working and any remaining steps.

### Phase 2 (later, optional)
- Point the site at a private (non-Emergent) copy of the code/repo she fully controls, and set up redeploys from it.

### Phase 3 (later, optional)
- Housekeeping and hardening: monitoring/uptime alerts, backups of the database, and cost/sleep-behavior review of the free tiers.

## Assumptions

- **Database:** MongoDB Atlas stays the database; its allowlist is already opened (user confirmed), so no managed-database replacement is needed.
- **Email:** contact-form email moves to the user's own provider. To wire this I will need her email-service details — for example a Gmail address plus an App Password, or an SMTP host/user/password. I'll request these securely at build time, not in chat.
- **Cloud storage:** I'll wire image uploads to Emergent's object-storage option if available without extra keys, otherwise to a provider the user already has; chosen at build time based on what's simplest at $0.
- **No redesign:** the site's look and content stay as they are; this phase changes the backend plumbing only.
- **Emergent preview stays** as a fallback until the live stack passes all checks.
- **Free tier** is the target, but exact $0 depends on Atlas/Vercel/email-provider free limits; I'll confirm against current terms during the build.
