# INNOV8 Projects — brand and design system

How the website looks and why. The values here match the tokens at the top of `assets/css/styles.css`; change them there and the whole site follows.

---

## Brand personality

INNOV8 should read as an established architectural building company, not a tradesperson's brochure. The tone is:

- **Precise.** Clean lines, generous spacing, nothing decorative without a reason.
- **Crafted.** Warm materials (oak, brass, stone) in the photography; bronze in the interface.
- **Confident, not loud.** Big statements in few words. No "best builders in the area".
- **Honest.** Real projects only. Every photograph is INNOV8's own work.

Copy is plain British English, active voice, short sentences. Headlines pair an uppercase statement with one italic serif phrase ("Craftsmanship in *every* detail", "Selected *work*").

## Logo usage

The existing INNOV8 logo is kept exactly as INNOV8 uses it on Instagram: a circular metallic badge with a city skyline, bronze rings, the INNOV8 PROJECTS wordmark and "Building the future today".

| Asset | File | Use |
|---|---|---|
| Original | `media-library/brand/innov8-logo-original.jpg` | Master copy (1080 × 1080, dark background) |
| Badge, transparent | `media-library/brand/innov8-badge.png` | Master for all badge sizes |
| Web badge | `assets/img/brand/innov8-badge-160/320/640.avif|webp` | Header (44px), About section, footer |
| Social image | `assets/img/brand/og-image.jpg` | 1200 × 630, badge beside the hero photo |
| Favicon | `favicon.svg` and PNGs | Simplified mark drawn from the badge: bronze ring, skyline, base bar |

Rules:

- The badge is detailed, so it is never shown smaller than 40px, and always on a dark background (charcoal or graphite) so its dark field blends in.
- At small sizes the badge is paired with a typeset **INNOV8 / PROJECTS** wordmark in Archivo at its widest setting (125%), echoing the wide letterforms of the logo. The wordmark is never used without the badge in the header.
- Don't recolour, stretch, outline or place the badge on light photography.
- **Recommended:** ask INNOV8 for a vector (SVG/PDF) version of the logo. The current badge is a raster image; a vector version would be sharper on large screens and in print.

## Colour

Refined from the brief's starting palette after sampling the logo: the logo's background is a warm charcoal (about `#2F2E2C`) and its rings are bronze, so the neutrals were warmed slightly to match.

### Primary palette

| Name | Hex | Token | Used for |
|---|---|---|---|
| Deep charcoal | `#1E1D1B` | `--charcoal` | Header, hero, services, process, Instagram band, dark text |
| Graphite | `#2F2E2B` | `--graphite` | Footer, "Why" panels, image placeholders |
| Warm stone | `#D4CCBE` | `--stone` | Light panels, text on dark |
| Architectural off-white | `#F5F3EE` | `--offwhite` | Page background, text on dark |
| Muted bronze | `#A88962` | `--bronze` | Primary buttons, rules, icons, focus rings, accents on dark |

### Secondary palette

| Name | Hex | Token | Used for |
|---|---|---|---|
| Light stone | `#E6E0D5` | `--stone-2` | Alternate section background (Why, Reviews) |
| Light bronze | `#C7A97F` | `--bronze-light` | Italic accents and labels on dark backgrounds |
| Bronze ink | `#7A5F3C` | `--bronze-ink` | Bronze text on light backgrounds (meets WCAG AA) |
| Soft grey | `#A9AAA5` | `--grey` | Secondary text on dark |
| Grey ink | `#5F5E59` | `--grey-ink` | Secondary text on light |
| Graphite 2 | `#3A3935` | `--graphite-2` | Spare dark tone |

Contrast: body text and labels meet WCAG AA throughout (Lighthouse accessibility 100). Plain `#A88962` bronze is for text on dark only; on light backgrounds use bronze ink.

## Typography

Two self-hosted, subset font files (OFL licence), about 87 KB together:

| Role | Font | Settings |
|---|---|---|
| Display, headings, labels, body | **Archivo** (variable: weight 100–900, width 62–125%) | Headlines: uppercase, weight 600–650, width 112–125%, tight tracking (−0.02 to −0.035em). Labels: 0.72–0.82rem, uppercase, tracking 0.12–0.2em, width 112%. Body: weight 400, 1rem–1.1rem, line height 1.6. |
| Accent | **Instrument Serif** (italic and regular) | One italic phrase per headline, the review quotes, the Instagram handle, the alternate words in the scrolling strip. |

The width axis does the work of a second sans-serif: the same family runs from expanded architectural headlines to normal-width body text, so the site stays coherent and light.

### Type scale (fluid, `clamp()`)

