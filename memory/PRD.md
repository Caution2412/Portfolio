# PRD — Anjali Singh Editorial Portfolio

## Original Problem Statement
Build a premium, highly creative, editorial personal portfolio for ANJALI SINGH (Head of Project Management — AdsRole): creative studio × editorial magazine × scrapbook × marketing case-study archive × personal work journal. Central idea: "THE WORK IS THE PROOF. THE DATA IS THE EVIDENCE. THE DESIGN IS THE PERSONALITY. THE STORY CONNECTS EVERYTHING." Strict rules: exact coral/aqua palette (#F29191, #F7ADAD, #B1E5E6, #CCFBFA), no fabricated content, client confidentiality enforced, exact campaign figures preserved, source documents treated as both information and visual assets, admin-editable CMS.

## Architecture
- Frontend: React (CRA + craco), Tailwind, framer-motion (scroll reveals, masked hero lines, counters), Lenis smooth scroll, sonner toasts, shadcn Dialog (testimonial lightbox)
- Backend: FastAPI + Motor (MongoDB), JWT cookie auth (bcrypt, access+refresh, login lockout), generic CMS CRUD per collection, image upload endpoint, contact endpoint with rate limit
- Email: Emergent-managed Resend proxy (X-Email-Key) → owner inbox on contact submit
- Content collections: site_settings, case_studies, content_items, testimonials, career_entries, about_cards, contact_messages
- Images served from /app/backend/uploads via /api/uploads (anonymised testimonial screenshots, GA4 charts, portrait)

## User Personas
- Recruiter / potential client: wants proof of work, data, and a way to reach Anjali fast
- Anjali (admin): edits all site content without touching code

## Core Requirements (static)
- Scrapbook/editorial "working wall" art direction, exact palette, oversized display type, curated personal voice
- Confidential case studies: industry/type/role/outcomes only; anonymised visuals
- Exact figures preserved (Mongibello, Lola's Laundry, AdsRole context cases)
- 12 Instagram reels with editable metadata
- Testimonials as authentic anonymised screenshot evidence
- JWT admin CMS, contact form → DB + email
- Responsive, accessible, reduced-motion support

## Implemented (2026-09-17)
- Home: kinetic hero (masked line reveal, taped portrait, floating annotations, parallax), positioning, selected work (3 editorial case cards), THE RECEIPTS (animated counters), How I Work (7 steps), Capabilities + tools, Content preview, About preview, Testimonials preview, Final CTA, 2 slow marquees
- Work archive + 5 confidential case-study pages (numbered chapters 01–09, metrics grids, GA4/Shopify evidence images, matched testimonial, next-case navigation, attribution notes)
- Content gallery (12 reels, featured hierarchy, external Instagram links, editable placeholders)
- About (6 scrapbook cards), Journey (timeline: AdsRole, TCS, B.Tech CGPA 9.38, certifications), Testimonials (16 anonymised original screenshots + lightbox), Contact (form → DB + email to owner)
- Admin CMS at /admin: JWT login, editors for all collections, image upload, messages inbox, site settings
- Confidentiality: client names blurred in all 16 review screenshots; portrait cropped from resume; no client names/URLs shown publicly

## Decisions & Caveats
- Testimonial screenshots name "Ashley" (AdsRole account manager) in some review bodies — kept verbatim for authenticity; each is toggleable in admin
- Shopify screenshot used as-is per user approval; GA4 landing-page table with client URLs was excluded
- Phone number kept private (per recommended choice); LinkedIn/Instagram/resume links hidden until added in Site Settings
- Reel titles/descriptions are editable placeholders ([ADD ...]) — no invented content

## Export & Ownership (2026-09-17)
- Full source export packaged at /app/anjali-singh-portfolio-full-source.zip (198 files, 14MB): frontend, backend, uploads, source material, memory, tests, both .env files, Dockerfiles, nginx.conf, docker-compose.yml, DEPLOYMENT.md. Excluded only: node_modules, __pycache__ (reinstallable).
- Added deployment config: docker-compose.yml, backend/Dockerfile, frontend/Dockerfile, frontend/nginx.conf, .env.example files, DEPLOYMENT.md.
- Only Emergent-linked piece: contact-form email key (EMERGENT_EMAIL_KEY) — swap to own provider via send_email() in server.py (documented in DEPLOYMENT.md).

## Content Updates (2026-09-17, later)
- Hero role line → "Project / Marketing Manager" (settings + seed).
- Testimonials: only the 8 reviews mentioning Anjali's work alias "Ashley" are visible (review-03/04/05/06/11/13/15/16); other 8 hidden (visible=false, re-enable in admin). Quotes re-excerpted to foreground the alias and reduce AdsRole brand mentions; testimonials_note now explains the Ashley alias publicly. review-12 unlinked from local-services-seo case study.
- Journey final (user-confirmed): chronological — AI/ML Intern TCS (Jul–Sep 2022) → Client Servicing Executive (Oct 2023 – Dec 2024) → Project Manager (Dec 2024 – Dec 2025) → Head of Project Management Team (Dec 2025 – Present) → B.Tech → Certifications. CSE/PM descriptions added (editable).
- Brand redaction: "AdsRole" text blurred inside review screenshots 3, 4, 5 (only visible ones containing it); regenerated from source PNGs with precise blur boxes.

## SEO Setup (2026-09-17)
- Production domain confirmed via deployer: https://strategy-execution-10.emergent.host (no custom domain attached). All absolute URLs (canonical, og:url, og:image, JSON-LD, sitemap, robots Sitemap) use it exactly.
- Static head in public/index.html: real title/description/keywords/robots/author, coral favicon data-URI, full OG + Twitter card, ProfilePage/Person JSON-LD (name, alternateName Ashley, jobTitle, email, Noida IN, knowsAbout — no fabricated ratings), real noscript fallback. Scaffold defaults (emergent.sh, "Emergent | Fullstack App") replaced.
- Per-route SEO via src/hooks/useSEO.js (no new dependency): unique title/description/canonical/og:type per page, incl. dynamic case-study meta; canonical base from site_settings.site_url (editable in admin → Site Settings).
- public/robots.txt (named AI-crawler groups + Disallow /api/ and /admin + Sitemap line), sitemap.xml (12 routes, lastmod 2026-09-17), llms.txt, og-image.jpg (1200×630 generated brand card).
- Deploy-time: requires redeploy + "Enable Search Engine Crawling and Optimisation" toggle ON for per-route meta to reach AI crawlers. NOTE: deployment was suspended (negative_credit) at time of setup.

## Self-Hosting Migration (2026-12-08)
- Plan changed from Railway to all-Vercel (Railway token never worked — project-scoped/invalid after multiple attempts; Vercel token valid, account caution2412).
- Backend: Vercel serverless FastAPI at https://anjali-portfolio-api.vercel.app (project anjali-portfolio-api). api/[...path].py catch-all shim; seeding via first-request middleware (serverless-safe, idempotent); trimmed requirements.txt (removed emergentintegrations & build-only tools); auth refactored to Bearer tokens in localStorage (third-party cookie blocking) with cookie fallback.
- Frontend: https://anjali-singh-portfolio-neon.vercel.app (plain alias taken by her older "futuristic" project). asset() helper prefixes /api/uploads images with backend URL for split hosting.
- Domains anjali-singh.in + www attached to frontend project. DNS pending with Anjali (Cloudflare): A @ → 76.76.21.21, CNAME www → cname.vercel-dns.com.
- BLOCKER: Atlas Network Access must allow 0.0.0.0/0 — TLS alert from Vercel and pod until opened. Data/admin/contact spring to life without redeploy once done.

## Backlog
- P0: Anjali fills reel titles/descriptions/categories; add LinkedIn/Instagram/resume URLs in Site Settings; review testimonial selection
- P1: Thumbnail capture/upload for reels; OG meta + favicon polish; sitemap
- P2: Blog/journal section; case-study PDF export; analytics events
