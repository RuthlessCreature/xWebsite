# CHANGELOG

## Unreleased

### Added
- Seven-language robotic workstation pages at `/{lang}/solutions/robotic-workstation/`. The Spanish page is titled Célula robotizada. The Simplified Chinese page is titled 机器人工作站. Copy stays inside the robotic cell scope already published on the site.
- Laboratory automation industry pages now explain sampling and preparation, sample identity, instrument loading, records and acceptance. They do not add clinical, pharmaceutical or certification claims.

### Changed
- Robotic automation, sampling, manufacturing, mining and the related scenario pages link to the workstation and laboratory pages.
- Spanish and Portuguese wording for the existing robotic-cell scope uses célula robotizada.
- Public project contact is Nicole. The phone 13923387986 is labeled as phone and WeChat, and the direct email is abd.yusuf.ibrahim.mustafa@gmail.com.
- Worker `send_email` and preview email bindings stay on the existing verified destination. The public mailto address is `abd.yusuf.ibrahim.mustafa@gmail.com`.

## 2.0.0 — 2026-09-29

### Changed
- Rebuilt the homepage from technology-led messaging to customer-led sales messaging.
- Reorganized the information architecture around customer problems, deliverables, project cases and conversion.
- Reworked the visual system while retaining the SOE Steady Business design DNA.
- Added eight international project case cards with high-fidelity industrial photography.
- Added persistent and mobile project contact entry points for Yusuf.
- Added seven-language switching: Simplified Chinese, Traditional Chinese, English, Japanese, Spanish, Portuguese and Russian.
- Added browser-language detection and language preference persistence.
- Reworked overseas project messaging for manufacturing, mining, laboratories, logistics and process industries.

### Deployment
- Cloudflare Workers Static Assets configuration retained.
- Production GitHub workflow now runs only when permanent Cloudflare credentials are present.


## 2.1.0 — 2026-09-30

### Added
- Cloudflare Worker SSR layer for multilingual SEO routes.
- Seven localized homepage paths.
- Six solution detail pages per language.
- Eight project-case detail pages per language.
- 105 crawlable localized URLs in the dynamic sitemap.
- Canonical and hreflang metadata.
- Organization, Service and Article structured data.
- SEO-aware language switching that preserves the current page.
- Direct homepage links from solution and project cards to detail pages.

### Deployment
- Verified SSR Worker deployment independently before domain binding.
- Bound `xiaodu.tech/*` to `xiaodu-intelligent-website` using a Cloudflare Worker Route.
- Cloudflare Workers Build succeeded with Version ID `6f2e0027-884b-4f59-bfa3-2ac809e6eebe`.


## 2.2.0 — 2026-09-30

### Added
- Expanded all eight overseas project pages into full case studies.
- Added project overview, customer situation, system approach, engineering scope, acceptance criteria, deliverables, project process and related-solution sections.
- Added seven-language project FAQs.
- Added dedicated multilingual project-case and solution library index pages.
- Added stronger project-specific email and phone CTAs for Yusuf.

## 2.3.0 — 2026-09-30

### Added
- Five multilingual industry landing-page families:
  - Mining & Bulk Materials
  - Precision Manufacturing
  - Laboratory Automation
  - Logistics & Warehousing
  - Process & Heavy Industry
- Added multilingual industry library index.
- Added homepage industry navigation cards.
- Updated dynamic sitemap coverage to 161 localized pages.


## 2.4.0 — 2026-09-30

### Added
- FAQPage structured data for project case studies.
- BreadcrumbList structured data for solution, case and industry detail pages.
- Open Graph image metadata for share previews.
- Twitter Card metadata.
- Localized Open Graph locale metadata.

### Verification
- Worker JavaScript syntax independently validated.
- 148 homepage translation keys checked across all seven languages with zero missing values.
- Cloudflare Workers production deployment succeeded before release documentation update.


## 2.5.0 — 2026-09-30

### Added
- Seven-language project inquiry pages.
- Server-side `POST /api/inquiry` endpoint.
- Unique `XD-YYYYMMDD-XXXXXXXX` inquiry IDs.
- Company, contact, country, project type, budget, timeline and requirement fields.
- Up to five engineering-file uploads with a 4 MiB automatic-email attachment ceiling.
- Cloudflare Email Service integration path through optional `EMAIL` binding.
- D1 inquiry archive integration path through optional `DB` binding.
- Automatic prefilled-email fallback when Cloudflare Email Service is not enabled.
- D1 schema and inquiry-system operations documentation.
- Homepage primary CTAs now enter the inquiry funnel.

### Verification
- Worker JavaScript syntax check passed.
- Inquiry API route included in Worker-first routing.
- Localized indexable URL count increased to 168.
