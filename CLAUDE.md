# INNOV8 Projects website

A static, single-page website for **INNOV8 Projects Ltd**, a building company based in Potters Bar, Hertfordshire (Companies House 12370088). Built for GitHub Pages with hand-written HTML, CSS and JavaScript: no frameworks, no libraries, no build step.

Read this before editing.

---

## What has been built

One long page (`index.html`), a privacy notice and a 404 page.

| Section (id) | What it does |
|---|---|
| Header | Logo badge + INNOV8 PROJECTS wordmark, navigation, Instagram link, **Discuss your project** button. Transparent over the hero, turns solid charcoal after it. On phones the navigation is a full-screen menu (native `<dialog>`). |
| Hero | Full-screen photo (different crops for phones and desktops), "Craftsmanship in every detail.", three calls to action, location line. |
| Strip | Scrolling list of services (pauses on hover, stops for reduced motion). |
| `#about` | Who INNOV8 is, the company history (Plumbing 2C → CBA Team → INNOV8 Projects), four facts, photo collage with the logo badge. |
| `#services` | Nine numbered services as an accordion (`<details name="services">`, only one open at a time, no JavaScript). Each has a short description, a list and two photos. |
| `#projects` | Four featured case studies (open full-screen with photos and text), a **before/after slider**, a filterable "Details & finishes" gallery (40 photos, first 12 shown with "Show all"), and an "On site" rail of work in progress. Every photo opens in a lightbox with a link to the original Instagram post. |
| `#why` | Seven panels mixing photos, a review quote and short reasons to choose INNOV8. |
| `#process` | Five steps: horizontal timeline on desktop, vertical on phones. |
| `#reviews` | Rated People rating and three short review quotes, linked to the profile. |
| Instagram band | @innov8projects with six photos linking to the original posts. |
| `#contact` | Contact routes (Instagram DM, service area, Rated People) and the project enquiry form. |
| Footer | Large call to action, logo, description, navigation, services, contact, company details, privacy link. |

---

## Information that still needs confirming with INNOV8

The site only says what could be verified from INNOV8's Instagram, Rated People and Companies House (checked 26 November 2026). These gaps were left open on purpose:

