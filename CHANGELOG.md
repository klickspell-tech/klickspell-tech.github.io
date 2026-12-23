# Klickspell — Changelog

> Every AI agent session must log meaningful changes here.
> Format: Date · Agent · What changed · Why

---

## Session 001 — May 2026 · Claude (Anthropic)

### Built
- `index.html` — Complete single-file agency website
  - Nav with scroll shadow, mobile burger menu, smooth anchor scroll
  - Hero section with concentric arc rings, floating cards, staggered fade-up animations
  - Dual desktop/mobile copy system (headline, sub, CTA, note all swap at 768px)
  - Clients marquee (8 brand names, pauses on hover)
  - Services section (5 cards, accent bottom-line hover, number spacing expands)
  - Differentiators section (dark bg, 4 items, vertical accent line hover)
  - Portfolio section (8 cards in 12-col grid: 1 featured, 1 regular, 6 half)
  - Process section (4 steps, icon rotates on hover)
  - About section (photo + bio + 3 stats)
  - Tutorials section (6 YouTube cards)
  - CTA section
  - Footer with underline hover on links
  - Custom cursor with lag ring (desktop only)
  - Scroll reveal via IntersectionObserver

- `AI_CONTEXT.md` — Full project context for AI agents
- `BRAND_COPY.md` — Complete brand copy reference
- `CHANGELOG.md` — This file

### Design decisions made
- Single HTML file — no build step, no framework
- Instrument Serif + Manrope + DM Mono typography stack
- OpenRipples-inspired aesthetic (openripples.com was the reference)
- Hover effects calibrated to "subtle and refined" — not flashy
- Cove & Lane as featured hero project card
- All other project cards use styled italic placeholder text (not screenshots)
- WhatsApp as primary CTA (no form, no Calendly yet)

### Known gaps / next steps
- Real screenshots for 7 project cards (only Cove & Lane attempts live screenshot)
- Calendly or contact form integration
- Logo — designer brief created separately, not yet in codebase
- Case study individual pages
- SEO meta tags
- Analytics

---

## Session 002 — [Date] · [Agent]

*(Log your changes here)*

---

## 2026-10-14 · Claude (Anthropic)

### Added
- `src/pages/services/performance-accessibility-retainer.astro` — service page for the monthly Performance & Accessibility retainer (speed, WCAG 2.2 AA, privacy)
  - Sections: drift problem, three areas, "ADA, honestly", process, testing tools, plan builder, FAQ, CTA
  - Plan builder: presets, areas, coverage level, term, one-time projects; live USD price ranges in a sticky summary, mobile price bar, shareable plan link (query params), WhatsApp/email hand-off with the plan prefilled
  - All prices live in the `CARE` object at the top of the file
  - Service + FAQPage + BreadcrumbList schema
- Footer and `public/llms.txt` link to the new page

### Why
- Pitch the retainer bundle publicly and let clients choose their own scope before a call

### Notes
- Builder hands off via WhatsApp/email/Cal rather than the Frappe `request_quotation` endpoint, which only accepts catalog item codes
- Page scores Lighthouse 100 accessibility; it overrides the shared `.service-badge` colour, which fails 4.5:1 contrast site-wide (also on the speed-optimization page)

---

## 2026-10-15 · Claude (Anthropic)

### Changed — `services/performance-accessibility-retainer.astro`
- Prices re-based on market research (freelancer guides, agency pricing, WebAIM/UsableNet data): accessibility Essentials $450–650, Growth $800–1,200, baseline $1,500–2,500; performance baseline $600–900; speed sprint $1,500–3,000 (2–3 weeks)
- Performance area reframed as "speed & code governance"; "Speed only" preset renamed "Speed sprint + watch"
- Added "Why it matters" stats (UsableNet, WebAIM Million 2026, CDC, Deloitte/Google, Vodafone), each linked to its source via the `SOURCES` object
- Added "Your options" table: do nothing vs overlay vs one-off audit vs retainer
- Added "Where to start" scenarios (demand letter, slow store, EU/EAA, weekly launches) that open the builder pre-filled, plus a "not the right fit if" list
- Builder summary and WhatsApp/email message now show the total over the chosen term
- FAQ: demand letters, European Accessibility Act, existing audits, why the accessibility baseline costs more; FTC/accessiBe order cited in "ADA, honestly"

### Why
- Give clients enough evidence and comparison to choose a plan without a call

### Repriced (same day)
- All prices now derive from estimated hours × a `RATE` band ($25–35/hr) via `priced()`, positioned as an India-based studio rather than US-agency pricing
- Hero shows the effective hourly rate; builder shows it next to hours; new FAQ "Why do you cost less than a US or UK agency?"

---

## 2026-10-15 (later) · Claude (Anthropic)

### Changed — retainer page pricing
- `RATE` lowered to $20–30/hr
- New **Lite** level (monitor & report, ~13 hrs/mo for all three areas); Essentials is now the default and "Most stores"; Growth relabelled "Fast-moving stores"
- Presets: added "Starter watch" (Lite) and "Scale-up care" (Growth); "Complete care" and "ADA readiness" now use Essentials; "Plans from" is now $100/mo

### Why
- Price for an offshore studio: clients choose us because we cost less than US/UK agencies

---

## 2026-10-20 · Claude (Anthropic)

### Added
- Blog post `german-e-invoicing-erpnext-xrechnung-zugferd.md` (German e-invoicing in ERPNext), written in Atul's first-person style
- Jargon tooltips + glossary for blog posts: `.prose a.term` and `.prose .glossary` in `src/styles/style.css`
- `BLOG_WRITING_GUIDE.md`: how to write blog posts in Atul's human voice, phrases to avoid, tooltip/glossary pattern
- `CLAUDE.md`: points agents to `AI_CONTEXT.md` and, for blog work, `BLOG_WRITING_GUIDE.md`
- `AI_CONTEXT.md` §14: rule 11 (follow the blog writing guide)

### Why
- Blog posts were starting to read as AI-generated; non-technical readers needed jargon explained

---

## 2026-10-22 · Claude (Anthropic)

### Changed — company legal details
- `src/pages/index.astro`: `legalName` "KlickSpell Private Limited" and `foundingDate` 2026-05-25 in the ProfessionalService schema; About copy now says incorporated in May 2026
- `src/pages/atul-bhatt.astro`: same two fields on `worksFor`
- `src/components/Footer.astro`: copyright now reads "© 2026 KlickSpell Private Limited"
- `AI_CONTEXT.md` §2: legal entity details, and a note that the experience stat is not the founding year

