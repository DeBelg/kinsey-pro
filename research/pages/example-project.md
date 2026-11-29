# example-project

Crawled 2026-11-29 with plain curl/node. No Tavily or other paid APIs used.

## Summary

- `https://kinsey.pro/example-project` does not exist. It returns HTTP 404 ("Page not found.", 603 bytes, no `__PRELOADED_STATE__`), so `node tools/extract-cargo.mjs example-project research/raw` throws `no __PRELOADED_STATE__ in page` and writes no `research/raw/example-project.*` files.
- Verdict: **placeholder / dead link, not real content.** The home page (`main-scroll`) has 5 GIF thumbnails with `href="example-project"`, and the target page was never published or has been deleted. The slug looks like a leftover Cargo starter-template page name (inferred; the hrefs outlived the page).
- The five linked GIFs are real (all 200 OK) and each sits next to a Vimeo embed of the same project, so the intended "project page" is most likely that project's film.

## Text content (verbatim)

None. The page does not exist. (Cargo's 404 body is the literal text `Page not found.`)

## Evidence that the page does not exist

| Check | Result |
|---|---|
| `https://kinsey.pro/example-project` | 404, title "Page not found" |
| `/example-project/`, `/example-project-1`, `/example_project`, `/exampleproject`, `/example`, `/project-1` | all 404 |
| `https://www.kinsey.pro/example-project`, `https://kinsey.cargo.site/example-project` | 404 |
| `https://kinsey.pro/sitemap.xml` | 200, lists 10 URLs, none contain "example" (grep count 0) |
| Cargo page tree (`state.structure.bySort`) | contiguous sort slots 0-9 = 10 pages, all accounted for, no gap for a hidden page. `sets.root.page_count = 7` = the 7 non-pinned pages. All pages `access_level: public`, `display: true`. |
| Wayback `available?url=kinsey.pro/example-project` | empty `archived_snapshots` (the CDX endpoint answered "Temporarily Offline") |

## Media

No media blocks on this page. The only media tied to it are the 5 home-page thumbnails that link here (all in `main-scroll`, listed for the redesign). Status from `curl -sI`.

| # (in main-scroll) | kind | title | inferred credit | URL | status | Cargo attrs |
|---|---|---|---|---|---|---|
| 3 | gif 554x554, 10.6 MB | GXVE--Campaign-feat.-Gwen-Stefani-high.gif | GXVE (Gwen Stefani) campaign, feat. Gwen Stefani (inferred from title). Sibling Vimeo 736311465, stated: Produced by Blond Productions, Directed by Jamie Nelson, Cinematography by Kinsey; uploaded 2022-08-03, 15 s | https://freight.cargo.site/t/original/i/B2989186308131426216202411221504/GXVE--Campaign-feat.-Gwen-Stefani-high.gif | 200 | class=linked href=example-project limit-by=width placeholder=dark rel=history scale=45% |
| 6 | gif 739x415, 15.6 MB | AMYL-AND-THE-SNIFFERS-Vogue-Portugal-Cover-Story-high.gif | Vogue Portugal cover story, band Amyl and the Sniffers (inferred from title). Sibling Vimeo 1199818151, stated: Director Jamie Nelson, Cinematographer Kinsey, Editor Jonathan Sims; uploaded 2026-06-09, 59 s | https://freight.cargo.site/t/original/i/Z2989182447375465541382934405632/AMYL-AND-THE-SNIFFERS-Vogue-Portugal-Cover-Story-high.gif | 200 | class=linked href=example-project placeholder=dark rel=history scale=45% |
| 8 | gif 739x415, 14.4 MB | Kora-Organics-Campaign-high.gif | Kora Organics campaign (inferred from title). Sibling Vimeo 1187902601, no description; uploaded 2026-04-29, 16 s | https://freight.cargo.site/t/original/i/K2989271773003524356977621246464/Kora-Organics-Campaign-high.gif | 200 | class=linked href=example-project placeholder=dark rel=history, style --media-corner-radius 0 |
| 14 | gif 739x415, 14.1 MB | Our-Creative-Nature-feat.-Carmen-Solomons-high.gif | "Our Creative Nature" feat. Carmen Solomon(s) (inferred from title). Sibling Vimeo 830328549, stated: Director Kinsey, Cinematographer Adam Feuerman, Beauty Lindsey Williams, Style Amanda Kristine & Sue Dore, Color Gray Hamner, Production Assistant Maia Saavedra, Featuring Carmen Solomon; uploaded 2023-05-25, 31 s | https://freight.cargo.site/t/original/i/E2989283101979163505330198454784/Our-Creative-Nature-feat.-Carmen-Solomons-high.gif | 200 | class=linked href=example-project limit-by=width placeholder=dark rel=history scale=55%, corner radius 0 |
| 17 | gif 739x415, 10.3 MB | Gwen-Stefani-feat-Blake-Shelton-Purple-Irises-high.gif | Music video "Purple Irises", Gwen Stefani feat. Blake Shelton (inferred from title). Sibling Vimeo 987326598, stated: Directors Cut, Producer Erica Cornwall, Director Ellen von Unwerth, Cinematographer Kinsey, Editor Tricia Rodrigo; uploaded 2024-07-19, 36 s | https://freight.cargo.site/t/original/i/S2989290501872101929843119661568/Gwen-Stefani-feat-Blake-Shelton-Purple-Irises-high.gif | 200 | class=linked href=example-project limit-by=width placeholder=dark rel=history scale=55%, corner radius 0 |

Vimeo oEmbed for the five sibling embeds returned 200 for all (736311465, 1199818151, 1187902601, 830328549, 987326598); author on all is "Kinsey".

## Linked / nested pages

- Nothing nested: this page has no content of its own.
- Inbound links: only `main-scroll` (home) links to `example-project` (5 times, the GIFs above). No other page and not the menu (`menu-1`) links to it. `cv` has one `href="#"` (empty anchor, not a page).
- RSS: `state.site.rss_url` is `https://kinsey.pro/rss`, which returns 404, as do `/rss.xml`, `/rss/`, `/feed`, `/feed.xml`, `/atom.xml`. No feed to mine for hidden pages.

## Site page inventory (sitemap + page tree + nav)

`robots.txt` (200): `Allow: /`, `Sitemap: https://kinsey.pro/sitemap.xml`, plus Disallow for SEO bots (CuteStat, MJ12bot, PetalBot, SiteAuditBot, Semrush*, SplitSignalBot, rogerbot, dotbot).

| slug | role | in sitemap (lastmod, image count) | notes |
|---|---|---|---|
| main-scroll | home (`homepage_purl`, also mobile home), Cargo id T3057851291 | `https://kinsey.pro` 2026-09-01, 20 images | sitemap lists the home as the bare domain; `/main-scroll` also returns 200 |
| documentary | work page | 2026-09-05, 44 | most recently modified |
| portraits | work page | 2026-08-30, 37 | |
| commercial | work page | 2026-08-30, 25 | |
| beauty | work page | 2026-08-30, 21 | |
| bio | text page | 2026-08-30, 9 | |
| cv | text page | 2026-08-28, 1 | |
| menu-1 | pinned nav bar (title "Menu") | 2026-08-29, 0 | links: main-scroll, documentary, portraits, commercial, beauty, bio, cv, Instagram `https://www.instagram.com/kinsey.pro/`, contact-form, `mailto:capture@kinsey.pro` |
| contact | pinned page "Contact" | 2026-08-28, 0 | |
| footer | pinned page "Footer" | 2026-08-28, 0 | |
| contact-form | nav link target only | not in sitemap | `/contact-form` returns 200 but serves the home page (active page id T3057851291, near-identical size to main-scroll); no page of its own, it opens the pinned Contact panel |
| example-project | dead link target | not in sitemap | 404, see above |

Total real pages: 10 (7 public content pages incl. home + 3 pinned: menu-1, contact, footer). No hidden or unlisted pages found: sort slots 0-9 are all used. `/stylesheet` (the `css_url`) also 404s with plain curl.

Site-level facts from state: title "Kinsey Pro", description "Kinsey Cinematographer", Cargo 3, domain kinsey.pro, custom_html loads Google Fonts Cormorant Garamond and EB Garamond, Cargo fonts Favorit Variable and Diatype Variable, contact `capture@kinsey.pro`, Instagram `kinsey.pro`, site preview image IMG_8305v2.jpg (1152x2194).

## Layout & design notes (for the thumbnails that link here)

- Home page rows (blocks separated by `<br/><br/>`; two `media-item`s on one line = a side-by-side row). The 5 linked GIFs pair with their project's Vimeo embed:
  - Row B: linked GIF GXVE (45%) + Vimeo GXVE.
  - Row C: Vimeo Amyl and the Sniffers + linked GIF Amyl (45%).
  - Row E: linked GIF Kora + Vimeo Kora.
  - Row H: linked GIF Our Creative Nature (55%) alone on its line; its Vimeo is on the next row (row I) next to the Purple Irises Vimeo.
  - Row J: linked GIF Purple Irises (55%) alone on its line.
- Linked-item attributes: `class="linked"`, `placeholder="dark"`, `rel="history"` (in-site SPA navigation), corner radius 0 on later rows. Unlinked GIFs in the same layout use `class="zoomable"` (lightbox); Vimeo items use `browser-default="true" disable-zoom="true"`.
- On the live site these thumbnails are clickable but their target 404s. Not tested in a browser (no servers or browsers launched).

## Open questions

1. What does the live SPA do on click of these five thumbnails (blank view, error, or no navigation)? Needs a browser check.
2. For the redesign, which target should the thumbnails go to? Suggested: the project's own Vimeo, or a new project page. Sibling Vimeo ids are in the table above.
3. Was `example-project` a Cargo starter-template page that was deleted, or a page meant to be filled in later? Cannot be determined from public data (Wayback unavailable).
4. Credit gap: the Kora Organics Vimeo (1187902601) has an empty description; GXVE credits only Blond Productions / Jamie Nelson.
