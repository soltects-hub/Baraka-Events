# MISC Studio reference reconstruction — spec

Branch `design/misc-reconstruction`, built on top of draft PR #111 (`design/visual-redesign-2027`, head `b91dcac`)
so it reuses that branch's clean-up (preloader, marquees and decorative 3D removed). Nothing here is merged or
deployed; the Vercel branch preview is the only place it runs.

Reference: https://miscstudio.nl/ (studied 2026-12-04 at 1440, 820 and 390 px wide; CSS and motion read from source).
Its identity, copy, prices, portfolio, logo, avatar and code are **not** copied. What is reproduced is the design
system (type, scale, spacing, surfaces, components) and the section architecture and motion.

## Design system

| Reference | Baraka build |
|---|---|
| Overused Grotesk 400/500/600, `ss01`, body 500 at -0.02em, headings 500 at -0.05em | Same face (SIL OFL 1.1, licence shipped in `public/fonts/`), subset to Latin, self-hosted |
| Accent #0022ff | Baraka orange **#FF960B**. Orange fills carry #111 text (≈9:1); white on orange fails WCAG, so it is never used. On light surfaces accent *text* uses the reference's own two-tone pattern (ink / soft ink) or a deep orange that passes AA |
| Surfaces: paper #f5f5f5, light #fff, graphite #6a6a6a, void #141414, accent | Same five; `accent` is orange with ink text |
| Dot field (2px square every 24px) and SVG grain on every surface | Same |
| Pill buttons, disc that grows into the hover fill, arrow swap | Same behaviour; primary = orange with ink copy, ink disc |
| Fixed header: brand pill + action pill, `<dialog>` menu with numbered links | Same; the brand pill carries the official logo unaltered on its dark plate |
| Spacing / radius / type tokens (`--gutter` clamp scale, card radius = gutter) | Same values |

## Homepage, in reference order

| # | Reference section | Baraka content (all real) | Anchors kept |
|---|---|---|---|
| 1 | Hero: status line, two-tone title, two buttons, full-width wordmark, dotted mark | "Booking 2027 weddings & events · Gulberg III, Lahore · local time"; title from existing hero copy; Book a consultation / See our work; wordmark BARAKA EVENTS; dotted **arch** mark (our own geometry, not the logo) | `#top` |
| 2 | Dither seam → void | Same | |
| 3 | Statement (words fill on scroll) | Existing about copy: one team from first meeting to the last guest | `#about` |
| 4 | Bento: lead card + 4 numbered cards + tools marquee | Lead: Malik Bilal (real photo) "One team. From first call to the last guest."; 01 Weddings (Mehndi · Barat · Nikkah · Walima), 02 Corporate events, 03 Private celebrations & birthdays, 04 Catering from our own kitchen; marquee of real services and functions | `#experiences`, `#team` |
| 5 | Process dial, pinned, 5 steps | Baraka's real 5 steps: Discovery, Concept & Design, Vendor Coordination, Production, The Event | `#process` |
| 6 | Work orbit (three.js curved screens) | The five described projects from the portfolio page plus a "Your event. Could be next." slot | `#portfolio`, `#gallery` |
| 7 | Pricing, 3 plans | Real menu data only: set menus from Rs 2,200 / person, premium menus up to Rs 6,700 / person (min. 200 guests), full planning quote on request | `#menu` |
| 8 | FAQ, sticky head, grouped `<details>` | `src/lib/faqs.ts` (unchanged, still feeds FAQPage schema) | `#faq` |
| 9 | Contact: sticky head + form panel | Existing Formspree form, same field names, same conversion events; real email, phone, WhatsApp, address | `#contact`, `#location` |
| 10 | Footer: closing CTA, columns, dotted wordmark | Real links, socials, address; dotted "BARAKA" | |

Reviews (`#testimonials`) are real Google reviews; the reference has no reviews section, so they are kept as a quiet
light section between the work and the pricing rather than dropped.

## Inner pages

Reference service-detail template → `/services/:slug`; graphite hero → About, Team, Experiences, Portfolio, Gallery,
Venues, Vendors, Contact; journal (void hero, post cards) → `/blog`; light article → `/blog/:slug`.

## Not reproducible, and why

- **WebGL glass loader** on first visit: tied to the reference's own logo; replaced by the shutter intro only.
- **About page "secret weapon" product scrub**: depends on a product Baraka does not have.
- **Case-study pages**: Baraka has no case studies; work links go to the portfolio and gallery.
- **Sound toggle**: the reference's music button has no Baraka equivalent.

## Protected

SEO titles, descriptions, canonicals, structured data, sitemap, llms.txt, redirects, URLs and internal links; GA4
`generate_lead`, Google Ads contact conversion, WhatsApp/call/email tracking (`data-lead-placement`), floating
WhatsApp; contact form field names and behaviour.