### Why
- Klickspell was incorporated on 25 May 2026; the site had no founding date, and the 2020 career start was being misread as one

### Changed — Jaxon Lane case study
- `src/pages/work/jaxon-lane.astro`: three new feature cards from the theme repo history (theme upgrade & loyalty, promotions engine, quiz/guides/conversion features)
- "More than a year into the relationship" now auto-calculates from `partnerSince` (Feb 2025), at build time and again in the browser so it stays current between builds

### Why
- The case study undersold the work in the repo, and a hardcoded duration goes stale

### Changed — site-wide fact check
- `src/pages/work/jaxon-lane.astro`: testimonial was Eden Vidal's quote credited to Jen Yu; replaced with Jen Yu's own quote (as on the homepage)
- `src/pages/work/mogra-media.astro`: "global feature films on Apple TV+ and Prime Video" → "documentaries streaming on…" (matches mogramedia.com/about)
- `src/pages/speed.astro` + `the-2026-shopify-app-bloat-benchmark-study.md`: replaced the misattributed "every 100ms = 1% conversion (Google/Deloitte)" with Deloitte's actual finding (0.1s faster → +8.4% retail conversions), linked to web.dev
- `setup-free-oracle-cloud-24gb-ram-vps.md`, `fix-oracle-cloud-out-of-host-capacity.md`: Oracle's Always Free Ampere allowance is now 2 OCPU / 12 GB / up to 2 instances (was 4 / 24 / 4); added update notes and Oracle docs link; removed unsourced "$100" card hold; title no longer says 24 GB (slug kept)
- `the-origin-of-javascript-from-the-opensource.md`: Netscape open-sourced Communicator/its JS engine in 1998 (not 2002) and that started Mozilla; B's purpose reworded; sources added (Ritchie, Eich & Wirfs-Brock, Mozilla)
- `how-we-overhauled-our-technical-seo-and-schema-architecture.md`: fonts corrected to Instrument Serif/Manrope/DM Mono; ping step now says IndexNow only (Google retired sitemap ping in 2023); llms.txt described as a proposal, not a spec
- GoKwik/checkout posts: GoKwik now claims 20,000+ brands (was 15,000+; Noise removed — not on their site); "up to 40%" conversion; 3.5% Emerging fee applies to all transactions per pricing page; Shopify Help Center link for the draft-order fee exemption
- Sources added: Spiegel Research Center (Judge.me post), GitHub Octoverse 2025 (180M+ developers), Clarity FAQ, Shopify pricing; Shopify "Shopify" plan renamed "Grow"