1. **No phone number or email address.** None is published anywhere. The Instagram bio says "DM for quotes", so Instagram is the main contact route. Add them once supplied (see "Update contact information").
2. **No form endpoint.** The enquiry form works without one (see "Project enquiries"), but a Formspree endpoint should be set up before launch.
3. **Website address.** The canonical URL, sitemap and social image use the GitHub Pages address `https://leowestcott.github.io/Innov8Projects/`. Change them if a custom domain is added (see "Deploy").
4. **Case study details.** Locations, briefs and challenges are not published, so they're left out. The new-build size ("six bedrooms, five bathrooms") comes from INNOV8's progress reel ([DFvONfXoEhY](https://www.instagram.com/reel/DFvONfXoEhY/)); confirm it's the same house.
5. **Before/after pair.** The slider uses the old and new kitchen from the apartment renovation post ([DFcsHILIafF](https://www.instagram.com/p/DFcsHILIafF/)). The post implies they are the same kitchen; confirm, and ideally replace with a matched pair (same position, same angle).
6. **Company history.** "Began in 2019 as a plumbing company, traded as CBA Team, became INNOV8 Projects in November 2024" is based on the Companies House name history (Plumbing 2C Ltd → CBA Team Limited → INNOV8 Projects Ltd). Confirm INNOV8 is happy to mention it; it also explains why the Rated People reviews mention "CBA Team" and plumbing work.
7. **Process steps.** The five steps are a sensible outline, not INNOV8's documented procedure. Adjust to how they actually work (for example, whether they always visit before quoting).
8. **Service area.** Instagram says "London & surrounding areas". Rated People reviews come from St Albans (AL2), Barnet (EN5), Hemel Hempstead (HP1), Leighton Buzzard (LU7) and Milton Keynes (MK14). Confirm how far they travel.
9. **Photo permission.** All photos are INNOV8's own Instagram posts. Confirm they're happy for them to be used.
10. **Not claimed:** accreditations, insurance, guarantees, years of experience, architectural design, planning applications, structural engineering. Add only if INNOV8 confirms them.

---

## Project structure

```
index.html              The whole site (edit this for almost every change)
privacy.html            Privacy notice
404.html                "Page not found" (self-contained on purpose, see below)
robots.txt, sitemap.xml SEO files (both contain the live URL, see Deploy)
site.webmanifest        Icons for phones
favicon.svg, favicon.ico, apple-touch-icon.png, icon-192.png, icon-512.png
.nojekyll               Tells GitHub Pages to serve files as they are
.gitignore              Keeps _source/ out of the repository

assets/
  css/styles.css        All styles. Design tokens at the top (see BRAND.md)
  js/main.js            All behaviour (about 5 KB compressed)
  fonts/                Archivo (variable) and Instrument Serif, self-hosted and subset, OFL licences included
  img/
    hero/               Hero crops: hero-wide (desktop) and hero-tall (phones)
    brand/              Logo badge (160/320/640) and the social sharing image og-image.jpg
    exteriors/ interiors/ kitchens/ bathrooms/ staircases/ joinery/ outdoor/ commercial/ progress/

media-library/          Master copies of every photo plus SOURCES.md (where each photo came
                        from, and photos still wanted). Not loaded by the website.

_source/                Raw Instagram downloads (ignored by git; keep locally or delete)
```

---

## Technologies

- Semantic HTML5: one `<h1>`, labelled sections, a skip link, `<details>` for the services accordion, `<dialog>` for the menu, lightbox and case studies, `<input type="range">` for the before/after slider (keyboard and screen-reader friendly with no extra code).
- Modern CSS: custom properties, `clamp()` fluid type and spacing, `color-mix()`, `svh` units, grid and multi-column layouts, `aspect-ratio`, `clip-path` reveals, `content-visibility` on off-screen sections, variable font width (`font-stretch`), `prefers-reduced-motion`.
- Vanilla JavaScript: `IntersectionObserver` for reveals, the header state and scrollspy; a small rAF-throttled parallax; native dialogs; gallery filtering; form validation and sending.
- Images: AVIF with WebP fallback in `<picture>`, responsive `srcset`/`sizes`, explicit width and height, lazy loading below the fold, the hero preloaded with `fetchpriority="high"` and art-directed crops for phones.
- Case study content sits inside `<template>` until a case study is first opened, which keeps the page light.
- Structured data: `GeneralContractor` JSON-LD (name, Potters Bar locality, areas served, Companies House number, Instagram and Rated People profiles, services). No street address and no rating markup, deliberately.
- Zero third-party requests on page load.

Without JavaScript the page still reads well: every gallery photo shows and opens as a plain image, the slider shows the before and after photos split down the middle, and the form tells visitors to use Instagram. The case study pop-ups and the mobile menu do need JavaScript (the cards and section links remain visible).

### Test results (local, 26 November 2026)

Lighthouse 13 against a local server with gzip (closest local match to GitHub Pages):

| | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Desktop | 100 | 100 | 100 | 100 |
| Mobile | 96–99 (three runs) | 100 | 100 | 100 |

Mobile performance varies between runs because of simulated CPU throttling; Largest Contentful Paint (the hero photo) was 2.0 s and total blocking time 70–200 ms. **Run PageSpeed Insights against the live URL after deploying; that's the score that counts.**

Also checked: no console errors; no horizontal overflow at 390 px and 1440 px; mobile menu, case studies, lightbox (buttons, arrow keys, swipe), gallery filters and "Show all", before/after slider, form validation and the no-endpoint fallback all tested in Chrome.

---

## Run locally

Any static server works. From the project folder:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000/>. (The 404 page links to `/Innov8Projects/`, which only resolves on GitHub Pages.)

---

## Update service descriptions

Services are in `index.html` inside `<div class="service-list">`. Each is one `<details class="service">` block:

- `service__title`: the name. `service__tags`: the three words on the right (desktop only).
- Inside `service__text`: an `<h3>` subtitle, one or more `<p>`, then a `<ul>` list.
- `service__media`: two `<picture>` elements (first portrait 4:5, second square; the CSS crops them).
- The first service has `open` so one is expanded on load. `name="services"` makes them close each other.

Also update the matching service in the JSON-LD `hasOfferCatalog` near the top of `index.html`, and the footer "Services" list.

## Add a new project (case study)

A case study has two parts:

1. **The card** in `<div class="featured">`: an `<article class="case">` with a `<button data-case="ID">`. The layout is designed for four cards (large, tall, tall, wide). If you add a fifth, add a matching `.case:nth-child(5)` rule in `styles.css`, or replace one of the four.
2. **The dialog** near the end of `index.html`: `<dialog class="casestudy" id="case-ID">` with its content inside a `<template>`. Copy an existing one and change the title, text, facts (`<dl class="casestudy__facts">`), the photo links in `casestudy__gallery` and the Instagram source links.

Photos in a case study gallery are links with `data-lightbox="case-ID"` (all photos with the same value form one lightbox group). Each link carries `data-avif`, `data-w`, `data-h`, `data-caption` and `data-ig` (the Instagram post). Copy an existing link and change the paths.

## Add or replace photographs

1. Put the best original in `media-library/<category>/<name>.jpg` and note its source in `media-library/SOURCES.md`.
2. Make the web versions at 480, 800 and full width (maximum 1080 unless you have larger originals), in AVIF and WebP, named `assets/img/<category>/<name>-<width>.avif|webp`. For example with ImageMagick and `cwebp`/`avifenc`, or with Squoosh (squoosh.app) by hand.
3. In the HTML, copy an existing `<picture>` and change the file names, `width`/`height` (the real pixel size of the largest version), and `alt` (describe what the photo shows).
4. Keep `loading="lazy"` on everything except the hero.

To **replace the hero**, make two crops (desktop landscape about 1080 × 660, phone portrait about 864 × 1080), save them as `assets/img/hero/hero-wide-*` and `hero-tall-*`, and update both the `<picture>` in the hero and the two `<link rel="preload">` lines in `<head>`.

The **before/after slider** is the `<div class="compare">` in `#projects`: the first `<picture>` is "after", the one inside `compare__before` is "before". Both are cropped to 4:3, so matched photos taken from the same spot work best. Copy the block to add more sliders; the JavaScript picks up every `[data-compare]` automatically.

## Update the gallery and Instagram images

- **Details & finishes gallery** (`<ul id="gallery">`): each `<li class="gallery__item" data-cat="...">` holds a lightbox link. `data-cat` must match a filter button (`kitchens`, `bathrooms`, `staircases`, `joinery`, `interiors`, `exteriors`, `outdoor`, `commercial`). Update the count in the filter button's `<span>` when you add or remove photos. The first 12 photos show by default.
- **On site rail** (`#onsite-rail`): work-in-progress photos, each a `<figure>` with a lightbox link and caption.
- **Instagram band** (`.insta__tiles`): exactly six photos, each linking to its Instagram post.

The site does not embed an Instagram widget (deliberately: widgets are slow and look generic). To add new Instagram photos, download them and add them as above.

## Update contact information

Contact details appear in:

- `#contact` (the `contact__ways` list): add a phone or email as another `<a class="contact__way">`, e.g. `href="tel:+44..."` or `href="mailto:..."`, with an icon.
- The footer "Contact" column.
- The mobile menu footer (`.menu__foot`).
- `main.js` → `INSTAGRAM_DM` (used in form messages).
- The JSON-LD in `<head>`: add `"telephone"` and `"email"` to the `GeneralContractor` object.
- `privacy.html` → "Who we are" (an email address there is strongly recommended).

## Project enquiries (the form)

The form (`<form id="enquiry">`) has two modes, set by its `data-endpoint` attribute:

- **No endpoint (current setting, `data-endpoint=""`):** after validation, the visitor sees their enquiry written out with **Copy enquiry** and **Open Instagram message** buttons. Nothing is lost, but it relies on them sending the DM.
- **With Formspree:** create a free form at formspree.io using INNOV8's email address, then set `data-endpoint="https://formspree.io/f/XXXXXXXX"`. The form then posts directly, shows "Thank you" or an error message, and the photo/attachment field appears automatically. (File uploads need a paid Formspree plan; without one, remove the attachment field.) The hidden `_gotcha` field is Formspree's spam honeypot.

Validation (in `main.js`): required name, valid email, UK phone number (10+ digits), UK postcode format, project type, description of at least 20 characters, consent box. Error messages appear under each field and are announced to screen readers.

## Deploy to GitHub Pages

The repository is **github.com/leowestcott/Innov8Projects** (branch `main`, site files at the root).

1. One-time setup on GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`**. The site then appears at `https://leowestcott.github.io/Innov8Projects/` (the path is case-sensitive).
2. Updates: commit and `git push origin main`. Commits are authored by Leo only: no co-author lines or AI attribution.
3. For a custom domain: add a `CNAME` file containing the domain, set it in the Pages settings, then find and replace `https://leowestcott.github.io/Innov8Projects/` in `index.html`, `privacy.html`, `robots.txt` and `sitemap.xml`, and change `/Innov8Projects/` to `/` in `404.html`.
4. After the first deploy, run PageSpeed Insights on the live URL and submit `sitemap.xml` in Google Search Console.

## External integrations

| Service | Used for | Notes |
|---|---|---|
| Instagram (@innov8projects) | Links, DM link `ig.me/m/innov8projects`, photo sources | No embeds or tracking |
| Rated People | Review quotes and links | Quotes copied word for word from verified reviews (checked 26 Nov 2026) |
| Formspree | Form sending | Not set up yet |

No analytics, cookies or fonts from other servers. If analytics are added later, update the privacy notice.

## Known limitations

- Photos are limited to Instagram's 1080px maximum. They look good on phones and laptops but slightly soft on large desktop screens, the hero especially. Original camera files would fix this.
- The before/after pair was not taken from the same position, so the slider comparison isn't perfectly aligned (the caption says so).
- No phone number, email or form endpoint yet (see the list at the top).
- The 404 page uses absolute `/Innov8Projects/` links, which only work on GitHub Pages under that path.
- `<details name="...">` exclusive accordions need a 2024+ browser; older browsers simply allow several services open at once.