| Token | Min → max | Typical use |
|---|---|---|
| `--step--1` | 0.82 → 0.88rem | Labels, captions |
| `--step-0` | 1 → 1.1rem | Body |
| `--step-1` | 1.2 → 1.45rem | Lead paragraphs, small headings |
| `--step-2` | 1.5 → 2.1rem | Card titles, quotes |
| `--step-3` | 1.9 → 3.1rem | Sub-section titles |
| `--step-4` | 2.4 → 4.6rem | Section headlines |
| `--step-5` | 2.9 → 6.6rem | Footer statement |
| Hero | 2.1 → 7rem | Hero headline only |

## Spacing system

Fluid spacing tokens, used for every gap and padding:

| Token | Value |
|---|---|
| `--space-2xs` / `--space-xs` / `--space-s` | 0.375 / 0.625 / 1rem |
| `--space-m` | 1.25 → 1.75rem |
| `--space-l` | 2 → 3rem |
| `--space-xl` | 3 → 5.5rem |
| `--space-2xl` | 4.5 → 9rem (section padding) |
| `--gutter` | 1.15 → 3rem (page edges) |

Content width is 1360px (`--max`); the header and hero run to 1500px. Layouts use a 12-column grid for the featured projects and Why panels, deliberately asymmetric (7 + 5, 5 + 7, 4 + 4 + 4).

## Buttons and links

| Style | Class | Use |
|---|---|---|
| Primary | `.btn` | Bronze fill, charcoal text. Main calls to action. |
| Ghost | `.btn--ghost` | Outline on dark backgrounds (hero, mobile menu). |
| Dark | `.btn--dark` | Charcoal fill on light backgrounds (form submit). |
| Line | `.btn--line` | Outline on light backgrounds. |
| Text link | `.text-link` | Uppercase label with an underline that shortens on hover. |

All buttons: minimum 52px tall (44px in the header), uppercase Archivo 0.82rem with 0.14em tracking and 112% width, square corners (2px radius). On hover an off-white (or bronze) panel wipes across from the left and the arrow nudges right.

## Image treatments

- **Real work only.** Every photo is INNOV8's own. Crops and resizing only; no retouching that changes the work. Camera watermarks are cropped out.
- **Varied scale.** Full-screen hero; large case study cards in different ratios (5:4, 4:5, 16:11); a masonry gallery with alternating ratios; small supporting images in the services.
- **Dark overlays** only where text sits on a photo (hero, Why panels, gallery captions), as gradients rather than flat tints.
- **Mask reveals.** Images in key positions are revealed with a clip-path wipe from below while scaling from 118% to 100%.
- **Hover:** a slow 4–6% zoom inside a fixed frame.
- **Formats:** AVIF first, WebP fallback, 480/800/1080px widths, explicit dimensions.

## Animation principles

- Purposeful and slow-out (`cubic-bezier(0.16, 1, 0.3, 1)`), 0.4–1.4s. Nothing bounces.
- On load: the hero photo settles from 112% scale, the grid lines draw down, the headline lines rise in sequence.
- On scroll: content fades and rises 28px; key images unmask; the process line draws across.
- Ambient: the services strip scrolls slowly (pauses on hover); the dashed ring around the About badge turns very slowly; gentle parallax on the hero and About images.
- Only `transform`, `opacity` and `clip-path` are animated, so motion stays smooth and doesn't hurt performance.
- **Reduced motion:** with `prefers-reduced-motion`, all animation and parallax switch off and everything is shown immediately.

## Components

| Component | Notes |
|---|---|
| Section head | Index label ("02 — Services") + display headline with one serif phrase, lead paragraph aligned right on desktop. |
| Header | 72px; transparent with a hairline over the hero; charcoal with backdrop blur after it. Active section underlined in bronze. |
| Service accordion | Numbered rows with large uppercase titles, three-word tags and a + icon that turns into a bronze × when open. |
| Case study card | Photo with "N photos" tag and a "View project" label that slides up on hover; title with serif phrase; type label; summary. |
| Case study dialog | Full screen, sticky charcoal bar, hero photo, text with facts table, mosaic gallery, call to action band. |
| Gallery | Pill filter buttons with counts; masonry with captions on hover (always visible on touch screens). |
| Before/after | 4:3 frame, off-white divider and round handle, Before/After labels; driven by a native range input. |
| Why panels | Photo panels with gradient, stone panels with diagonal linework, a graphite quote panel and a bronze panel. |
| Process | Bronze-ringed numbers joined by a line (horizontal on desktop, vertical on phones). |
| Quote card | Off-white card with bronze top rule, large serif quote, name and source. |
| Form | White fields with a fine charcoal border; bronze focus ring; uppercase labels; inline error messages. |
| Footer | Huge statement, four columns, legal line and an outlined INNOV8 wordmark bleeding off the bottom. |