### Why
- Atul asked for every factual claim on the site to be verified and referenced; unverifiable claims were listed for him to confirm rather than changed
- `src/components/Footer.astro`: added CIN and registered office (Bilaspur, Rampur, UP 244921) on every page, per Companies Act website disclosure; source: public MCA data via falconebiz.com
- `src/pages/index.astro`, `src/pages/services/index.astro`, `AI_CONTEXT.md`: "no kickbacks" promise now also says partnerships (GoKwik, Razorpay, Cashfree) are disclosed up front and don't change recommendations, so it matches the disclosures in the checkout posts
- `src/pages/speed.astro` + `style.css`: when Google PageSpeed fails (quota, bad URL, Lighthouse runtime error, timeout, network), the tool now shows the reason (with Google's own message) and a "Try again" button, instead of a made-up score from a hash of the domain or the saved klickspell.com benchmark. Live results no longer fill in invented apps/scripts/metrics when Google returns none. Timeout raised 25s → 60s
- `src/pages/index.astro`: removed "Founder, SourceBae" from Saswat Panda's testimonial and review schema (he is not linked to SourceBae, per Atul)
- `src/pages/index.astro`: Saswat Panda's role set from his LinkedIn (stealth AI startup founder, ex-Microsoft, HBS); unverifiable "Forbes 30 Under 30" removed
- Removed "ex-HP" from Rajesh Durai (homepage testimonial, Skillbridge case study incl. meta/schema, llms-full.txt), per Atul
- `src/pages/index.astro`: Karan Dubey's role now just "ex-Tealbox Digital" (smallest.ai role unconfirmed), per Atul
- `src/pages/index.astro`: Eden Vidal's title "Founder & CEO" → "Co-founder, Under" (Under LinkedIn: founded 2017 by Eden Vidal and Inbal Lapidot Vidal; no CEO title found)
- Team size wording made consistent: 5 engineers (incl. Atul) + 1 product designer (homepage stat label + team teaser, atul-bhatt profile); "20+ projects shipped" confirmed by Atul
- Speed promise reframed site-wide (15 files: homepage, nav, services hub, speed service, headless, quote builder, speed tool, blog in-article CTA, 4 blog CTAs, Mogra, llms.txt/llms-full.txt): blanket "guaranteed/contractual 90+" → a 90+ target agreed in writing after a free audit, with free re-work if Klickspell's own code/recommendations miss it, plus passing real-user Core Web Vitals. Hard promises softened: "<50 ms TBT" → "<200 ms (Lighthouse 'good')", "sub-1.2s LCP & 0ms CLS" → "passing Core Web Vitals", "<0.8s LCP" → "Fast LCP (inside Google's 2.5s 'good' range)", "99+ Core Web Vitals" (not a real metric) → "passing Core Web Vitals". Why: Atul confirmed a 90+ guarantee isn't achievable for every store
- `services/shopify-speed-optimization.astro`: unsourced hero "Slow stores lose 40% of sales" → "A 1-second store converts 2.5x better than a 5-second one" (Portent 2022); new "Why speed matters" section with three sourced stats (Portent 2.5x, Deloitte/Google +8.4%, Vodafone +8% sales)
- Timelines unified site-wide: landing pages 7–14 days, full Webflow sites 2–4 weeks, custom Shopify 3–6 weeks, headless/full-stack 6–10 weeks, speed sprint 2–3 weeks (was 5–10 / 7–14 business days); every call is 30 minutes (was 15/20 min in places, all linking to the 30-min booking). Files: homepage FAQ + schema, services hub, speed service page, 7 blog posts
- `how-we-overhauled-our-technical-seo-and-schema-architecture.md`: contrast bullet corrected from git history (commits b31073a/4dd3802): added `--accent-on-dark #7B98FF` and raised white-on-dark text opacity, not lime/emerald tokens
- `src/components/Footer.astro`: full registered office address (C/o Ramesh Chandra Bhati, Sody Colony, Bilaspur, Rampur, UP 244921), per Atul
- Unsourced stats softened to experience (Q19): 67% return-policy, 75% token savings, 40–60% slower ARM bench, 95% ERPNext fix rate, "thousands per year", "$200/month", "($350)", "$10M+ GMV"
- `work/mogra-media.astro`: corrected to measured live-site facts (local Lighthouse, Oct 2026): "<35 KB JS" → "~25 KB first-party JS" (114 KB incl. CDN jQuery/Slick/Fancybox); "100/100 SEO & Accessibility" → "100/100 SEO" (accessibility measured 86); removed "sub-second", "60 FPS", "award-winning", "cut onboarding time in half"
- `work/cove-and-lane.astro`: removed unmeasured "45+ updates" stat and "measurable drop in checkout drop-offs"; `work/pragya-vijh.astro`: removed unmeasured "high conversion rates" (Atul has no numbers yet)
- Checkout/GoKwik posts + both quizzes: every vendor figure now linked to the vendor's own page, dated "checked 22 Oct 2026". Corrections from those pages: GoKwik network "200M+" → 220M+ (Kwik Pass; same page also says 50M+); GoKwik "40% RTO reduction" not on gokwik.co → removed; True Elements "134%" quote unsourced → removed; Razorpay network "200M+ saved addresses" → "trained on 100M+ shoppers"; Cashfree "up to 30% RTO reduction" → "90%+ reported by a customer"; Razorpay 0% promo is "first 90 days or first ₹5L, accounts activated from 1 July 2026" (was "under ₹5L/month"); "10 GoKwik products" = 9 on gokwik.co + Kwik Finance lending arm
- `partners/look-beyond.astro`: matched to lookbeyond.sg/imprint and /partners: "founded by Julien Look" → "led by Managing Director Julien Look" (imprint linked); "partners from Europe, South Asia and South East Asia" → partners by specialty (linked), since the site lists no regions
- `partners/look-beyond.astro`: removed the "1,900+ products" figure (unconfirmed), per Atul
- `work/pragya-vijh.astro`: added "First six months live" results from the Medusa order export (17 Apr–22 Oct 2026, test orders ≤₹10 excluded): 273 paid orders, ₹1,082 AOV, 15% repeat customers; revenue deliberately not published
- `src/pages/speed.astro`: PageSpeed API calls now use a dedicated, domain-restricted browser API key (own 25k/day quota) instead of the shared anonymous quota
- `src/pages/index.astro`: removed the 3-item `review` array from the ProfessionalService schema to fix Search Console "Multiple reviews without aggregateRating". Self-serving reviews on a business's own site are not eligible for review rich results, so no aggregateRating was added; visible testimonials unchanged
- `work/noukai-tokyo.astro`: checked against the Noukai repo (git history + code). Phase 1 (14 Dec 2025 – 17 Jan 2026) confirmed; Phase 2 corrected to 13 Jun – 24 Aug 2026 (was Jul – 12 Aug); hiatus "late Jan – mid-Jun". Stack fixes: Vite 5 → 6, Hydrogen 2025.7, React 18; removed "React Server Components" (not used); Cloudinary "f_auto,q_auto:best / adaptive bitrate" → separate desktop/mobile 4K files (no transformations in code); lead-capture route `_index.tsx` → `coming-soon.tsx`; Admin API 2024-04 kept, Storefront version dropped; "monorepo" → "codebase" (no workspaces). Confirmed as-is: model-viewer SSR externalization, -30°→330° orbit, ENTER_EXIT_FRACTION 0.22, CSP nonces, Oxygen GitHub Actions deploy
- `work/klickspell-online.astro`: "230+ dishes" (one café's menu, Café Aananda = 233) → "2,000+ menu items across 64 venues" (2,015 MenuItem entries in live JSON-LD, cross-checked against the database). Ranking claims removed: live India SERP (22 Oct 2026) shows klickspell.online outside the top ~27 for "best smoothie bowl in Tapovan", "ceremonial cacao Rishikesh" and "pet friendly cafes in Rishikesh"; section reframed as target searches, with an honest "still early" note. "Mutual PageRank distribution" → "cross-links"

---

## 2026-10-23 · Antigravity

### Added
- `src/content/blog/startup-benefits-free-credits-india-guide.md`: Comprehensive, grounded guide on free cloud credits (Microsoft Founders Hub, AWS Activate, Google for Startups, Oracle Always Free), DPIIT Startup India benefits and tax exemption reality, MSME Udyam registration protections (MSMED Act 45-day payment rule & Section 43B(h)), Razorpay Rize perks, essential SaaS startup discounts, and state startup policies (UP & Uttarakhand). Written in Atul's personal first-person voice with interactive tooltips, complete glossary definitions, and zero AI cliches.
- Every claim, program figure, and statutory rule is cited with inline official links (checked Oct 2026), plus a dedicated "Sources & Official Portals" index before the glossary.

### Why
- Authored a detailed, practical guide outlining all the free credits, grants, legal protections, and startup programs that a bootstrapped tech company in India (like Klickspell) can avail without VC backing, fully backed by verified official sources.

---

## 2026-10-23 · Claude

### Changed
- Brand logo: text wordmark in `Nav.astro` and `Footer.astro` replaced with the new icon + wordmark WebP (`public/assets/klickspell-logo.webp`, transparent, 564×128). Nav shows it at 34px tall; footer uses `klickspell-logo-dark.webp` (30px), a copy with the black "Klick" recoloured white and the blue icon/"spell" left as-is

---

## 2026-10-23 · Antigravity

### Added
- `src/pages/startup-benefits-quiz.astro` (`/startup-benefits-quiz`): Interactive 5-question tool that determines which free cloud credits, DPIIT startup recognition perks, MSME legal protections (MSMED Act 45-day payment rule & Section 43B(h)), and state grants an Indian company is eligible for. Features live real-time scorecards, estimated rupee values unlocked, and a customized 3-step action sequence.
- `src/content/blog/startup-benefits-free-credits-india-guide.md`: Integrated an inline interactive quick-checker component and jump banner linking directly to the full eligibility tool.

### Why
- Enable readers to interactively test their specific company structure, age, and location to immediately see their exact eligibility and avoid application guesswork.

---

## 2026-11-08 · Claude

### Added
- `src/content/blog/fake-bot-traffic-wont-rank-your-website-on-google.md`: First-person post debunking a viral short video that tells business owners to fake traffic with a Python script, a custom browser and rotating IPs to rank on Google. Covers why direct visits aren't a ranking signal, how Google's click data (Navboost) only comes from its own results pages, Google's "machine-generated traffic" spam policy and manual actions, how bot traffic pollutes GA4 and ad audiences, the residential-proxy risk, and what actually helps ranking (with links to our PageSpeed, technical SEO, Judge.me and Clarity posts). Includes tooltips and a glossary.

### Why
- Atul came across the video and wanted a plain-English answer for business owners who see these "SEO hacks". Facts were checked against Google's spam policies page and public reporting on the 2023 US v. Google trial.

---

## 2026-11-15 · Claude

### Added
- `src/content/blog/ruview-wifi-sensing-esp32-is-it-worth-trying.md`: First-person post on RuView (open-source WiFi sensing with ESP32-S3). Covers what it claims, whether an existing home router works (source of signal yes, sensor no), what Hacker News/GitHub/Home Assistant communities report (including the accusations against the earlier `wifi-densepose` version, flagged as unverified), the project's own README caveats, and a mmWave alternative. Written as research notes: Atul hasn't bought or run the hardware yet, and the post says so. Includes tooltips and a glossary.

### Why
- Atul looked into RuView and asked for a blog post about it. To be updated with real results once he tries it.

---

## 2026-11-23 · Claude

### Changed (UI, pushed to staging as aa1cb72)
- Custom Shopify page matched to the Figma mobile frame (hero title, art spacing, inset case-study box, CTA phone layout)
- CTA grids on the Speed page band and the shared services CTA are interactive like the home "Get in touch" grid (`src/lib/grid-trail.ts` for touch)
- Services menu and mobile menu highlight the page you are on (`aria-current`)
- Buttons ending in an arrow stretch on hover (`src/lib/arrow-buttons.ts`)

### SEO / Core Web Vitals
- Hero artworks were Figma SVG exports wrapping a 1536x1024 PNG (1.6–1.9 MB each, and the LCP image on Home, Services and Custom Shopify). Rendered to WebP at 2x display size next to the originals (`hero-section-lg/mb.webp`, `futuristic-blue-lg/sm.webp`, `shopify/shopping-bag-lg/sm.webp`, 12–97 KB) and swapped in `Hero.astro`, `ServiceHero.astro` and the Custom Shopify page. Pixel difference vs the SVGs ~1/255. Production page weight: Services 2.8 MB → 0.2 MB, Custom Shopify 2.4 MB → 0.2–0.4 MB
- `SelectedWork.astro`: the marquee cloned the live cards on load, which made the browser fetch all 19 lazy screenshots (~3 MB) immediately. Cards are now kept as markup and built from an inert template when placed, so screenshots load on scroll. Home page on load: 3.1 MB → 0.19 MB
- Custom Shopify page: its own four FAQs (the ones in the Figma for this page, from the earlier page version) restored with FAQPage schema, driven from one `faqs` array
- `Faq.astro` phone spacing: 23px padding + 1px border and no gap before the chevron, so questions get the Figma 316px width (items 211/88/88/88 vs Figma 210/88/88/88)
- Blog post `breaking-down-npx-create-react-app…`: in-content `# Node Package Manager` demoted to `##` (page had two h1s)

### Audit notes (no change needed)
- All 102 pages: unique title + description, canonical, Open Graph, valid JSON-LD, no broken internal links, no images without alt, sitemap covers every indexable page; staging builds are noindex + Disallow
- Remaining warnings are title/description length only (mostly blog posts whose own titles exceed 60 chars; the template already drops the brand suffix when it would not fit)

---

## 2026-11-24 · Claude

### SEO: robots.txt, indexing, canonicals, sitemap, schema
- Checked live (klickspell.com) and the staging build: robots.txt valid and allows all; all 101 sitemap URLs return 200, are self-canonical, `index, follow`, no X-Robots-Tag; http and www 301 to https://klickspell.com; `.html` variants canonicalise to the clean URL; unknown paths return a real 404
- **Home FAQPage schema did not match the page** (5 questions not shown, 2 answers different), which Google treats as invalid markup. FAQ content moved to `src/lib/faqs.ts` (`defaultFaqs` + `faqPageSchema()`); `Faq.astro`, the home page, the Speed page and the Custom Shopify page all build from it, so markup and visible text can't drift again
- Home `ProfessionalService`: added `@id` (`https://klickspell.com/#organization`), `logo` (the real logo, 564x128) and `telephone`
- Blog posts: publisher logo was the social card (`og-card.png`); now the real logo
- Free tools (`/speed`, `/checkout-quiz`, `/gokwik-product-quiz`, `/startup-benefits-quiz`): `WebApplication` gets `offers` (price 0) and `isAccessibleForFree`
- Sitemap `<lastmod>` (astro.config.mjs `serialize`): blog posts from their frontmatter (`updatedDate` else `pubDate`), `/blog` from the newest post; other pages intentionally without a guessed date
- Trailing slash: GitHub Pages 404s on `/services/`, `/blog/`, `/partners/`. The 404 page now sends any trailing-slash URL to the same path without it (cannot loop; the page keeps its 404 status and noindex). Redirect stubs (`services/index.html`) were tried and dropped: next to `services.html` they risk GitHub Pages redirecting `/services` to `/services/` and looping

### SEO: on-page pass (titles, share images, headings, internal links, llms.txt)
- Home: added `WebSite` schema (`@id` `#website`, publisher → `#organization`), which Google uses to show "Klickspell" as the site name in results. The retainer service added to the `hasOfferCatalog`
- Share images: the home page shared a Jaxon Lane screenshot, and the case studies shared their 2994x2046 PNGs (~2.4 MB, too heavy for WhatsApp/LinkedIn previews) while declaring 1200x630. Home now uses `og-card.png`; each case study has a 1200x630 JPG cropped from the top of its screenshot (`public/assets/og/work-*.jpg`, 30–87 KB). `BaseLayout` only declares 1200x630 for our own cards (blog covers from dev.to/Medium are other sizes) and adds `og:image:alt`
- Blog post bodies (`src/lib/rehype-blog-content.mjs`): heading levels in imported posts are normalised so the outline starts at h2 and never skips (25 posts had h1→h3/h4/h5 jumps); posts written with ## / ### render unchanged. Body images after the first get `loading="lazy"`, all get `decoding="async"` (old posts loaded every screenshot up front)
- Blog template: in-article CTA title and "Related Engineering Articles" h3 → h2, related post titles h4 → h3 (posts without their own headings jumped h1 → h3). `free-shopify-themes`: raw `<h4>` theme names → `<h3>`. `/quote`: step headings h4 → h3. No visual change (all styled by class/inline)
- Case study hero images: real `width`/`height` + `fetchpriority="high"` (it's the LCP image) and `height:auto` in `.cs-hero-image img`, so the page no longer shifts when the screenshot loads
- Footer Tools column: added the GoKwik Product Finder and Startup Benefits Checker (both were linked from at most one page)
- Meta descriptions over 160 chars shortened: `/gokwik-product-quiz` (185 → 143), `/work/bambrew` (174 → 140, page + Article schema), `/atul-bhatt` (164 → 154)
- `llms.txt` / `llms-full.txt`: added the retainer, the three quiz tools (with the GoKwik/Razorpay/Cashfree referral-partner disclosure), the quote configurator, Bambrew and Klickspell Online case studies, partners and the founder page; article count 60 → 70+

### Audit after this pass
- 0 high / 0 medium issues; no heading skips on any page. Remaining: 37 blog titles over 60 chars and 31 descriptions over 160 (content, needs Atul), remote dev.to/Medium images in old posts without dimensions, and thin pages (`/work/callsara-ai`, `/work/dealshare`, `/work/skillbridge`, `/atul-bhatt` under 350 words)
- Local builds cache rendered Markdown in `.astro/data-store.json`: after changing a rehype plugin without touching `astro.config.mjs`, run `npx astro sync --force` before building (CI builds start clean)

### Cleanup: unused images removed
- Deleted 35 images in `public/` that nothing references (checked by file name against the built site, `src`, `scripts` and public's own text files, so paths built in code count as used): the Figma SVG originals replaced by WebP (hero, service page, shopping bag, plus two unused service page SVGs), JPG/PNG originals of team and testimonial photos (WebP copies are used), PNG screenshots of clients without a case study (WebP copies are used), `blissful-soul` (case study removed), `founder.png/.webp`, `contact/grid-*.webp` (grid is now DOM cells) and `klickspell-logo-dark.webp`. `public/` 72 MB → 31 MB. All recoverable from git history
- Kept: the case study PNGs still used as the Article schema `image` on each `/work` page

### Home: Selected Work rows no longer auto-scroll
- `SelectedWork.astro`: removed the marquee (rows sliding left/right, the repeated decorative cards and the resize rebuild). Both rows now stay still, the first card lines up with the heading, and the rest of a row is reached by swiping or trackpad-scrolling sideways. Filters still re-split the matching projects across the two rows. Groundwork for a hover effect on the cards (to be designed)

### Speed: favicon animation and blog progress bar (after the go-live check)
- Live check after the merge: all 101 sitemap pages return 200, are indexable and self-canonical, have one h1, a unique title and description, valid JSON-LD and no heading skips; all 167 local assets and every internal link resolve; http/www redirect with 301; unknown URLs return 404. PageSpeed (Lighthouse mobile) was the weak spot: Performance 46–66, with 1.5–3.5 s of blocking time on every page
- Cause: the animated 3D favicon (`BaseLayout.astro`). On a GPU canvas the first `toDataURL` took ~600 ms, it ran during page load, and then redrew 20 times a second forever. Now: `willReadFrequently` (CPU canvas, first export ~1 ms), starts after `load` when the browser is idle, each of the 52 frames is drawn once and reused, and reduced-motion users keep the static `favicon.svg`. Looks the same
- Blog posts: the reading progress bar's first update forced a full layout of the article mid-parse (~400 ms task); it now runs on the next animation frame
- Width/height on the team avatars and the testimonial avatars on Cove & Lane, Jaxon Lane and Skillbridge (Lighthouse "unsized images")
- Measured locally (Lighthouse mobile, 2 runs, this machine is slower than Google's): home 46–63 → 76–98, team 58–61 → 73–77, blog post 63–66 → 70–71

### Hero: interactive 3D artwork (now on the home page, 30 Nov; not pushed yet)
- `src/scripts/hero-scene.ts` (Three.js 0.170, built from primitives, no model file): frosted glass cubes with soft blue patches (a gradient map tints the transmitted light), matte white and glossy blue spheres, clear glass disc, two orbit rings with travelling dots, floor shadow. The big cube's orientation is solved from its corners in the original picture. Click and drag turns the composition; it coasts, then eases back to the designed view. Objects float gently; the loop pauses when the hero is off screen or the tab is hidden
- `Hero.astro`: `scene3d` prop (default off). The picture stays as the first paint (LCP) and on phones/tablets, with reduced motion and without WebGL. The scene (~121 KB gzip) is only downloaded after the first mouse move on desktop, then fades in over the picture; the canvas is opaque in `--bg` so it blends invisibly
- Preview page `/hero-3d-test` (noindex, excluded from the sitemap)
- 30 Nov: home page switched on (`<Hero scene3d />` in `index.astro`). Checked: no 3D download before the first mouse move on desktop, none on phones (picture stays), no errors. The preview page stays for now because the orbit logo is still only there; delete it and its sitemap filter once the logo goes live or is dropped
- Orbit logo (preview page only, `Nav orbitLogo`): the two balls of the logo mark travel round its orbit ring (6 s a lap) on top of the triangles, so they are visible for the whole lap (white edge + soft shadow keep them clear of the blue triangle; slightly larger on the near arc, smaller on the far arc); the triangles and wordmark stay still. `klickspell-logo-orbit.webp` is the logo with the balls removed and the ring redrawn where they were (ring fitted as an ellipse from the logo); the balls are SVG circles on that ellipse (`animateMotion`). Reduced motion holds the balls in their original spots
- 3D hero: the blue sphere and the small white sphere now sit on the orbit lines instead of floating next to them. Each ring was re-tilted (solved offline, staying close to the earlier rings) to pass exactly through one sphere at its spot in the picture: the white sphere on the big ring, the blue sphere on the inner ring. Both spheres are children of their ring, so they stay threaded on the line in every pose while dragging. The travelling dots start at the picture's spots (the inner ring's on a free stretch at the right)

### Headless Commerce page rebuilt from Figma (preview only, not pushed)
- `/services/headless-commerce` now uses the shared service-detail components (Figma frame 524:223). Hero and "What every project comes with" strip follow the design, with new artwork `assets/headless/commerce-orbit(-sm).webp`. The design's "ero GMV tax" typo is written as "Zero GMV tax"
- Below the hero: every section of the Figma frame, in its order and with its copy, as asked (Headless Capabilities grid, Proven Authority box, "The numbers behind the decision", "Real core web vitals vs. cloaking", six questions, closing band). In the design this copy is still the Speed Optimization page's, word for word (only the first eyebrow says "Headless Capabilities"), so the page repeats the Speed page below the hero until the design gets headless text. The FAQPage schema follows the six questions; page title, description, Service and Breadcrumb schemas are still the headless ones. The page's previous headless capabilities, Pragya Vijh case study and four FAQs are in git history
- The closing band has the design's single booking button (the old WhatsApp button on this page is gone)
- `ServiceDetailHero`: optional `artPos` and `notesOneLine`; long button labels fit on phones under 360px
- No mobile frame for this page in Figma: phones follow the other service pages
- Hero checked against the Figma frame at 1440 and matched: title 48px under the breadcrumb (`lift={13}`), primary button 16px side padding (`primaryPad`), stats columns 225 / 225 / text width / 225 at 64px gaps from 1440px up. Title, copy, buttons, artwork and stats now sit within 1px of the design. Speed and Custom Shopify heroes unchanged

### Home page checked against Figma, desktop 1:6 and mobile 135:6 (preview only, not pushed)
- Method: every named text layer in today's Figma layer data (exact positions and sizes) matched to the same text on the built page at 1440 and 420px, per section; saved renders for colours
- **How we work** rebuilt from Figma as `HowWeWork.astro` (desktop 66:257, mobile 135:391): title and dark "Get Started" pill on the left, four soft cards with icon, title and copy on the right; stacked on phones. Moved to the Figma position, between Selected work and Client words. The old pre-Figma process grid is gone from the home page (its styles stay in style.css for the retainer page). Desktop matches to the pixel
- **Client words**: phones show the first two quotes and a "Load More" button, as in the mobile frame (all six show without JavaScript). Quote lines 26px; Saswat's and Eden's cards keep the Figma's tighter 104px spacing, the other four 112px; author name and role line heights from the Figma. All six desktop cards and the mobile section now match the frame's sizes
- **Capabilities**: 260px rows and 32px content inset counting the 1px grid lines, 16px number and 25px title lines, link 24px under the copy; phones: cards with a link 28px top and bottom, three-line heading as in the mobile frame, CTA cell 260px
- **Selected work**: cards 323px (image 420 x 221), bands 371px; phones: 278 x 228 cards, pills 40px under the heading, "ALL 19" as in the Figma
- **Why Klickspell**: list and numbers 2–4px higher, 25px titles and 22px description lines, as in the frame
- **FAQ** (all pages that use it): answer 8px under the question and 16px above the card edge; open item 106px desktop / 229px phone, as in the frames
- **Free resources**: phone thumbnails 332 x 200; card titles 22px lines
- **Footer** (site-wide): desktop 682px like the frame (was 706); phones show "Privacy Center • Terms & Conditions" under the copyright, 40px above the bottom, as in the mobile frame
- Kept as they are (earlier deliberate changes): hero button icons and stacked buttons on phones, the current nav bar, the site's approved wording in Capabilities, Why us item 3 (partner disclosure) and testimonial roles, the extra Tools links in the footer
- Figma inconsistencies not copied: Why us item 04 sits 24px tighter than items 01–03; the first mobile "How we work" card is 23px taller than its content; the first desktop testimonial column has a 27px gap (24 elsewhere)

---

## 2026-12-06 · Claude

### Blog: new post on cutting down Claude plugins
- Added `src/content/blog/too-many-claude-plugins-which-ones-i-kept.md`: Atul's first-person write-up of going from 91 Claude plugins / 40 connectors to ~25, grouped by job, with what he kept, what he dropped and why, which ones need a paid service, and a promise of a detailed follow-up after a few weeks of use
- Written per `BLOG_WRITING_GUIDE.md`: real details from the actual audit (91/40 counts, 11 unfinished connectors, Telegram/Discord plugins failing because `bun` isn't installed, Neon with no projects, Supabase with one paused project), clients anonymised, tooltip terms with a matching glossary (all 8 `#g-` anchors checked)
- Remotion licence claim (free up to 3 people) checked against remotion.dev; paid status of OpenRush, Legal Data Hunter, AnythingMCP, Superdesign and AnimatedWebs is stated as "probably" since pricing pages weren't checked
- Not built locally in this session: run `npx astro build` before pushing
- Update (same day): rewrote the post after the actual cleanup. 91 → 44 plugins; new section on official vs community plugins (rule: prefer the official one on a tie; superpowers swapped for Anthropic's feature-dev + code-review; code-modernization, Claude Security and telegram re-added); per-group tables of every kept plugin with its maker and a source link; "still deciding" list; full removed list; tip about the connector checkboxes and the run-code warning on re-adding; new glossary term "Developer tier". All 44 GitHub links taken from Claude's plugin directory data and checked (HTTP 200)
- Added three follow-up posts (same voice/format, glossary anchors checked, no em dashes):
  - `how-to-check-a-claude-plugin-before-installing.md`: checklist from the cleanup (developer tier, instructions-only vs hooks/run-code warning, "can send data to" list, telemetry, paid credits, local dependencies like bun, duplicates, connector checkboxes on removal)
  - `claude-plugins-vs-connectors-vs-skills.md`: explainer using real examples from Atul's setup (own uploaded skill, Gmail/Shopify/ERP connectors, Canva/Slack/Humanize Writing/code-modernization plugin contents)
  - `how-we-connected-claude-to-our-erpnext.md`: the ERP MCP connector, written from `erp.klickspell.com/mcp/README.md`, `compose.yaml` and its commit history (per-user Frappe OAuth, write limits incl. draft-only quotations/invoices, separate Coolify container, timeline 27 Oct to 6 Dec 2026, the merge-conflict crash, Frappe 16 count syntax, hairpin NAT, IP restrictions). No code or repo link published
  - All three dated 2026-12-06; Atul to decide publish dates before pushing
  - Publish dates set every 3 days: plugins post 6 Dec, checklist 9 Dec, explainer 12 Dec, ERP post 15 Dec; "today" wording in the later posts changed to fit

## 2026-12-06 · Claude

### Services page: copy review fixes (branch `copy/services-page-review`)
- Copy only; no layout, colour or brand-stamp changes. Files: `src/pages/services/index.astro` and the `Service*` components
- Title/meta/schema description widened beyond Shopify to match the 9-service catalogue; meta description now benefit + action
- CTAs unified to "Book a free 30-min call →" / "Let's scope this →" (per `BRAND_COPY.md`); "See Service →" became "See what we build ↓"; closing headline "Ready to build what you actually imagined?"
- Softened unverifiable claims: removed "sub-second", "world-class", "silky", "zero animation stutter", "100%" and "0 Apps" (now "No code" / "None")
- Comparison table: less caricatured agency/freelance cells, "Honest advice. Referral partnerships disclosed." replaces "Unbiased"
- Catalogue eyebrow "Core Engineering Capabilities" became "What We Build"; service titles now consistently Title Case; tool cards get their own badge (Estimator / Quiz)
- (Resolved later in this branch: prices added, web products positioning adopted.)
- Follow-up (same branch): reframed the page around "web products" (hero sub, title, meta, schema). Catalogue now 10 services in three groups (Stores / Sites / Apps) with a new Landing Pages & Brand Sites entry (7-14 days), and a ninth chip "I need a landing page"
- Jargon pass: each description is plain-English first; technical terms moved to an "Under the hood:" line, Core Web Vitals and schema glossed in brackets
- Added indicative "From" prices in USD and INR per service plus a GST/final-quote note; same ranges quoted in the FAQ cost answer. Draft figures set by Atul (market-based, roughly half the first suggestion), not yet checked against ERP quotation history. Priced by scope, not location
- Schema offer catalogue now lists SEO, analytics and SEO-ready headless services; FAQ "platforms" answer rewritten in plain language (`src/lib/faqs.ts`, also used on the home page)
- Retainer starting price set to ₹20,000/month (USD kept at $250) by Atul
- Pricing pass (same branch), set from Indian market research (Dec 2026): landing ₹20,000/$500; Webflow ₹60,000/$1,800; Shopify theme ₹1,00,000/$2,500; speed ₹30,000/$500; headless ₹3,00,000/$6,000; retainer ₹20,000/$250 per month; SEO ₹30,000/$500; analytics ₹15,000/$300; custom apps from ₹75,000/$1,000; SEO-ready headless ₹2,50,000/$5,000. INR for India, separate USD list for everyone else (common among Indian studios)
- Prices live in only three places: `ServiceCatalog.astro`, `src/lib/faqs.ts` (also on home page), and the retainer page. The retainer page builds prices from hours x `RATE`; RATE changed from $20-30 to $50-70/hr so the entry plan is $250/mo (about ₹20,000). Its FAQ and "effective rate" tile read from RATE, so they update automatically. That page is still USD-only
- Speed wording: 90+ guarantee removed from the services page (hero tile, catalogue, comparison table, meta/schema). Research showed 90+ mobile is rare on Shopify (0.6-9% of stores depending on sample), so the promise is now a written target agreed after audit, measured on real-visitor Core Web Vitals. Still saying 90+: nav pills, speed/headless/custom-Shopify service pages, quote page, blog CTAs and three posts
- Site-wide 90+ pass: removed the 90+ mobile promise from the nav pills, quote page, speed/headless/custom-Shopify service pages, Capabilities, blog CTA and three posts; now "speed target agreed in writing" / "Core Web Vitals". Kept on purpose: the honest "Do you guarantee 90+?" FAQs, the "cheap 90+ gigs" sections, and the Jaxon Lane case-study label (a real result). Speed page meta no longer says "sub-second"
- Cross-reference pass: added a "marketing site" chip for Webflow; sub-page CTAs now match the page ("Book a free 30-min call →" in `ServiceCtaBand` default and custom Shopify hero); custom Shopify "0 Apps" tile reworded; homepage Webflow card no longer says world-class/silky. Left alone and flagged: "sub-second" in quote.astro, case studies and the real-visitor CrUX cards on speed/headless pages; home page Capabilities still lists 5 capabilities

## 2026-12-07 · Claude

### SEO fixes from site audit (branch `seo-improvement`)
- Homepage `<title>` was brand + tagline only; now topic-first: "Shopify, Webflow & Headless Commerce Development | Klickspell" (`src/pages/index.astro`). H1 and meta description unchanged
- Duplicate WhatsApp post removed: the dev.to import `why-whatsapp-web-doesn-t-work-...-fh3` and the clean-slug copy were both live, both self-canonical and both in the sitemap. Deleted the `-fh3` file and added a redirect to the clean slug in `astro.config.mjs`
- Case-study titles brought in line with the others ("<Name> Case Study — <what> | Klickspell"): Jobs-MS and Taameer Artivists
- Last 90+ wording removed, matching the rest of the site: speed and headless service pages now ask "Do you guarantee a specific Mobile PageSpeed score?" and "...cheap speed optimization gigs on Fiverr?"; integrity section reads "Cheap score-hacking scams" / "What Cheap \"Guaranteed Score\" Services Do"; Jaxon Lane speed claim on `/speed` removed (browser bar shows only "jaxonlane.com"). FAQ answers unchanged. Only "90+" left in `src` is a code comment in `Capabilities.astro`
- Softened the last unverifiable claims on the speed and headless pages: "100% Tracking Integrity" -> "Tracking Stays Intact"; "Passed Real-User CrUX ... sub-second LCP and near-zero TBT" -> "Measured on Real-User CrUX" (judged on real-shopper Core Web Vitals, not a lab score); "keeping tracking 100% accurate" -> "keeping tracking accurate"; speed hero tile "100% Intact" -> "Intact"
- Headless-commerce page: everything below the hero rewritten with headless copy (it was the speed page's copy). Capabilities (engine choice, edge storefront, one cart for products + services, integrations, CMS, SEO-safe migration), case study callout on Pragya Vijh + Noukai Tokyo, results from the Pragya Vijh case study (273 paid orders, ₹1,082 AOV, 15% repeat buyers, Apr-Oct 2026), integrity section on rushed headless builds, six headless FAQs (FAQ schema built from the same list), headless closing CTA. Facts only from the case studies, ServiceCatalog (6-10 weeks, from ₹3,00,000 / $6,000) and AI_CONTEXT. Hero left as is
- Headless hero: "without platform fees" and "$0 / Month platform rent" were only true for Medusa. Sub now names both engines; stats read "Commerce Engine: Medusa or Hydrogen" and "Platform Fees: $0 on Medusa" (Hydrogen runs on the Shopify plan)
- Sub-second promises removed: nav speed pill now "Speed target agreed in writing & app bloat removal"; quote page headless option "fast page transitions"; web-performance topic description. `/speed` result for klickspell.com said "Sub-Second Loading" next to a 1.4 s LCP, so it now shows the real LCP instead (static and live result). Case-study "sub-second" lines softened too (Noukai Tokyo hero + closing, Klickspell Online H1 + server-rendering card, Pragya Vijh RSC card), since none were backed by a measured figure on the page
- Search Console export (last 3 months to 6 Dec 2026) checked: GoKwik posts don't show overlap worth merging (export has no query x page pairs); old `/work/*.html` URLs still get impressions but serve the clean canonical, no change needed
- GoKwik cluster, from the Search Console export (e.g. "gokwik vs razorpay": 102 impressions, position 6.03, 0 clicks; pricing queries common): the two GoKwik pairwise posts get query-led titles and pricing-first descriptions, facts taken from each post's own pricing section, no em dashes. `gokwik-vs-razorpay-magic-checkout-shopify-india`: "GoKwik vs Razorpay Magic Checkout: Pricing, RTO and Which to Pick"; `gokwik-vs-cashfree-checkout-360-shopify-india`: "GoKwik vs Cashfree Checkout 360: Pricing, RTO and Which to Pick". Added the two missing cross-links (Cashfree post -> Razorpay vs Cashfree; RTO post -> three-way comparison). Bodies otherwise unchanged

## 2026-12-16 · Claude

### Performance & Accessibility Retainer page rebuilt from Figma (merged to main)
- Design: Figma frame 561:34. It is named "Custom SHOPIFY DEV" in the file (as are the Custom Shopify and Speed frames), but its content is this page. FAQ (561:407) and CTA (561:451) frames sit next to it and still carry the Speed page's copy, so only their layout is used
- `/services/performance-accessibility-retainer` now uses the shared service-detail components: `ServiceDetailHero` (new illustration `assets/retainer/hero-lg/sm.webp`, cropped from the Figma image fill exactly as the design frames it), `ServiceFeatures` for "The drift problem", `ServiceProcess`, `Faq` (this page's 13 questions, FAQPage schema from `faqPageSchema`) and `ServiceCtaBand`. New page sections from the design: "The numbers" (soft panel with a blue box of six sourced figures), "Three areas" (tick-list cards), "ADA, honestly" (three icon columns and a blue "What we will do" box), "Four ways" comparison table. Icons are the Figma SVGs in `assets/retainer/`
- Hero matches the 1440 frame (artwork 779 / 6px below the title / 541 x 434, button 260px); sections checked against the full-frame render at 1440 and on a 420px phone (no horizontal overflow; the table scrolls sideways)
- Not in the design, kept and restyled to match: How it works, How we test, Where to start (with "not the right fit") and the plan builder (its form keeps the quote page styles; headings switched to the display face). The hero's "Build Your Plan" goes to the builder
- Component additions (other pages unchanged): `ServiceDetailHero` secondary button opens cal.com when it has no `href`; `ServiceFeatures` `subMax` / `gridGap` / `padBottom`; `ServiceProcess` takes eyebrow, title and phases (with an optional timing line)
- Not copied from the design: every stat says "UsableNet, 2025 lawsuit report" (each keeps its real source: WebAIM, CDC, Deloitte & Google); "$100/mo · Speed or accessibility, Essentials" ($100 is the Lite price, so the note says "Lite plan"); typos "Accessible shoping", "Overlays's", "Built or update"; the third "won't tell you" item sitting 15px lower than the other two
- Kept from the earlier page although the design drops it: the "engineers, not lawyers" note and the FTC / Overlay Fact Sheet links, under the ADA box
- Figma API limit (Starter plan) was reached during the build: the drift/numbers section and the table were built from the saved full-frame render and layer geometry rather than the design's code export

## 2026-12-23 · Claude

### AEO/GEO: gap list and AI guide files (A1)
- `SEO_AEO_GEO_ROADMAP_TODO.md`: new "AEO/GEO gap list (audit 23 Dec 2026)" at the top, checked against the live site: AI crawler access (all allowed), sitemap dates, schema, content structure, analytics (none installed), directory profiles
- `public/llms.txt` and `public/llms-full.txt` rewritten from the current site. Removed claims the site dropped in Dec 2026 ("90+ PageSpeed", "sub-second page loads", "zero technical debt", "100% custom"), the unverified "sub-50ms TTFB" figure and "fully conforms to WebMCP" (now lists the four WebMCP tools that exist). Added: legal entity and founding facts, the written-speed-target wording used on the Speed page, starting prices and timelines for all 10 services (from `ServiceCatalog.astro`), the three catalogue services without their own page (linked to `/services#svc-…`), Pragya Vijh results, and PageSpeed figures framed as "at the time of measuring" with the case-study link. Every fact checked against the page it comes from; all links resolve
- Still on the site and not changed here: "sub-50ms TTFB" on the Klickspell Online and Noukai Tokyo case studies

### AEO/GEO: sitemap "last updated" dates for static pages (A2)
- `astro.config.mjs`: static pages (homepage, services, case studies, team, partners, tools, quizzes, `/atul-bhatt`) now get `<lastmod>` = the newest git commit touching the page file or any file its content imports (section components, data such as `lib/faqs.ts`, followed through their own imports). Layout, Nav, Footer, styles and scripts don't count, so site-wide tweaks don't re-date every page. Blog posts keep their frontmatter dates. Sitemap: 107 of 111 URLs dated (was 76); the 4 `/blog/topic/*` pages stay undated (their content changes with new posts, not with a file)
- Safe fallback: on a shallow clone, or if git isn't available, static pages get no date instead of a wrong one
- `.github/workflows/deploy.yml`: checkout with `fetch-depth: 0`, since the default single-commit checkout would give every page the deploy date
- Known effect: a page is re-dated when a shared section component changes (e.g. `/services/custom-shopify-development` shows 16 Dec because `ServiceDetailHero` changed for the retainer page)
