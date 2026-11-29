# contact-form (+ shared chrome: menu-1, contact, footer, global site design)

Source: `node tools/extract-cargo.mjs contact-form research/raw` -> `research/raw/contact-form.{json,html}` (fetched 2026-11-29, HTTP 200). Cargo front-end bundle read: `https://build.cargo.site/frontend/a08804/index.js` (+ `index.css`, `css/front-end/contact-form.css`), copies kept outside the repo only (/tmp).

## Summary

- `/contact-form` is not a content page. It is a reserved Cargo client-side route that opens a modal "Contact" form over whatever page is underneath. A direct GET returns HTTP 200 with the homepage state (active page = `main-scroll`, id `T3057851291`; page list = menu-1, contact, main-scroll, footer) and the modal opens on top. The form has two fields (sender email, message) and posts to a Cargo-hosted endpoint, so a static rebuild needs its own form backend (or a plain `mailto:capture@kinsey.pro`).
- Shared chrome on every page: `menu-1` (dark nav bar with noise), `contact` (beige strip with name, roles, email, cities), `footer` (empty, pinned bottom overlay).
- Global design: olive-grey body `#a5a38f`, Favorit Variable (body) / Diatype Variable (headings), Cormorant Garamond for the nav (Google Fonts), EB Garamond loaded but unused, default Cargo favicon, noise texture only on the nav bar.

## Text content (verbatim)

