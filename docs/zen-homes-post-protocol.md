# Zen Homes Post Protocol
Version 1.1 | 16 December 2026 | Applies to all future Zen Homes Global posts

## 1. Scope and classification
Apply this checklist to every new portfolio or insights publication and material update. Classify as independent editorial research, prospective commercial opportunity, or authorised listing. Never imply a mandate or partnership without evidence. For prospective opportunities, showcase, capture and qualify demand, then approach the developer; do not initiate outreach automatically.

## 2. Estate Lens research
Establish project identity, developer/legal promoter, location, regulatory registration, status, land and unit areas, configurations, masterplan, layouts, amenities, connectivity, pricing and payment terms, delivery timeline and risks where relevant. Prioritise official regulator, developer and architect sources; use independent sources for cross-checking. For unidentified advertisements shortlist at least three plausible projects, compare location, plans, dimensions, pricing, handover and regulatory records, document eliminations and withhold definitive identification until supported. Record source URLs, dates, discrepancies and missing documents. Distinguish verified facts, marketing claims, third-party data and assumptions. Rental/yield analysis must distinguish actual comparable evidence from illustrative scenarios, disclose costs, vacancy and limitations; never promise returns.

## 3. Website publication
Use the existing Zen Homes design, navigation, typography, responsive article structure and footer. Publish a dedicated canonical page under Portfolio Intelligence or Insights as appropriate; add newest-first dated index entry, SEO title/description, canonical, social metadata and Article structured data. Update relevant sitemap/feed and cross-links where supported. Include source register, research date, Estate Lens credit, clear enquiry CTA and project-specific reference. Default to no public pricing for prospective portfolio opportunities; use dated, sourced prices in analytical posts only where relevant and clearly qualified. Do not claim special pricing without authority.

## 4. Visual assets
Use authenticated developer/architect assets with appropriate reuse rights, attribution and captions; distinguish renders from completed photographs and approved drawings from marketing plans. Include available masterplans, layouts, elevations, interiors and amenity references in full-width readable figures with full-resolution links. If rights or authenticity are unresolved, link to the original source and use clearly labelled original editorial illustrations; never invent official plans. Independent design concepts must be separately credited and labelled as conceptual, not developer offerings.

### 4.1 Comprehensive visual coverage — mandatory
For every project portfolio and relevant project-based insight, build an asset register across the developer, architect, regulator, official brochures, reputable listing galleries and official project videos. Include every distinct, relevant, authenticated and appropriately licensed available asset in both the website and branded PDF, not merely a hero image or external links. Cover aerial views, masterplan, site/location maps, phase and plot layouts, each available unit type and floor level, elevations, exterior architecture, interiors, clubhouse, amenities, landscaping and dated construction photographs where available. Deduplicate and exclude unrelated, low-quality or misleading imagery. Record source URL, asset category, provenance, reuse status and whether it is a render, photograph, marketing plan or approved drawing. Use full-width expandable figures on the website and readable, appropriately sized images in the PDF; give detailed plans dedicated pages where needed. Expand presentation length to accommodate the actual asset inventory rather than imposing a fixed page count. Where rights, provenance or original files are unresolved, link to the source and explicitly record the missing asset and reason; do not invent or substitute generic imagery. Never label a conceptual drawing as an official plan. Complete visual QA on both website and PDF before declaring the post complete.

## 5. Downloadable client presentation — mandatory
Every new substantive portfolio or insights post must have a relevant branded downloadable PDF, following the Arabian Hills Estate precedent. For short updates or non-project posts, use an appropriate existing related presentation or a concise topic-specific PDF; document any explicitly approved exception. Include relevant overview, verified facts, architectural references, layouts where available, analysis, risks, sources, date, CTA and disclaimers. Keep public PDF free of unsupported claims and confidential material. Review readability, links and page layout before upload.

## 6. OM4Biz lead-download integration
Store PDF in private Supabase storage; register a unique document identifier in the existing OM4Biz lead-download system. Reuse the established Arabian Hills form and server-side delivery pattern: complimentary download, mandatory full name and international mobile/WhatsApp, mandatory data-processing consent, optional separate marketing consent (unchecked), honeypot, no account/email/OTP requirement. Use existing privacy notice and secure signed URL; do not expose storage secrets or make the bucket public. Validate inputs server-side and ensure project attribution and lead recording. Do not copy a different project's document identifier. Confirm backend registration and permissions before enabling the form. Never claim download readiness until tested.

## 7. Deployment and QA
Inspect existing repo conventions and current branch before edits. Preserve unrelated content. Commit and push page, index, metadata and related changes; verify production deployment and live page, mobile layout, images, links, index visibility, enquiry route, and PDF download/lead recording with a clearly labelled test where permitted. Do not send marketing or contact developers without approval. Report commit, live URL, PDF status, test results and outstanding blockers; distinguish pushed from deployed and tested. A post is not fully complete until required PDF and lead flow work, unless an explicit exception is approved.

## 8. Promotion and demand validation
Prepare LinkedIn/Instagram copy and relevant visuals after publication QA. Do not automatically publish social content unless authorised. Track project-specific enquiries and PDF downloads; qualify intent, budget and timeline. For prospective opportunities, approach developer only when authorised and meaningful demand exists. Do not treat downloads alone as qualified buyers.

## 9. Release checklist
- [ ] Research and source register complete; gaps disclosed
- [ ] Classification, claims and visual rights reviewed
- [ ] Comprehensive asset register, website gallery and PDF visual coverage checked; missing assets and reasons documented
- [ ] Dedicated page and correct index entry
- [ ] SEO, canonical, cross-links and applicable feed/sitemap
- [ ] Branded PDF reviewed and privately uploaded
- [ ] Unique document ID and OM4Biz form integrated
- [ ] Consent and secure download flow tested
- [ ] Project-specific enquiry route tested
- [ ] Commit/push and live deployment verified
- [ ] Mobile and desktop QA
- [ ] Social launch assets prepared where relevant
- [ ] Final status and exceptions reported

Reference implementation: `arabian-hills-estate/index.html` and `portfolio.html`. Apply this protocol to The Skye as the next outstanding implementation; its PDF and lead-download integration remain pending at adoption.
