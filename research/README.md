# How kinsey.pro works

Crawled on 2026-11-29 with one agent per page. Per-page reports are in `pages/` and raw dumps in `raw/` (raw is gitignored and rebuilt by `node tools/extract-cargo.mjs <slug>`).

## Platform

- **Cargo 3** (cargo.site), site id `3601703`, domain `kinsey.pro`. It is a single-page app: `build.cargo.site/frontend/<build>/index.js` plus Cargo CSS.
- **No API is needed.** Every HTML response embeds the full page data as `window.__PRELOADED_STATE__`, with:
  - `pages.byId[id].content`: the page body as HTML with custom `<media-item hash="…">` tags plus `gallery-grid` / `column-set` / `marquee-set` wrappers.
  - `pages.byId[id].media[]`: metadata for every file the page uses or has stored (hash, name, width/height, mime type, Vimeo/YouTube `url`/`url_id`/`url_thumb`, mp4 `poster`).
  - `site`, `siteDesign`, `css.stylesheet`: global design (fonts, colours, noise background).
- Every fetch also includes the pinned pages `menu-1` (nav), `contact` (beige strip) and `footer`.

## Pages

| Slug | What it is | Media |
|---|---|---|
| `/` = `main-scroll` | Home: pairs of GIF loop + Vimeo film | 20 blocks: 10 Vimeo, 9 GIF, 1 JPG |
| `documentary` | 4 written chapters + stills + films | 44: 31 img, 7 GIF, 5 Vimeo, 1 YouTube |
| `portraits` | Intro text, 7 gallery grids, "Room Series" statement | 36 img (all 2:3 / 3:2) |
| `commercial` | GIF/Vimeo pairs, reel crops, stills | 25 placed + 33 unused |
| `beauty` | GIF/Vimeo pairs, stills | 20 blocks |
| `bio` | Long bio, 8 photos (Kinsey on set, NatGeo cover) | 8 img |
| `cv` | One image: `Kinsey-Cv.jpg` (transcribed in `pages/cv.md`) | 1 img |
| `contact-form` | Not a page: a client-side modal that POSTs `{from, site_id, message}` to `cargo.site/dispatch/notifications/sendContactMessage` | none |
| `example-project` | **404.** Five GIFs on the home page link here. Dead link left over from the template | none |

The sitemap lists 10 URLs. `/rss` returns 404. No hidden pages were found.

## How media is embedded

All media stays on Cargo's CDN or on Kinsey's Vimeo account. Nothing is self-hosted. URL patterns, verified 2026-11-29:

| Kind | URL | Notes |
|---|---|---|
| Image | `https://freight.cargo.site/w/{width}/q/{quality}/i/{hash}/{name}` | Resized on the fly. `/original/` returns 400 for images |
| GIF | `https://freight.cargo.site/t/original/i/{hash}/{name}` | `/w/` does **not** resize GIFs; you always get the full 10–16 MB file |
| mp4 | `https://freight.cargo.site/m/{hash}/{name}` | Poster image via the image pattern with `poster.hash` |
| Vimeo | `https://player.vimeo.com/video/{url_id}` | Kinsey's own Vimeo Plus account. oEmbed works: `vimeo.com/api/oembed.json?url=…` |
| YouTube | `https://www.youtube.com/embed/{id}` | Only the NatGeo episode |

Notes:
- **Bot blocking.** freight.cargo.site returns **403 to a `HeadlessChrome` user agent**, and Vimeo shows a bot wall to curl and headless browsers. Normal browsers are fine. Automated screenshots therefore show missing images; that is not a bug in the site.
- **Page weight.** GIFs are about 151 MB on `beauty`, ~123 MB on home and ~91 MB on documentary. That is the main performance problem on the current site.
- **Dead links.** The home page GIFs with `href="example-project"` point to a 404. Each sits next to the Vimeo film of the same project, which is clearly the intended target.

## Reusing it in the new site

`tools/extract-cargo.mjs` parses a page into text, an ordered text/media `sequence`, and resolved media URLs. `tools/build-content.mjs` turns the 5 work pages plus bio/cv into `public/content.json`:

- **Projects:** GIF + Vimeo + stills are merged by normalised title (`LAUFEY-Hilton-Honors-TV-Commercial-high-7.gif` ↔ "LAUFEY Hilton Honors TV Commercial").
- **Chapters:** keep the written stories (Operation Rainbow, NatGeo, Room Series…) next to their images.
- **Stills:** stills with camera-file names (`625A6529er.jpg`) are flagged `named: false` and shown without titles.

The front end (`src/shared/media.js`):
- shows a light still first (a resized image or the Vimeo thumbnail at 1280 px);
- loads the heavy GIF only on hover, or when a GIF-only card scrolls into view;
- opens films in a lightbox player with a "Watch on Vimeo/YouTube" fallback link.

Re-run `npm run content` whenever Kinsey changes his Cargo site, and the new site picks the change up. No media needs to be downloaded or re-uploaded while Cargo stays live.

**If he leaves Cargo**, freight URLs will eventually stop working. Mirror the files first: loop over `content.json`, download each `src`, and convert the GIFs to MP4/WebM loops, which would save over 90% of the weight.

## Design tokens on the current site

- Body `#a5a38f`, content `#b3af95`, documentary `rgba(134,107,107,.94)`, nav `#333026` with Cargo noise texture, contact strip `#c2b59f`.
- Fonts: Favorit Variable (body) and Diatype Variable (headings). Both are Cargo-licensed and **not reusable** off Cargo. Cormorant Garamond is loaded from Google Fonts for the nav.
- The nav links to the contact form and to mailto have no link text, so they are invisible. The favicon is Cargo's default. The social image is a tall portrait (1152×2194).
