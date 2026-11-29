# main-scroll (HOME) — https://kinsey.pro/main-scroll

Crawled 2026-11-29 with `node tools/extract-cargo.mjs main-scroll research/raw` (raw: `research/raw/main-scroll.json`, `.html`). Page id `T3057851291`, title "Main scroll", `purl` main-scroll, `pin:false`, `overlay:false`, `display:true`.

## Summary

- The home page is a text-free scroll of 20 media blocks (10 Vimeo, 9 GIF, 1 JPG) arranged as 11 projects, mostly as GIF + Vimeo pairs for the same project. Menu (pinned top), contact and footer are separate pages included in every fetch.
- Five GIFs are "linked" to `example-project`. That URL returns **404** on the live site (`https://kinsey.pro/example-project`), and no such page exists in the site structure, so those five links are dead/placeholder.
- Every one of the 10 Vimeos is a Kinsey-owned upload (oEmbed author "Kinsey", account type plus) and several have credit blocks in the Vimeo description. Kinsey is Cinematographer/DP on all of them except "Our Creative Nature", where Kinsey is Director.

## Text content (verbatim)

The page body contains no text at all (`text` is the empty string; only `<media-item>` and `<br />`).

Page meta (from the HTML head, same for the whole site):
- `<title>`: `Kinsey Pro`
- meta description / og:description / twitter:description: `Kinsey Cinematographer`
- og:image / twitter:image: `https://freight.cargo.site/w/1200/i/S2989166029219837617670709617152/LAUFEY Hilton Honors TV Commercial` (hash of media #1, the Laufey Vimeo block; i.e. the share image is the Laufey item)
- og:url `https://kinsey.pro/main-scroll`, twitter:card `summary_large_image`

For context only (other pages, not crawled by me, taken from the same fetch): menu = `HOME  DOCUMENTARY  PORTRAITS  COMMERCIAL  BEAUTY  BIO  CV` plus Instagram `https://www.instagram.com/kinsey.pro/`, `contact-form`, `mailto:capture@kinsey.pro`; contact block = `Kinsey / Cinematographer / Photographer / capture@kinsey.pro / Berlin / Los Angeles Worldwide`.

## Media (document order)

Status = `curl -sI` HTTP status of the resolved URL (GIF/JPG/MP4 via freight.cargo.site; the Vimeo `player.vimeo.com` embed itself 401s for curl, so the Vimeo status here is the oEmbed API status plus the thumbnail status). "Stated" credits come from the Vimeo description (oEmbed) or from the media title; "inferred" is my reading of the title/filename.

Row = items between `<br />` tags in the Cargo content (items in the same row sit side by side). Rows are separated by a blank line (two `<br />`).

| # | Row | kind | title | credit (stated / inferred) | URL | status | Cargo attrs |
|---|-----|------|-------|----------------------------|-----|--------|-------------|
| 1 | R1 | vimeo `1043362389` | LAUFEY Hilton Honors TV Commercial | Stated (Vimeo desc.): Director Jake Brusha; Director of Photography Kinsey; Camera Op Connor Obrien; 2nd Camera Mike Gratzmiller. Inferred: TV commercial, brand Hilton Honors, talent Laufey | https://player.vimeo.com/video/1043362389 | oEmbed 200, thumb 200 | autoplay=false, muted=true, browser-default=true, disable-zoom=true, limit-by=width, scale=45% |
| 2 | R1 | gif | LAUFEY-Hilton-Honors-TV-Commercial-high-7.gif (739x415, 13.0 MB) | Inferred: GIF preview of #1 (same project) | https://freight.cargo.site/t/original/i/N3109109884582052042739852812800/LAUFEY-Hilton-Honors-TV-Commercial-high-7.gif | 200 image/gif | class=zoomable (no scale/limit-by, so site default 45%/width) |
| 3 | R2 | gif | GXVE--Campaign-feat.-Gwen-Stefani-high.gif (554x554, 10.6 MB) | Inferred: GIF preview of #4 | https://freight.cargo.site/t/original/i/B2989186308131426216202411221504/GXVE--Campaign-feat.-Gwen-Stefani-high.gif | 200 image/gif | class=linked, href=example-project, rel=history, placeholder=dark, limit-by=width, scale=45% |
| 4 | R2 | vimeo `736311465` | GXVE  Campaign (feat. Gwen Stefani) (title has a double space) | Stated: Produced by Blond Productions; Directed by Jamie Nelson; Cinematography by Kinsey. Inferred: beauty campaign, brand GXVE (Gwen Stefani) | https://player.vimeo.com/video/736311465 | oEmbed 200, thumb 200 | browser-default=true, disable-zoom=true (no scale: default) |
| 5 | R3 | vimeo `1199818151` | AMYL AND THE SNIFFERS Vogue Portugal Cover Story | Stated: Director Jamie Nelson; Cinematographer Kinsey; Editor Jonathan Sims. Inferred: editorial cover-story film for Vogue Portugal, talent Amyl and the Sniffers (band) | https://player.vimeo.com/video/1199818151 | oEmbed 200, thumb 200 | autoplay=false, muted=true, browser-default=true, disable-zoom=true |
| 6 | R3 | gif | AMYL-AND-THE-SNIFFERS-Vogue-Portugal-Cover-Story-high.gif (739x415, 15.6 MB) | Inferred: GIF preview of #5 | https://freight.cargo.site/t/original/i/Z2989182447375465541382934405632/AMYL-AND-THE-SNIFFERS-Vogue-Portugal-Cover-Story-high.gif | 200 image/gif | class=linked, href=example-project, rel=history, placeholder=dark, scale=45% |
| 7 | R4 | gif | The-Laterals-feat.-Adria-Arjona-high.gif (685x448, 15.2 MB) | Inferred: project "The Laterals" feat. Adria Arjona (actor). No credit stated; **no matching Vimeo on this page** | https://freight.cargo.site/t/original/i/A3102235415696868500721642283520/The-Laterals-feat.-Adria-Arjona-high.gif | 200 image/gif | class=zoomable, limit-by=width, scale=55% |
| 8 | R5 | gif | Kora-Organics-Campaign-high.gif (739x415, 14.4 MB) | Inferred: GIF preview of #9 | https://freight.cargo.site/t/original/i/K2989271773003524356977621246464/Kora-Organics-Campaign-high.gif | 200 image/gif | class=linked, href=example-project, rel=history, placeholder=dark, style `--media-corner-radius: 0px 0px 0px 0px` |
| 9 | R5 | vimeo `1187902601` | Kora Organics Campaign | No description. Inferred: brand campaign for Kora Organics | https://player.vimeo.com/video/1187902601 | oEmbed 200, thumb 200 | browser-default=true, disable-zoom=true, corner-radius 0 |
| 10 | R6 | image (jpg) | Vogue_Towa_IMG_0342.jpg (673x907, 110 KB) | Inferred: still from the Towa Bird Vogue cover story, pairs with #11 | https://freight.cargo.site/w/2000/q/85/i/J3102197794226412956744665309696/Vogue_Towa_IMG_0342.jpg | 200 image/jpeg | class=zoomable, limit-by=height, scale=57.5rem |
| 11 | R6 | vimeo `1201797058` | TOWA BIRD Vogue Cover Story (portrait 9:16, 1920x3413) | Stated: "Vogue Philippines January 2026 Cover Story"; Photographer Richie Talboy; Cinematographer and Light Design Kinsey. Inferred: talent Towa Bird | https://player.vimeo.com/video/1201797058 | oEmbed 200, thumb 200 | autoplay=**true**, muted=true, browser-default=true, disable-zoom=true, limit-by=height, scale=57.5rem, corner-radius 0 |
| 12 | R7 | gif | About---Face-feat.-Halsey-Campaign-high.gif (739x415, 15.1 MB) | Inferred: GIF preview of #13 | https://freight.cargo.site/t/original/i/L2989348493454848772771821429248/About---Face-feat.-Halsey-Campaign-high.gif | 200 image/gif | class=zoomable |
| 13 | R7 | vimeo `673075804` | About - Face (feat. Halsey) Campaign | Stated: "About Face Campaign, Featuring Halsey"; Director Jamie Nelson; Cinematographer Kinsey. Inferred: beauty brand campaign (About-Face) | https://player.vimeo.com/video/673075804 | oEmbed 200, thumb 200 | browser-default=true, disable-zoom=true, scale=45% |
| 14 | R8 | gif | Our-Creative-Nature-feat.-Carmen-Solomons-high.gif (739x415, 14.1 MB) | Inferred: GIF preview of #15 | https://freight.cargo.site/t/original/i/E2989283101979163505330198454784/Our-Creative-Nature-feat.-Carmen-Solomons-high.gif | 200 image/gif | class=linked, href=example-project, rel=history, placeholder=dark, limit-by=width, scale=55%, corner-radius 0 |
| 15 | R9 | vimeo `830328549` | Our Creative Nature (feat. Carmen Solomons) | Stated: Director Kinsey; Cinematographer Adam Feuerman; Beauty Lindsey Williams; Style Amanda Kristine & Sue Dore; Color Gray Hamner; Production Assistant Maia Saavedra; Featuring Carmen Solomon (description drops the "s" of the title). Inferred: directed project, not a client spot | https://player.vimeo.com/video/830328549 | oEmbed 200, thumb 200 | browser-default=true, disable-zoom=true, scale=45%, corner-radius 0 |
| 16 | R9 | vimeo `987326598` | Gwen Stefani feat Blake Shelton "Purple Irises" | Stated: "Directors Cut"; Producer Erica Cornwall; Director Ellen von Unwerth; Cinematographer Kinsey; Editor Tricia Rodrigo. Inferred: music video | https://player.vimeo.com/video/987326598 | oEmbed 200, thumb 200 | browser-default=true, disable-zoom=true, corner-radius 0 |
| 17 | R10 | gif | Gwen-Stefani-feat-Blake-Shelton-Purple-Irises-high.gif (739x415, 10.3 MB) | Inferred: GIF preview of #16 | https://freight.cargo.site/t/original/i/S2989290501872101929843119661568/Gwen-Stefani-feat-Blake-Shelton-Purple-Irises-high.gif | 200 image/gif | class=linked, href=example-project, rel=history, placeholder=dark, limit-by=width, scale=55%, corner-radius 0 |
| 18 | R11 | vimeo `903894093` | Urban Decay "Starstruck" Campagin (typo "Campagin" in the Vimeo title) | Stated: Director Jamie Nelson; Cinematographer Kinsey; Editor Tricia Rodrigo. Inferred: beauty campaign, brand Urban Decay | https://player.vimeo.com/video/903894093 | oEmbed 200, thumb 200 | browser-default=true, disable-zoom=true, corner-radius 0 |
| 19 | R11 | gif | Urban-Decay-Starstruck-Campagin-high.gif (739x415, 14.8 MB) | Inferred: GIF preview of #18 | https://freight.cargo.site/t/original/i/N2989331773565828035392460857856/Urban-Decay-Starstruck-Campagin-high.gif | 200 image/gif | class=zoomable, corner-radius 0 |
| 20 | R12 | vimeo `540295365` | Kinsey Reel | No description. Inferred: showreel (75 s) | https://player.vimeo.com/video/540295365 | oEmbed 200, thumb 200 | autoplay=false, muted=true, browser-default=true, disable-zoom=true, **disable-scroll-animation=true**, limit-by=width, scale=55%, corner-radius 0 |

Counts: 20 blocks = 10 vimeo + 9 gif + 1 jpg. No self-hosted mp4 in the layout. Broken URLs: 0 (all 10 GIF/JPG urls 200; all 10 Vimeo oEmbed 200; all 10 Vimeo thumbs 200; all `srcSmall` variants 200). The only broken thing is the link target `example-project` (404).

### Vimeo oEmbed detail (author "Kinsey" for all, https://vimeo.com/user10845038)

| # | video id | oEmbed title | duration | upload date (UTC) | oEmbed thumbnail_url | embed size / ratio |
|---|----------|--------------|----------|-------------------|----------------------|--------------------|
| 1 | 1043362389 | LAUFEY Hilton Honors TV Commercial | 30 s | 2025-01-02 02:34:36 | https://i.vimeocdn.com/video/2195479759-5a597e47b47763583184db4ef6fd568d5b07ae1c36745f9eaafe3cceb5422e7c-d_295x166?region=us | 16:9 (1920x1080) |
| 4 | 736311465 | GXVE  Campaign (feat. Gwen Stefani) | 15 s | 2022-08-03 17:37:22 | https://i.vimeocdn.com/video/1481557120-a0bf761886e91690dbcbaa387bb298c05e010beaafa8a60a6d4278c880e877b0-d_200x150?region=us | 1:1 (1920x1920) |
| 5 | 1199818151 | AMYL AND THE SNIFFERS Vogue Portugal Cover Story | 59 s | 2026-06-09 12:17:28 | https://i.vimeocdn.com/video/2166744207-e521356b646fe998623f45f9bdb5cdc53569e3c125b281b3777073e458c2d0ef-d_295x166?region=us | 16:9 |
| 9 | 1187902601 | Kora Organics Campaign | 16 s | 2026-04-29 19:56:01 | https://i.vimeocdn.com/video/2152024957-fdae2711d0d4e18c4e7fa4cfe5c8b11460249013ce7230d04e0c2263cd74b30c-d_295x166?region=us | 16:9 |
| 11 | 1201797058 | TOWA BIRD Vogue Cover Story | 21 s | 2026-06-16 09:37:43 | https://i.vimeocdn.com/video/2169220901-5491fbcb5beb0780c6b42199d1c44821c6c5ccb7c2afbac0f9703593a0656e39-d_200x150?region=us | 9:16 (1920x3413 in Cargo) |
| 13 | 673075804 | About - Face (feat. Halsey) Campaign | 60 s | 2022-02-03 02:41:09 | https://i.vimeocdn.com/video/1913169473-327d143008d9fb13c2936917f744986319299ea0fb6685ae0750aa4ee862c77f-d_295x166?region=us | 16:9 |
| 15 | 830328549 | Our Creative Nature (feat. Carmen Solomons) | 31 s | 2023-05-25 15:25:52 | https://i.vimeocdn.com/video/1913112069-21a5dcee2a20e493fc55f7cec5093890df824ac9fc7b5ba1fea2a3f86b8ceb9e-d_295x166?region=us | 16:9 |
| 16 | 987326598 | Gwen Stefani feat Blake Shelton "Purple Irises" | 36 s | 2024-07-19 16:25:35 | https://i.vimeocdn.com/video/2169223678-e2b5791e58b4bb2d5e94dc100f4e7aaaaac097a5b156c02f26ffdaf2a33f4f04-d_295x166?region=us | 16:9 |
| 18 | 903894093 | Urban Decay "Starstruck" Campagin | 31 s | 2024-01-17 19:33:55 | https://i.vimeocdn.com/video/2169238950-bfdbcb513300dd3303cb16cb5ae6c2e7d00f156b8fbe65d09a95881c91c9614c-d_295x166?region=us | 16:9 |
| 20 | 540295365 | Kinsey Reel | 75 s | 2021-04-22 14:20:29 | https://i.vimeocdn.com/video/2194979898-24093c4e6daaf98ca4864b4d49657dfe615b01e561082ac1a0235758abf30c95-d_295x166?region=us | 16:9 |

Note: for #1 and #20 the oEmbed thumbnail hash differs from the thumb stored in the Cargo state (poster was changed on Vimeo after Cargo cached it); the Cargo-cached thumbs are in `research/raw/main-scroll.json` (`media.thumb`) and also return 200. Upload date is Vimeo's upload date, not shoot/air date.

### GIF <-> Vimeo pairing (same project name)

| Project | GIF | Vimeo | Other |
|---------|-----|-------|-------|
| Laufey x Hilton Honors (TV commercial) | #2 (zoomable) | #1 | unused older GIF `...-high.gif` (U1) |
| GXVE campaign feat. Gwen Stefani | #3 (linked) | #4 | |
| Amyl and the Sniffers, Vogue Portugal cover story | #6 (linked) | #5 | |
| The Laterals feat. Adria Arjona | #7 (zoomable) | none | GIF only, alone in its row |
| Kora Organics campaign | #8 (linked) | #9 | |
| Towa Bird, Vogue (Philippines, Jan 2026) cover story | #10 JPG still (zoomable) | #11 | no GIF; a JPG is used instead |
| About-Face feat. Halsey campaign | #12 (zoomable) | #13 | |
| Our Creative Nature feat. Carmen Solomons | #14 (linked) | #15 | GIF and Vimeo are in different rows |
| Gwen Stefani feat. Blake Shelton "Purple Irises" | #17 (linked) | #16 | GIF and Vimeo are in different rows |
| Urban Decay "Starstruck" campaign | #19 (zoomable) | #18 | |
| Kinsey Reel | none | #20 | alone in its row |

Left/right order of each pair varies: R1 Vimeo|GIF, R2 GIF|Vimeo, R3 Vimeo|GIF, R5 GIF|Vimeo, R6 JPG|Vimeo, R7 GIF|Vimeo, R9 Vimeo|Vimeo, R11 Vimeo|GIF. So the left/right order is not consistent; the pattern is a loose zig-zag, with R4 (Laterals), R8 (Our Creative Nature GIF), R10 (Purple Irises GIF), R12 (Reel) single-item rows.

### Media in the page's media map but NOT placed in the page content (`unusedMedia`, 9 items)

All return 200. These are leftovers in the Cargo library for this page; they may be hidden/removed content or drafts.

| # | kind | title | URL | notes |
|---|------|-------|-----|-------|
| U1 | gif | LAUFEY-Hilton-Honors-TV-Commercial-high.gif (739x415, 13.8 MB) | https://freight.cargo.site/t/original/i/K2989171823397491402062000857600/LAUFEY-Hilton-Honors-TV-Commercial-high.gif | older version of #2 (`-high-7` is the one used) |
| U2 | image png | Screen-Shot-2025-05-05-at-8.56.23-PM.png (2726x1810, 5.6 MB) | https://freight.cargo.site/w/2000/q/85/i/V2989174272700829276995135775232/Screen-Shot-2025-05-05-at-8.56.23-PM.png | screenshot dated 2025-05-05 (content unknown, not viewed) |
| U3 | video mp4 | 9.5_igreel_aaccbcampaign_v1.MP4 (1080x1920, 15 s, no audio, 13.2 MB) | https://freight.cargo.site/m/Z2989269337313883608442135421440/9.5_igreel_aaccbcampaign_v1.MP4 | Instagram reel cut of a campaign ("aaccb" meaning unknown); poster https://freight.cargo.site/w/2000/q/85/i/W2989269347939208194898837152256/9.jpg (200) |
| U4 | image jpg | IMG_6536.jpg (1290x2274, 185 KB) | https://freight.cargo.site/w/2000/q/85/i/Q2989273292019111850664358617600/IMG_6536.jpg | phone image, portrait |
| U5 | image png | IMG_0342.PNG (673x907, 696 KB) | https://freight.cargo.site/w/2000/q/85/i/K2989273995725504774536333664768/IMG_0342.PNG | same size as #10 (Vogue_Towa_IMG_0342.jpg); likely the PNG version of the Towa still |
| U6 | video mp4 | 82b00d51aa61411eb8bf4424e4176676.MP4 (720x1280, 20 s, with audio, 15.6 MB) | https://freight.cargo.site/m/R2989274416532630583998625128960/82b00d51aa61411eb8bf4424e4176676.MP4 | portrait clip; poster https://freight.cargo.site/w/2000/q/85/i/O2989274424151135886440669946368/82b00d51aa61411eb8bf4424e4176676.jpg (200) |
| U7 | vimeo `987326598` | Gwen Stefani feat Blake Shelton "Purple Irises" | https://player.vimeo.com/video/987326598 | duplicate of #16 |
| U8 | gif | VOGUE-Cover-Story-Kitch-Inn-high.gif (739x415, 15.3 MB) | https://freight.cargo.site/t/original/i/W2989298892152282927748157579776/VOGUE-Cover-Story-Kitch-Inn-high.gif | GIF for U9 |
| U9 | vimeo `983459095` | VOGUE Cover Story Kitch Inn | https://player.vimeo.com/video/983459095 | oEmbed 200, 63 s, uploaded 2024-07-13 00:49:43. Stated: Director Jamie Nelson; Cinematographer Kinsey; Editor Tricia Rodrigo. thumb https://i.vimeocdn.com/video/2169229041-e5638d69dd95f768a5e84e0e3bfa410bc789ef4eab47cf5f40a06a0d8b121b0d-d_295x166?region=us |

U8 + U9 form a complete GIF/Vimeo pair (Kitch Inn Vogue cover story) that is not on the page now. Candidate to re-add or for the commercial/editorial pages.

## Linked / nested pages

- 5 media-items (#3, #6, #8, #14, #17) have `href="example-project" rel="history"` (Cargo internal page link). All five point to the same slug.
- `https://kinsey.pro/example-project` returns HTTP 404 ("Page not found", GET and HEAD) and is not in `structure.byParent.root` (only menu-1, contact, main-scroll, footer exist on this fetch). Not fetched/extracted further: the slug is on the other agents' list, but there is no page behind it. The five links are placeholders pointing at a non-existent page; the designer evidently intended per-project pages but did not build them.
- No text links on this page (`links` = only the five `example-project` hrefs). No outbound/external links on this page itself.

## Layout & design notes

- Structure: 12 rows, each separated by an empty line (`<br /><br />`). A leading `<br />` at the top and two trailing `<br />` (page-content `padding-bottom: 10rem` in the page-local CSS gives breathing room at the end). Rows: R1 Vimeo+GIF (#1,#2); R2 GIF+Vimeo (#3,#4); R3 Vimeo+GIF (#5,#6); R4 GIF alone (#7); R5 GIF+Vimeo (#8,#9); R6 JPG+Vimeo (#10,#11); R7 GIF+Vimeo (#12,#13); R8 GIF alone (#14); R9 Vimeo+Vimeo (#15,#16); R10 GIF alone (#17); R11 Vimeo+GIF (#18,#19); R12 Vimeo alone (#20, the reel, last).
- Order inside the scroll is not chronological (by Vimeo upload year: 2025 Laufey, 2022 GXVE, 2026 Amyl, 2026 Kora, 2026 Towa, 2022 About-Face, 2023 Our Creative Nature, 2024 Purple Irises, 2024 Urban Decay, 2021 reel); the reel sits at the very bottom. Newest work (2026) is in the upper half but is not strictly sorted.
- Sizing (Cargo scale/limit-by): site default is `scale 45%`, `limit_by width` (siteDesign.images). Overrides: 45% on #1,#3,#6,#13,#15; 55% on #7,#14,#17,#20; `57.5rem` limit-by height on #10 and #11 (the two portrait items, same height so the still and the 9:16 video line up). Items without scale use the default 45%. Two 45% items per row fill roughly 90% of the content width.
- Behaviour attrs: all Vimeos `browser-default="true"` (native Vimeo controls) and `disable-zoom="true"` (no lightbox); only #11 has `autoplay="true"` (muted), #1, #5, #20 are explicit `autoplay="false"` + muted; others unspecified. GIFs are either `class="zoomable"` (#2, #7, #10 JPG, #12, #19, opens quick-view lightbox, `image_zoom:true` site-wide) or `class="linked"` (#3, #6, #8, #14, #17) with `placeholder="dark"` (dark placeholder while loading). #20 has `disable-scroll-animation`.
- Scroll animation: site CSS `media-item { --scroll-animation: scrollAnimationScaleIn-2; timing linear; mode animation }`, keyframes scale 0.6 -> 1 at 50% progress with `transform-origin: 50% 0%` (items grow in as they scroll into view). Disabled only on the reel (#20).
- Corner radius: items 8, 9, 11, 14-20 carry `style="--media-corner-radius: 0px 0px 0px 0px;"` (square); items 1-7, 10, 12, 13 have no override (Cargo default radius, probably rounded). Inconsistent: designer was moving to square corners progressively down the page.
- Page-local CSS: only `[id="T3057851291"] .page-content { padding-bottom: 10rem; }` plus an empty `bodycopy` rule. No colors/fonts specific to this page.
- Global CSS that applies here: `body` bg `#a5a38f` (warm khaki grey); `.page` bg `rgba(134,107,107,0.94)`; `.page-content` padding 1rem, `text-align:center`, bg `#b3af95`; `media-item::part(media)` padding 0.5rem, no border; quick-view bg `#191919`, caption white pill. Fonts defined: body "Favorit Variable" (300, 2.5rem, white), headings/captions "Diatype Variable"; unused on this page since there is no text. The pinned menu page (menu-1, not mine) uses bg `#333026`, Cormorant Garamond 900 uppercase links, centered, and hover/active link colour `rgba(254,104,209,0.85)` (pink) from the global stylesheet; contact page bg `#c2b59f`.
- Mobile config (siteDesign.mobile_adjustments): zoom 21, padding -6, `pages_full_width`, `images_full_width`, `responsive_columns: 1` (side-by-side rows stack to a single column on mobile).
- Page weight: the 9 GIFs used total about 123 MB (10-16 MB each, 739x415 or similar, served at `t/original`); `srcSmall` (w/800 q85) variants exist and are 200. This is by far the heaviest thing on the page and a clear redesign target (replace with short muted loop mp4/webm or Vimeo background previews).

## Open questions

1. `example-project` is a 404: what should the five linked GIFs open (per-project pages, the Vimeo, a lightbox)? Is a real project page planned (the other agents' crawl list includes `example-project`; the live site has none)?
2. The Laterals feat. Adria Arjona has only a GIF here and no Vimeo/credit; which Vimeo (if any), and what is "The Laterals" (series, short, commercial)? Credit for Kinsey on it is unknown.
3. Kora Organics Campaign and Kinsey Reel have empty Vimeo descriptions (no director/DP stated). Kora director/agency unknown. Reel upload date 2021-04-22 may be the original upload (Vimeo allows swapping the file in place), so the reel content may be newer.
4. Kitch Inn (Vogue cover story, 2024) pair, the AACCB Instagram reel mp4, the IMG_6536/Screen Shot files and the portrait mp4 `82b00d51...MP4` are in the media map but not on the page. Intentionally removed or just not placed yet? What are the screenshot / mp4 contents (not viewed)?
5. Is the intended Towa Bird still (#10) a Vogue Philippines January 2026 cover frame, or a behind-the-scenes shot? The JPG filename is `Vogue_Towa_IMG_0342`.
6. Default autoplay for Vimeo items without an explicit autoplay attribute (#4, #9, #13, #15, #16, #18) was not verified in a browser; Cargo default is presumably no autoplay.
7. Credit spelling: "Carmen Solomons" (title/GIF) vs "Carmen Solomon" (description); "Campagin" typo in the Urban Decay Vimeo title and GIF filename; GXVE title has a double space.
