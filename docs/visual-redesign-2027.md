# Visual redesign 2027: plan

Branch `design/visual-redesign-2027` (from `main` at `adf04c7`). Draft PR and Vercel preview only: no merge, no production deploy.

## 1. Current design problems (audit of production, 4 Dec 2026)

- **Mostly black, and the same black everywhere.** Five near-black shades plus champagne, bronze and ivory. The page reads as one long dark template rather than a brand.
- **The homepage is 22,600 px tall at desktop width.** Two scroll-locked sections (services at 340vh, the horizontal portfolio) leave whole screens empty while the visitor scrolls.
- **Effects stand in for design:**
  - a splash screen, a magnetic cursor-following button, 3D tilt cards and a 3D "archive" fly-through;
  - a hover-mask before/after with 3D tilt, and a 3D food-menu deck with floating, spinning ingredients;
  - diagonal text ribbons, a neon outline wordmark, film grain, radial glows behind most headings, and gradient-lit buttons with glow and sweep;
  - word-by-word reveals on every heading, and parallax on three sections.
- **Template patterns:**
  - a tiny tracked uppercase label above every heading;
  - "Heading, *italic accent phrase*" in every section, and centred heading + paragraph + cards;
  - rounded cards with 1px champagne borders and soft shadows;
  - pill buttons, and five-star icons with no rating behind them.
- **Generic copy in places:**
  - "The House of Baraka", "The Atelier", "Production, in motion", "Scroll = Camera", "Enter the archive", "Yours is next";
  - a camera-pan readout ("pan +12°").
- **Navbar and footer:**
  - the navbar is transparent over the photography and turns to dark glass with blur on scroll;
  - the footer is a dark link grid under a giant neon wordmark.

## 2. Colour system

Palette: **Shock Orange `#FF6A00`, Pure White `#FFFFFF`, Deep Black `#111111`.** No champagne, bronze or ivory; no gradients or glows.

Contrast is checked rather than assumed:

| Pair | Ratio | Rule |
|---|---|---|
| Black on orange | 6.6 : 1 | All text on orange is black. Every orange button has black text. |
| Orange on black | 6.6 : 1 | Orange may be used for text and labels on black. |
| White on orange | 2.9 : 1 | **Fails WCAG AA, even for large text.** Never used. |
| Orange on white | 2.9 : 1 | **Fails.** On white, orange is a fill, a rule or a block, never text. Links on white are black with an orange underline. |

This means the brief's "Main CTA: orange buttons and white text" is built as orange buttons with **black** label text, with white body text around them.

There are three section tones (`tone-white`, `tone-orange`, `tone-black`). Each one redefines the existing colour tokens, so every page follows. White is the site default, so orange and white dominate and black is used for contrast.

## 3. Section-by-section: homepage

The order is changed so the colours alternate deliberately; every section anchor (`#about`, `#experiences`, `#portfolio`, `#gallery`, `#process`, `#team`, `#testimonials`, `#faq`, `#contact`) is kept.

| # | Section | Tone | Layout |
|---|---|---|---|
| 1 | Navbar | White | Logo on its own black plate (see 4), black Raleway links, orange underline for the current page, black "Book a consultation" button |
| 2 | Hero | **Orange** | Asymmetric split. A very large black Garamond H1 (exact current wording), short intro and two buttons on the left. On the right, a tall photo block made of the three existing hero photographs, cut square-edged and stepped. No overlay, glow or grain. |
| 3 | The functions | Black strip | A static line: Mehndi · Baraat · Nikkah · Walima · Corporate · Private. No marquee. |
| 4 | Services (`#experiences`) | White | Three editorial rows (weddings, corporate, private), alternating image left/right with large numerals, an orange rule and the current descriptions. The corporate event types follow as a plain list. No pinning. |
| 5 | Portfolio + gallery (`#portfolio`, `#gallery`) | **Black** | One asymmetric grid of real photographs (a large frame plus smaller ones) with short factual captions, and links to Portfolio and Gallery. Replaces the horizontal scroll-jack, tilt cards, 3D archive and auto-looping rail, which repeated the same photos four times. |
| 6 | Before & after | White | Two photographs side by side, labelled Before and After. No hover mask and no tilt. |
| 7 | About (`#about`) | **Orange** | Black type. Two columns: the current copy and internal links, and one photograph. The four facts are set as a black-ruled list. No parallax or clip mask. |
| 8 | Menus (`#menu`) | Black | The same menus and owner-confirmed prices. Flat tabs and one card; the 3D deck and floating ingredients are removed. |
| 9 | Process (`#process`) | White | Five numbered steps in a two-column grid, separated by black rules. No scroll-drawn line. |
| 10 | Team (`#team`) | Black | The current leadership profile. |
| 11 | Testimonials (`#testimonials`) | White | The three real Google reviews shown together as quotes, with no carousel and no star icons. |
| 12 | FAQ (`#faq`) | White, ruled off | The same eight questions, the same markup and the same FAQPage data. Orange plus/minus marks. |
| 13 | Contact (`#contact`) | **Black** | The main CTA. White type, orange buttons with black text, and the same form and tracking with flat inputs. |
| 14 | Location | White | The current map and details. |
| 15 | Footer | **Orange** | Black type. |