NBSP = U+00A0 non-breaking space (the source uses runs of NBSP + normal spaces as separators; the extractor's `text` flattens them).

### menu-1 (title "Menu", id C3531685325)

Visible text:
`HOME` `DOCUMENTARY` `PORTRAITS` `COMMERCIAL` `BEAUTY` `BIO` `CV` then an Instagram icon (no text).
Extractor `text`: `HOME    DOCUMENTARY   PORTRAITS   COMMERCIAL   BEAUTY   BIO   CV`

Raw content (spaces shown as-is, `[nbsp]` = U+00A0):
```
<br />
<span style="--font-scale: 1.28;"><b><a href="main-scroll" rel="history">HOME</a> [nbsp] <a class="" href="documentary" rel="history">DOCUMENTARY</a> [nbsp]<a href="portraits" rel="history">PORTRAITS</a> [nbsp]<a href="commercial" rel="history">COMMERCIAL</a> [nbsp]<a href="beauty" rel="history">BEAUTY</a> [nbsp]<a href="bio" rel="history">BIO</a> [nbsp]<a href="cv" rel="history">CV</a> [nbsp] <a class="icon-link" href="https://www.instagram.com/kinsey.pro/"><text-icon icon="instagram"></text-icon> </a> [nbsp] <a href="contact-form" rel="history"></a> [nbsp]</b><a href="mailto:capture@kinsey.pro" rel="mailto"></a><b><br />
</b></span>
```

### contact (title "Contact", id L2946657178)

```
Kinsey [nbsp] Cinematographer [nbsp] Photographer [nbsp] capture@kinsey.pro
Berlin [nbsp] Los Angeles [nbsp] Worldwide
```
(Line 1 has "Kinsey" in bold; both lines in small-caps, black.) Raw:
```
<span class="small-caps"><span style="color: rgb(0, 0, 0);"><b>Kinsey</b> [nbsp]Cinematographer[nbsp] Photographer[nbsp] capture@kinsey.pro<br />
Berlin[nbsp] Los Angeles[nbsp] Worldwide
</span>
</span>
```
The email in this strip is plain text, not a link.

### footer (title "Footer", id W3963893626)

Empty content (`""`), no local CSS.

### Contact form UI strings (from the Cargo bundle, not from page content)

- Header/title: `Contact` (CSS `content: var(--contact-form-header, "Contact")`; site CSS does not override it)
- Field 1 label `From:` ; input placeholder `(enter your email address)...`
- Field 2 textarea placeholder `Write your message...`
- Buttons: `Cancel`, `Send` (while sending: `Sending` + animated barber-pole stripe)
- Success toast (2000 ms): `Message sent`
- Failure alert: `Message failed to send, please try again.`

## Media (ordered table)

| # | kind | title | inferred credit | URL | status | Cargo attrs |
|---|------|-------|-----------------|-----|--------|-------------|
| - | none | - | - | - | - | menu-1, contact, footer and the contact form contain 0 media-items, 0 unusedMedia |

(The 20 media blocks + 9 unused media in this fetch belong to `main-scroll`, the homepage state served under `/contact-form`; see research/pages/main-scroll.md.)

Global assets checked with curl (all HTTP 200):

| Asset | URL | Status | Notes |
|-------|-----|--------|-------|
| favicon | https://static.cargo.site/favicon/c3-favicon.ico | 200 image/vnd.microsoft.icon, 34,796 B | default Cargo favicon, no custom favicon set |
| site_preview_image (og:image / twitter:image) | https://freight.cargo.site/w/1000/i/Y3105338053457027549370295820800/IMG_8305v2.jpg | 200 image/jpeg, 445,854 B | original IMG_8305v2.jpg, 1152x2194 (portrait), uploaded 2026-08-28; original at https://freight.cargo.site/i/Y3105338053457027549370295820800/IMG_8305v2.jpg also 200 |
| site screenshot | https://freight.cargo.site/i/H3118293815100447242017965646336/screenshot-0977645312.jpg | 200 image/jpeg | 1792x1120 Cargo-generated screenshot, not shown on pages |
| noise tile | https://static.cargo.site/assets/C3/images/noise.png | 200 image/png, 508,749 B | used by `--noise-image` |
| Favorit Variable | https://type.cargo.site/files/CargoFavoritVariable.woff2 (+ CargoFavoritItalicVariable.woff2) | 200 | wght 300-700 |
| Diatype Variable | https://type.cargo.site/files/Cargo-DiatypePlusVariable.woff2 (+ -Italic) | 200 | wght 200-1000 |
| Google Fonts CSS, Cormorant Garamond | https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&display=swap | 200 | |
| Google Fonts CSS, EB Garamond | https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400&display=swap | 200 | |
| Contact form CSS | https://build.cargo.site/frontend/a08804/css/front-end/contact-form.css | 200 | shadow-DOM stylesheet |
| Instagram | https://www.instagram.com/kinsey.pro/ | 200 | |

Broken: none of the above. `site.css_url` (https://kinsey.pro/stylesheet) and `site.rss_url` (https://kinsey.pro/rss) are advertised in state but return 404 (also 404 for a made-up path, i.e. same Cargo 404 page); no impact.

## Contact form: how it works

### Trigger and routing
- Route constant in the bundle: `CONTACT: "/contact-form"` (alongside `CART: "/cart/:section?/:order_id?"`). It is rendered as an overlay on top of the previously active page (`lockedUnderlayLocation`); closing (Cancel, X, or after send) navigates back to the underlying page.
- Any link `href="contact-form"` (with `rel="history"`) opens it. In the nav bar the only such link is `<a href="contact-form" rel="history"></a>`, which has NO link text (empty anchor, zero width). The adjacent `<a href="mailto:capture@kinsey.pro" rel="mailto"></a>` is also empty. So on the live site neither contact entry is clickable from the nav; the form is reachable only by typing https://kinsey.pro/contact-form. (See Open questions.)
- `siteDesign.contact_form.theme = "dark"` -> modal uses the dark palette below.

### Fields
| Field | Control | name / autocomplete | Placeholder / label | Required |
|-------|---------|--------------------|---------------------|----------|
| Sender email | `<input type="email">` | `email` / `email` | label `From:`, placeholder `(enter your email address)...` | yes |
| Message | `<textarea rows="1">` (auto-grow area, no resize) | `message` | `Write your message...` | yes (length > 0; whitespace-only passes) |

No name, subject, phone, attachment, captcha, honeypot, consent checkbox or recipient field. Two buttons: Cancel, Send.

### Client validation (from `validate()`)
- Email: non-empty, split on `@` must give exactly 2 parts, local part must match `/^[a-z0-9.!#$%&'*+\/=?^_`{|}~-]+$/i`, domain must match `/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i` (needs at least one dot). Failure -> field turns red (`#f00`); no message text.
- Message: non-empty. Failure -> placeholder turns red.

### Submit (code path read, NOT executed)
```
POST https://cargo.site/dispatch/notifications/sendContactMessage
Content-Type: application/json; charset=UTF-8
{"from": "<visitor email>", "site_id": 3601703, "message": "<text>"}
```
- `ic = "https://cargo.site/dispatch"` in the production branch of the bundle; `site_id` = `state.site.id` = **3601703** (kinsey.pro, `site_url` "kinsey"). HTTP client is axios.
- No recipient is sent: Cargo resolves the destination server-side from `site_id` (the site owner's Cargo account address, which is not visible in the page and may or may not be capture@kinsey.pro). So the current delivery address is unknown.
- UX: Send is disabled into a "Sending" state for at least 2500 ms (artificial minimum), then the modal slides up/fades (0.28 s) and a "Message sent" toast shows for 2000 ms; on error an alert modal "Message failed to send, please try again." appears and the form stays open.
- I did not submit or POST anything. A single `curl -I` on the endpoint URL returned 200 text/html (uninformative; not a POST).

### Rebuild implication
A static rebuild cannot rely on this form once the Cargo site is cancelled or changed (undocumented first-party endpoint, keyed only by site_id, no auth). Options: (a) replacement backend (Formspree / Web3Forms / Basin / Netlify Forms / small Cloudflare Worker + email API) with fields `email` + `message` (optionally honeypot), posting to capture@kinsey.pro; (b) drop the form and expose `mailto:capture@kinsey.pro` as a visible link. Either way keep the same two-field minimal UX and the "Message sent" confirmation.

### Visual spec of the modal (contact-form.css, shadow DOM; dark theme active)
- Overlay: fixed, `rgba(0,0,0,.4)` (`--contact-form-overlay`), z-index 9996; modal 30vw wide, min-width 410px, max-height 75vh, bottom-center origin, enters with translateY(30px)->0 + opacity over 0.28s cubic-bezier(.26,.27,.38,.925). Mobile (aspect ratio <= 1/1): full width, top/bottom 7.5vh.
- Dark tokens: modal bg `#202020`, text `rgba(255,255,255,.85)`, hr `rgba(255,255,255,.1)`, border `1px solid rgb(65,65,65)`, placeholder `#888`, Cancel button bg `rgba(255,255,255,.1)` text `rgba(255,255,255,.7)`, Send button bg `rgba(255,255,255,.85)` text `rgba(0,0,0,.85)`, close-X circle `rgba(255,255,255,.85)` with dark X. Light theme (not used) is white `#fff` with `#262626` Send.
- Typography inside the modal is the system UI stack (`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, ...`), 16px bold header, 14.5px buttons (130px wide, 28.5px high). The site fonts are not used in the modal.
- Layout order: header (title "Contact" centered, X right) / hr / `From:` row / hr / message area / hr / buttons right-aligned.

## Shared chrome and global design

### Page structure and pinning (`state.structure.byParent.root` order)
1. `menu-1` (sort 2): pin=true, `pin_options` {screen_visibility: "all", position: "top", overlay: false, fixed: false, adjust: true}. Static pinned at top of every page (scrolls away with the page, not sticky).
2. `contact` (sort 3): same pin options (position top, not fixed, not overlay), sits directly under the nav.
3. `main-scroll` (homepage, `homepage_purl`; also `mobile_homepage_purl`): `local_css` only `.page-content { padding-bottom: 10rem }`.
4. `footer` (sort 9): pin position bottom, `overlay: true`, `fixed: true`, content empty -> invisible.
All have `backdrops.activeBackdrop = "none"`, `access_level: public`, no password.

### menu-1 look (local CSS, scoped to `[id="C3531685325"]`)
- `.page-content`: `text-align:center; background-color:#333026; --noise-bg-amount:0.5; box-shadow:none`. `.page`: transparent bg, `min-height:auto`, `.page-layout` max-width 100% (full bleed bar).
- Links: `font-family:'Cormorant Garamond', serif !important; font-weight:900 !important; letter-spacing:0.05em !important; text-transform:uppercase;` and `font-size: rem !important;` (invalid: no number, so the browser drops it; size falls back to the inherited bodycopy 2.5rem x the span's `--font-scale:1.28`, i.e. about 3.2 rem). The comment in the CSS says "Uses the thickest weight you imported" but only 400/500/600 are imported, so weight 900 resolves to the 600 face (this is the "bold" nav look). Link colour white (`bodycopy a {color:#fff}`), no underline. Active link colour from global CSS `.page a.active { color: rgba(254,104,209,0.85) }` (pink) with `enableHomeLinkActiveStates: true`.
- Order and targets: HOME -> `main-scroll`; DOCUMENTARY -> `documentary`; PORTRAITS -> `portraits`; COMMERCIAL -> `commercial`; BEAUTY -> `beauty`; BIO -> `bio`; CV -> `cv`; Instagram icon (`<text-icon icon="instagram">`, class `icon-link`) -> https://www.instagram.com/kinsey.pro/ (external, no `rel`/`target` set); then two empty anchors (contact-form, mailto:capture@kinsey.pro).
- Wording of nav is an uppercase list separated by NBSP runs, centered.

### contact strip look (local CSS `[id="L2946657178"]`)
- `.page-content { border-width:0; border-style:solid; border-radius:0; background-color:#c2b59f }` (beige/sand). Text inline-colour `rgb(0,0,0)`, wrapped in `.small-caps` (`font-variant: small-caps; text-transform: lowercase`), "Kinsey" bold. Inherits bodycopy Favorit Variable 300, 2.5rem, line-height 1.2, centered, padding 1rem. Two lines (identity line, then locations line).

### Global colours (state.css.stylesheet, id 1429535, created 2022-09-15, updated 2026-08-29)
| Token | Value | Where |
|-------|-------|-------|
| body background | `#a5a38f` (olive grey) | `body` |
| `.page` background | `rgba(134,107,107,0.94)` (dusty mauve-brown, 94%) | default page; mostly covered by page-content |
| `.page-content` background | `#b3af95` (khaki) | default; overridden per page (menu `#333026`, contact `#c2b59f`; cv local CSS `#191919`; commercial local CSS `#a5a38f`) |
| text | `#ffffff` (bodycopy), `rgba(255,255,255,.75)` (h1/h2), `rgba(255,255,255,.4)` (captions) | |
| `--swatch-1..5` | white at .85 / .75 / .6 / .4 / .25 | |
| `--swatch-6`, `--swatch-7` | `#a0a1d0` (lavender), `#b29891` (rose-taupe) | defined, not seen in use |
| link active | `rgba(254,104,209,0.85)` | `.page a.active` |
| quick-view (lightbox) background | `#191919`; caption text `#000` on `rgba(255,255,255,.85)` pill, hidden (`captions:false`) | |
| slideshow nav buttons | bg `rgba(168,168,168,.6)`, icon `rgba(0,0,0,.9)`, 30px circle | |
| colour filter | disabled (`enableColorFilter:false`) | |
| `hr` | `rgba(255,255,255,.6)` 1px | |

### Noise background
- Defined by Cargo: `--noise-image: url("https://static.cargo.site/assets/C3/images/noise.png")`, `--noise-density-size: 256px`, `--noise-scale` (page-content default 1), `--noise-bg-amount` default 0 on body/.page/.page-content.
- Implemented as `.page::before, .page-content::before { position:absolute; inset:0; z-index:-1; background-image: noise x3 (same tile layered three times); background-repeat:repeat; background-size: 256px * scale; opacity: calc(var(--noise-bg-amount) * var(--noise-bg-alpha, 1)) }` where `--noise-bg-alpha` = alpha channel of the element's own background colour.
- Only the nav bar uses it: `menu-1 .page-content { --noise-bg-amount: 0.5 }` on `#333026` (grainy dark-taupe bar). Everywhere else `--noise-bg-amount: 0` (no grain). `--noise-images-amount: 0` (no grain on images).

### Fonts
| Role | Family | Source | Weights / use |
|------|--------|--------|---------------|
| body (`bodycopy`) | "Favorit Variable" (Cargo-hosted, Dinamo) | type.cargo.site woff2 | 300 (set), font-size 2.5rem (mobile 4.1rem), line-height 1.2, letter-spacing 0, colour #fff |
| h1 | "Diatype Variable" 700, 4.5rem, lh 1, ls -0.02em, colour rgba(255,255,255,.75) | Cargo-hosted | not used in chrome |
| h2 | "Diatype Variable" 440, 3.8rem, lh 1.1 | Cargo-hosted | not used in chrome |
| caption | "Diatype Variable" 600, 1.1rem, colour rgba(255,255,255,.4), tabular nums | Cargo-hosted | captions are off in quick-view |
| nav links | "Cormorant Garamond", serif | Google Fonts, `wght@400;500;600` | rendered at 600, uppercase, ls 0.05em |
| (unused) | "EB Garamond" | Google Fonts, `ital,wght@0,400;0,500;0,600;1,400` | loaded via `site.custom_html` but not referenced by any CSS or inline style in any of the 9 fetched pages |
| buttons (.button-3*, .button-4*, .button-11*) | Diatype / Favorit | Cargo | defined in the stylesheet, not used on any chrome page |
- `site.fonts` = Favorit Variable + Diatype Variable (provider cargo). Google Fonts are injected through `site.custom_html` (two `<link rel="stylesheet">` tags, verbatim in `state.site.custom_html`).
- Licensing note: Favorit and Diatype are licensed commercial typefaces delivered through Cargo; a rebuild off Cargo cannot just self-host those woff2 files without a licence. Cormorant Garamond / EB Garamond are OFL (free to self-host).
- Root size: `html { font-size: var(--base-size) }`, set by JS to `min(viewport w, h) * weight/100 * 0.16` px with weight = 9 on landscape desktops (up to 14 for tall/narrow viewports), minimum 20 before the 0.16 factor. At 1440x900 that is about 13 px per rem, so bodycopy 2.5rem ~ 32 px. `html.mobile` multiplies by `--mobile-scale` (0.31 in this site CSS). A faithful rebuild should use fluid sizing (e.g. rem tied to `min(vw, vh)`), not fixed px.

### Other siteDesign values (state.siteDesign)
- images: scale `45%`, limit_by `width`, image_zoom true, image_full_zoom false, scroll_animation `css`, scroll_transition false, limit_vertical_images false, mobile_image_width_maximize false. Global CSS: `media-item::part(media) { border:0; padding:0.5rem }`.
- Scroll-in animation (global CSS): `media-item { --scroll-animation: scrollAnimationScaleIn-2; timing linear; mode animation }` with keyframes `0% scale(.6) / 50% scale(1) / 100% scale(1)`, `transform-origin: 50% 0%` (images grow from 60% to full size as they enter the viewport).
- quick_view: show_ui true, captions false, close_on_scroll false, centered both axes; `.quick-view` padding 5rem (mobile 10px).
- site: enableHomeLinkActiveStates true, enablePageTransition false (intensity 2 unused), is_feed false.
- cart theme dark, contact_form theme dark.
- mobile_adjustments: view desktop, zoom 21, padding -6, formatting false, pages_full_width true, images_full_width true, responsive_columns 1, responsive_thumbnails_padding 0.7; CSS `html { --mobile-scale: 0.31; --mobile-padding-offset: 1.5 }`; mobile bodycopy 4.1rem.
- Link hover/active: `a:active, .linked:active, .zoomable::part(media):active { opacity: .7 }`.
- Other: `.small-caps`, `sub`/`sup` offsets, `ol` decimal-leading-zero, `ul.lineated`, `blockquote` 2em indent (generic Cargo text styles).

### Site-level metadata (state.site)
- `website_title`: "Kinsey Pro" (`<title>`, og:title, twitter:title).
- `site_description`: "Kinsey Cinematographer" (meta description, og:description, twitter:description; `has_site_description: true`).
- `site_preview_type`: upload-image; `site_preview_image`: IMG_8305v2.jpg (see Media); `og:image` = `site_preview_url`; `twitter:card` = summary_large_image; `og:type` website; `og:url` https://kinsey.pro.
- `domain`: kinsey.pro (tld pro), active, purchased via Cargo add-on (`has_domain_addon: true`, `has_annex_upgrade: true`, `is_upgraded: false`); `show_cargo_logo: false`; `version: "Cargo3"`; access public, no site password; no shop/commerce.
- `homepage_id` T3057851291 = `main-scroll`; mobile homepage same. `recent_date` 2026-08/09 (2026-09-05 12:24:06); total_file_size 1,244,347,662 B (~1.16 GiB media on Cargo).
- `favicon_url`: https://static.cargo.site/favicon/c3-favicon.ico (default C3 favicon; no custom icon). Meta `generator` = "Cargo (https://cargo.site)". `meta_tags` empty. No analytics script in `custom_html` (only the two font links).
- robots.txt: `Allow: /`, sitemap `https://kinsey.pro/sitemap.xml`; blocks a list of SEO bots (CuteStat, MJ12bot, PetalBot, SiteAuditBot, SemrushBot variants, SplitSignalBot, rogerbot, dotbot). Sitemap lists: /, /menu-1, /contact, /footer, /beauty, /commercial, /bio, /documentary, /portraits, /cv (image entries per page). It does NOT list `main-scroll` (homepage is `/`) or `example-project`. Unknown paths return Cargo's 404 (HTTP 404, 603 B).

## Linked/nested pages

All kinsey.pro pages linked from the chrome are already in the known list; none extra to fetch.
- Internal (all HTTP 200 on GET): `main-scroll`, `documentary`, `portraits`, `commercial`, `beauty`, `bio`, `cv`, `contact-form` (modal route), plus chrome pages `menu-1`, `contact`, `footer`, which are also addressable on their own (direct GET returns 200 with that page as `activePID`; they are in the sitemap, so the rebuild should not expose them as standalone routes or should noindex them).
- External: https://www.instagram.com/kinsey.pro/ (200); `mailto:capture@kinsey.pro` (in a link with no visible text).
- `main-scroll` links to `example-project` x5 (belongs to the main-scroll/example-project slugs).

## Layout & design notes

- Page stack top to bottom on every route: nav bar (dark taupe + noise, centered all-caps Cormorant Garamond links, Instagram icon at the end) -> beige strip (centered small-caps identity text, black on `#c2b59f`) -> page content on `#b3af95`/`#a5a38f` -> (invisible footer).
- Neither bar is sticky/fixed; both scroll away. The footer is `fixed`+`overlay` but empty.
- Both bars are full-width (`.page-layout max-width:100%`), flush with the viewport edges; `.page-content` padding 1rem.
- The contact details exist in three forms: nav empty links, plain-text email in the strip, modal form. Visible, copyable contact = text only in the strip.
- Nothing in the chrome is image-based except the Instagram text-icon.

## Open questions

1. The nav's `contact-form` and `mailto:` anchors have no text. Was a label (e.g. "CONTACT" / "EMAIL") deleted, or is it a deliberate hidden entry? Needs a human / browser check of kinsey.pro; if hidden by mistake, the rebuild should show a visible contact link.
2. Where does the Cargo form deliver (which address)? Not discoverable without submitting (not done). Ask Kinsey/owner of the Cargo account; the rebuild should send to capture@kinsey.pro (assumed primary address).
3. Does Kinsey want to keep a form at all (anti-spam handling, e.g. honeypot / Turnstile), or only the mailto + Instagram?
4. Are Favorit Variable / Diatype Variable intended to stay (they only affect body text size/weight; headings h1/h2/captions are unused on visible pages)? Licences would be needed off Cargo; Cormorant/EB Garamond are free substitutes.
5. Is EB Garamond meant to be used somewhere (loaded, never referenced)? Likely leftover from an earlier design.
6. Nav size: the invalid `font-size: rem` means the intended size is unknown; actual rendered size (about 2.5rem x 1.28) should be confirmed visually.
7. Custom favicon: none set (default Cargo icon). A rebuild should ship a real favicon; site_preview_image is a 1152x2194 portrait photo (IMG_8305v2.jpg), unusual for a 1.91:1 social card; consider a landscape crop.