The splash screen ("Walima" intro) is removed.

## 4. Navbar and footer

**Logo (unchanged).** The official logo is orange and white on transparent. On white its "E" and lettering disappear, and on orange its "B" disappears. Recolouring needs owner approval, so the logo stays exactly as it is, on its own black plate: a solid black block at the left of the navbar and at the top of the footer. It reads as a deliberate brand mark, not a workaround.

**Navbar:**
- **Bar:** solid white with a 1px black rule at the bottom. No transparency, blur or glass, and no entrance animation.
- **Links:** black Raleway; the current page is marked with an orange bar.
- **Services menu:** a flat white panel with black type and the same 11 links.
- **Button:** a black "Book a consultation" button.
- **Mobile menu:** a full-screen orange panel with black Garamond links, the services list and the phone and email.

**Footer:**
- an orange field with black type;
- a large black "Baraka Events" set in Garamond, replacing the neon outline;
- the same columns and links (every nav, service and social link is kept), plus the address, phone and email.

## 5. Content improvements

- **Rewritten:** decorative eyebrows and generic headings.
  - "The House of Baraka" becomes "About us"; "The Atelier" becomes "Who runs it"; "Production, in motion" is dropped.
  - "Scroll = Camera", "Enter the archive", "Yours is next" and the pan readout are removed.
  - Most eyebrows are replaced by section numbers or removed.
- **Unchanged** (SEO content):
  - page titles, descriptions, canonicals, H1s and structured data;
  - the service, blog and FAQ text, internal links and URLs.
- **Nothing is invented.** No new claims, numbers, clients, reviews, prices or offers.

## 6. Animation and 3D reduction

**Removed:**
- the splash screen;
- the magnetic buttons and pill buttons;
- 3D tilt (design cards, before/after);
- the 3D archive fly-through, the 3D menu deck, and the floating and spinning ingredients;
- the gallery page's 3D drum, replaced by a flat grid of the same photographs;
- the diagonal ribbons and the neon wordmark;
- parallax (about, contact, portfolio) and the scroll-locked sections;
- the auto-rotating carousels;
- glows, grain and gradient text.

**Kept:**
- a short rise (position only, never opacity) as a block scrolls in, only in browsers with scroll timelines and fully off under reduced motion;
- hover states (underline, image darkening);
- smooth scrolling for in-page links, because the navigation depends on it.

## 7. Safety

- **Preserved:**
  - URLs, titles, descriptions, canonicals, robots, H1s, JSON-LD, the sitemap and `llms.txt`;
  - redirects and internal links;
  - the contact form and its Formspree wiring, WhatsApp, call and email links;
  - GA4 `generate_lead` and the Google Ads WhatsApp conversion.
- **Checked before the PR is opened:**
  - a metadata diff against production (0 changes required) and the sitemap and `llms.txt` byte-compared;
  - the 35-check lead-tracking suite;
  - layout checks on every page at desktop, tablet and phone widths (no horizontal scroll, tap targets, no JS errors);
  - automated contrast checks;
  - screenshots.

## 8. QA results (4 Dec 2026, local production build of this branch)

| Check | Result |
|---|---|
| `tsc -b`, `eslint .` | clean |
| `npm run build` + prerender | 56 routes prerendered, 0 skipped |
| SEO metadata diff vs production build (title, description, canonical, robots, og:url, H1, JSON-LD types), all 56 pages | 0 changes, 0 invalid JSON-LD |
| `sitemap.xml`, `llms.txt`, `robots.txt` | byte-identical |
| Links in prerendered HTML (internal, external, `tel:`, `mailto:`), every page | none lost |
| Lead-tracking suite (WhatsApp, call, `generate_lead`, Ads WhatsApp conversion, contact form) | 35/35. The form-success check needs a Formspree endpoint compiled in, so it was run against a build with a test endpoint; production still has none (owner item). |
| Horizontal overflow, 56 routes × 1440 / 1024 / 768 / 360 px | 0 |
| JavaScript errors, same matrix | 0 |
| axe-core WCAG 2 A/AA, 56 routes × desktop + phone | 0 violations (after fixing two contrast findings) |
