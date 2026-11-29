# /documentary (Cargo page P0663209291, purl `documentary`)

Source: https://kinsey.pro/documentary, crawled 2026-11-29 with `node tools/extract-cargo.mjs documentary research/raw` (raw: `research/raw/documentary.json`, `.html`).

## Summary

One long scroll page with four sections: "Artist Profiles" (4 short artist-profile films, each a looping GIF preview paired with a Vimeo embed), "Operation Rainbow 2018" (Guatemala medical-mission documentary, 6:00 film plus stills), "Dior x Saks Carousel of Dreams 2023" (process and window photography of miniaturist Rachael Ferris' work), and "National Geographic 2021" (SharkFest shoot aboard R/V Sharkwater, stills plus the full YouTube episode). 44 media blocks: 31 images, 7 GIFs, 5 Vimeo, 1 YouTube. No nested links, no unused media, no broken URLs.

## Text content (verbatim)

Source is `<br />`-separated text with no heading tags; section titles are plain colored spans. Cargo emitted `&#x27;` for three apostrophes (decoded below). Blank line = paragraph break (double `<br />`).

```
Artist Profiles

An intimate look into the lives and creative practices of artists. In their own voices, they share their work, their process, and the experience of bringing something into the world.

[4 profile rows: media]

Operation Rainbow 2018

In 2018, I joined thirty unpaid volunteers on a medical mission to Guatemala with Operation Rainbow, documenting surgeons providing free orthopedic care to children and young adults with little access to specialized medicine.

I saw a boy walking with his legs bent backward, his body forming a bridge. I saw a broken arm held together with a piece of wood nailed into place. Nearly seventy surgeries were performed in two weeks.

I had been a nurse for five years, and watching these medical professionals pour themselves into their patients brought me back to why so many of us entered healthcare in the first place. It was also the beginning of my documentary work: shining a light on people in need and the people who dedicate themselves to helping them.

On the final day, the lead surgeon, Dr. Gus, noticed I was favoring one leg. A torn ACL, I told him.

Months later, he reconstructed my ACL in Los Angeles using a cadaver ligament, waiving the $59,000 surgical fee. I stayed with Dr. Gus and his wife, a nurse practitioner, while I learned to walk properly again. Their generosity has stayed with me ever since.

The film premiered in San Francisco and raised $90,000, funding Operation Rainbow’s next two missions abroad.

[media: stills grids, 2 GIFs, Vimeo + GIF]

Dior x Saks Carousel of Dreams 2023

Miniaturist Rachael Ferris was brought on to create miniature worlds for Dior’s Carousel of Dreams at Saks Fifth Avenue, transforming New York and Paris landmarks into intricate scenes for the holiday windows.

I had originally envisioned documenting the making of the project as a larger film series. When that didn't come together, I went and photographed it anyway.

I photographed the process as the work came together, tiny figures painted by hand, buildings assembled piece by piece, and details rendered at an extraordinary scale.

Then the windows opened. Nearly 300,000 lights illuminated the ten-story facade, transforming months of painstaking craftsmanship into a spectacle on Fifth Avenue.

I wanted to photograph both the hands behind the magic and the wonder they created.

[media: photo grids]

National Geographic 2021

In November 2021 I spent four days aboard the research vessel Sharkwater, filming great white sharks for an
hour-long SharkFest episode for National Geographic. We worked off Point Conception, a stretch of the Santa
Barbara Channel often called the Cape Horn of the Pacific for its converging currents and rough, unpredictable
seas. In four days we counted sixteen great whites. I shot boat to boat, rigged a monitor to a painter's pole to
see what the underwater camera saw in real time, and ran a bite-cam that put the lens right at a shark's jaws as it closed. It was exhilarating work, on some of the roughest water on the California coast.

[media: still grids, YouTube embed]
```

Notes on the text: "Carousel of Dreams" is italic in the source (`<i>`). The NatGeo paragraph has hard newlines inside the source (not `<br />`), which HTML collapses, so it renders as one paragraph. First-person, plain, factual; no CTA. The three `&#x27;` entities were "didn't" (Dior paragraph) and "painter's" / "shark's" (NatGeo paragraph); all other apostrophes are typographic (’).

## Media

Ordered as they appear. Sections: A = Artist Profiles, B = Operation Rainbow 2018, C = Dior x Saks, D = National Geographic. Status = HTTP result: images/GIFs from `curl -sI` on the resolved URL (all 200); Vimeo/YouTube from the oEmbed endpoints (200; the Vimeo player itself returns 401 to curl, per the brief). Dims are Cargo's stored width x height. "STATED" = text found in Vimeo description or on the page; "inferred" = from file name, title or position.

| # | Sec | Kind | Title | Dims | Credit | URL | Status | Cargo attrs |
|---|-----|------|-------|------|--------|-----|--------|-------------|
| 1 | A | gif | Mesple-Artist-Profile-high-1.gif | 739x415 | Mesple Artist Profile (preview GIF of #2); inferred | https://freight.cargo.site/t/original/i/P3102246311432276333931690238464/Mesple-Artist-Profile-high-1.gif | 200 | class=zoomable |
| 2 | A | vimeo | Mesple Artist Profile | 1920x1080 | Mesple Artist Profile, short film; STATED (Vimeo desc): "A Film by Kinsey and Adam Feuerman"; 0:54; uploaded 2022-02-03; Mesple = subject artist (inferred) | https://player.vimeo.com/video/673075175 | 200 | browser-default=true, disable-zoom=true |
| 3 | A | vimeo | Railcar Fine Goods Artist Profile | 1920x1080 | Railcar Fine Goods Artist Profile; STATED (Vimeo desc): Director Scott Council, DP Michael Kinsey; 1:24; uploaded 2017-11-30; Railcar Fine Goods = subject (inferred) | https://player.vimeo.com/video/245137460 | 200 | browser-default=true, disable-zoom=true |
| 4 | A | gif | Railcar-Fine-Goods-Artist-Profile-high-1.gif | 739x415 | Railcar Fine Goods Artist Profile (preview GIF of #3); inferred | https://freight.cargo.site/t/original/i/X3102240997515604508568575320576/Railcar-Fine-Goods-Artist-Profile-high-1.gif | 200 | class=zoomable |
| 5 | A | gif | Cailin-Russo-Artist-Profile-high.gif | 739x415 | Cailin Russo Artist Profile (preview GIF of #6); inferred | https://freight.cargo.site/t/original/i/Z3102252720827291720610237424128/Cailin-Russo-Artist-Profile-high.gif | 200 | class=zoomable |
| 6 | A | vimeo | Cailin Russo Artist Profile | 1920x1080 | Cailin Russo Artist Profile; STATED (Vimeo desc): Director Sarah Hein, Cinematographer Kinsey, Editor Tricia Rodrigo; 0:21; uploaded 2025-01-02 | https://player.vimeo.com/video/1043363273 | 200 | autoplay=false, browser-default=true, disable-zoom=true, muted=true |
| 7 | A | vimeo | DIOR (feat. Rachael Ferris) Artist Profile | 1920x1080 | DIOR (feat. Rachael Ferris) Artist Profile; STATED (Vimeo desc): Director/Cinematographer Kinsey, Editor Tricia Rodrigo; 1:18; uploaded 2023-06-13; ties to Dior x Saks Carousel of Dreams 2023 (inferred) | https://player.vimeo.com/video/835789566 | 200 | browser-default=true, disable-zoom=true |
| 8 | A | gif | DIOR-feat.-Rachael-Ferris-Artist-Profile-high.gif | 739x415 | DIOR (feat. Rachael Ferris) Artist Profile (preview GIF of #7); inferred | https://freight.cargo.site/t/original/i/H2989395010166657588379102257664/DIOR-feat.-Rachael-Ferris-Artist-Profile-high.gif | 200 | class=zoomable |
| 9 | B | image | 6.jpg | 2000x1333 | Still, Operation Rainbow 2018 section; inferred from position | https://freight.cargo.site/w/2000/q/85/i/P3027334026951416841867404812800/6.jpg | 200 | class=zoomable |
| 10 | B | image | R0040539.jpg | 3407x2195 | Still, Operation Rainbow 2018 section; inferred from position | https://freight.cargo.site/w/2000/q/85/i/I3043143926262635177798936338944/R0040539.jpg | 200 | class=zoomable, grid-vertical-align=center |
| 11 | B | image | 8.jpg | 2000x1333 | Still, Operation Rainbow 2018 section; inferred from position | https://freight.cargo.site/w/2000/q/85/i/O3027334026988310330014823916032/8.jpg | 200 | class=zoomable |
| 12 | B | image | 10.jpg | 1333x2000 | Still, Operation Rainbow 2018 section; inferred from position | https://freight.cargo.site/w/2000/q/85/i/U3027334027006757074088533467648/10.jpg | 200 | class=zoomable |
| 13 | B | image | Screenshot-2026-08-25-at-9.57.16PM.jpg | 3456x1290 | Still, Operation Rainbow 2018 section; inferred from position (looks like a video frame screenshot, 3456x1290) | https://freight.cargo.site/w/2000/q/85/i/L3101268137723613912687975113216/Screenshot-2026-08-25-at-9.57.16PM.jpg | 200 | class=zoomable, grid-vertical-align=center |
| 14 | B | image | 7.jpg | 1333x2000 | Still, Operation Rainbow 2018 section; inferred from position | https://freight.cargo.site/w/2000/q/85/i/R3027334026969863585941114364416/7.jpg | 200 | class=zoomable |
| 15 | B | image | R0040676insta.jpg | 1438x975 | Still, Operation Rainbow 2018 section; inferred from position | https://freight.cargo.site/w/2000/q/85/i/G3102277988457900869079368507904/R0040676insta.jpg | 200 | class=zoomable |
| 16 | B | image | 12.jpg | 1333x2000 | Still, Operation Rainbow 2018 section; inferred from position | https://freight.cargo.site/w/2000/q/85/i/A3027334027025203818162243019264/12.jpg | 200 | class=zoomable |
| 17 | B | image | R0040534-2.jpg | 2575x2575 | Still, Operation Rainbow 2018 section; inferred from position | https://freight.cargo.site/w/2000/q/85/i/B3043143926133507969282969477632/R0040534-2.jpg | 200 | class=zoomable, grid-vertical-align=center |
| 18 | B | image | 3.jpg | 1333x2000 | Still, Operation Rainbow 2018 section; inferred from position | https://freight.cargo.site/w/2000/q/85/i/R3027334026932970097793695261184/3.jpg | 200 | class=zoomable |
| 19 | B | gif | Operation-Rainbow-Guatemala-Documentary-high-4.gif | 739x415 | Operation Rainbow Guatemala Documentary (preview GIF; file name -4); inferred | https://freight.cargo.site/t/original/i/A3102400185741177177326005821952/Operation-Rainbow-Guatemala-Documentary-high-4.gif | 200 | class=zoomable |
| 20 | B | gif | Operation-Rainbow-Guatemala-Documentary-high-3.gif | 739x415 | Operation Rainbow Guatemala Documentary (preview GIF; file name -3); inferred | https://freight.cargo.site/t/original/i/A3102400302213919258728114725376/Operation-Rainbow-Guatemala-Documentary-high-3.gif | 200 | class=zoomable |
| 21 | B | vimeo | Operation Rainbow Guatemala Documentary | 1920x1080 | Operation Rainbow Guatemala Documentary; STATED (Vimeo desc): April 2018 mission, 30 American medical professionals, Guatemala, 500 patients seen / 70 surgeries in four days, benefits Operation Rainbow; 6:00; uploaded 2018-11-08; filmmaker credit = Kinsey (Vimeo uploader/desc "Kinsey documented") | https://player.vimeo.com/video/299803307 | 200 | autoplay=false, browser-default=true, disable-zoom=true, muted=true |
| 22 | B | gif | Operation-Rainbow-Guatemala-Documentary-high.gif | 739x415 | Operation Rainbow Guatemala Documentary (preview GIF of #21; file name has no number); inferred | https://freight.cargo.site/t/original/i/F2989412084343845005424111165952/Operation-Rainbow-Guatemala-Documentary-high.gif | 200 | class=zoomable |
| 23 | C | image | _Y5A2391-1.jpeg | 3000x2001 | Photo, Dior x Saks Carousel of Dreams 2023 section; inferred from position (process + window shots) | https://freight.cargo.site/w/2000/q/85/i/O3044020576341486322638410785280/_Y5A2391-1.jpeg | 200 | class=zoomable |
| 24 | C | image | _Y5A2396.jpeg | 3000x2001 | Photo, Dior x Saks Carousel of Dreams 2023 section; inferred from position (process + window shots) | https://freight.cargo.site/w/2000/q/85/i/H3043992055406198846605337600512/_Y5A2396.jpeg | 200 | class=zoomable |
| 25 | C | image | _Y5A2371.jpeg | 3000x2001 | Photo, Dior x Saks Carousel of Dreams 2023 section; inferred from position (process + window shots) | https://freight.cargo.site/w/2000/q/85/i/X3043992055369305358457918497280/_Y5A2371.jpeg | 200 | class=zoomable |
| 26 | C | image | _Y5A2355.jpeg | 2445x1631 | Photo, Dior x Saks Carousel of Dreams 2023 section; inferred from position (process + window shots) | https://freight.cargo.site/w/2000/q/85/i/S3043992055350858614384208945664/_Y5A2355.jpeg | 200 | class=zoomable |
| 27 | C | image | _Y5A2777.jpeg | 3000x2001 | Photo, Dior x Saks Carousel of Dreams 2023 section; inferred from position (process + window shots) | https://freight.cargo.site/w/2000/q/85/i/G3043992055443092334752756703744/_Y5A2777.jpeg | 200 | class=zoomable |
| 28 | C | image | _Y5A3139.jpeg | 3000x2001 | Photo, Dior x Saks Carousel of Dreams 2023 section; inferred from position (process + window shots) | https://freight.cargo.site/w/2000/q/85/i/N3043992055498432566973885358592/_Y5A3139.jpeg | 200 | class=zoomable |
| 29 | C | image | 799A7639.jpeg | 3000x2000 | Photo, Dior x Saks Carousel of Dreams 2023 section; inferred from position (process + window shots) | https://freight.cargo.site/w/2000/q/85/i/A3043992055738240239932109529600/799A7639.jpeg | 200 | class=zoomable, limit-by=width, scale=50% |
| 30 | C | image | 799A7747-1.jpeg | 3000x2000 | Photo, Dior x Saks Carousel of Dreams 2023 section; inferred from position (process + window shots) | https://freight.cargo.site/w/2000/q/85/i/L3043992055756686984005819081216/799A7747-1.jpeg | 200 | class=zoomable, limit-by=width, scale=50% |
| 31 | C | image | 799A7871.jpeg | 3000x2000 | Photo, Dior x Saks Carousel of Dreams 2023 section; inferred from position (process + window shots) | https://freight.cargo.site/w/2000/q/85/i/D3043992055793580472153238184448/799A7871.jpeg | 200 | class=zoomable |
| 32 | C | image | 799A7049.jpeg | 3000x2000 | Photo, Dior x Saks Carousel of Dreams 2023 section; inferred from position (process + window shots) | https://freight.cargo.site/w/2000/q/85/i/F3043992055572219543268723565056/799A7049.jpeg | 200 | class=zoomable |
| 33 | C | image | 799A7310.jpeg | 3000x2000 | Photo, Dior x Saks Carousel of Dreams 2023 section; inferred from position (process + window shots) | https://freight.cargo.site/w/2000/q/85/i/F3043992055627559775489852219904/799A7310.jpeg | 200 | class=zoomable |
| 34 | C | image | _Y5A2536.jpeg | 2001x3000 | Photo, Dior x Saks Carousel of Dreams 2023 section; inferred from position (process + window shots) | https://freight.cargo.site/w/2000/q/85/i/D3043992055424645590679047152128/_Y5A2536.jpeg | 200 | class=zoomable |
| 35 | D | image | Screen-Shot-2022-08-15-at-10.52.33-AM-2.jpg | 2697x1362 | Still/photo, National Geographic 2021 shark shoot; inferred from position (frame grab / drone file name) | https://freight.cargo.site/w/2000/q/85/i/Y3067433872868836150453771739648/Screen-Shot-2022-08-15-at-10.52.33-AM-2.jpg | 200 | class=zoomable |
| 36 | D | image | DJI_0054-2.jpg | 3180x1450 | Still/photo, National Geographic 2021 shark shoot; inferred from position (frame grab / drone file name) | https://freight.cargo.site/w/2000/q/85/i/Y3067433872647475221569257120256/DJI_0054-2.jpg | 200 | class=zoomable |
| 37 | D | image | Screen-Shot-2022-08-15-at-11.02.56-AM-2.jpg | 2784x1358 | Still/photo, National Geographic 2021 shark shoot; inferred from position (frame grab / drone file name) | https://freight.cargo.site/w/2000/q/85/i/O3067433872887282894527481291264/Screen-Shot-2022-08-15-at-11.02.56-AM-2.jpg | 200 | class=zoomable |
| 38 | D | image | Screen-Shot-2022-08-15-at-10.52.01-AM-2.jpg | 2710x1364 | Still/photo, National Geographic 2021 shark shoot; inferred from position (frame grab / drone file name) | https://freight.cargo.site/w/2000/q/85/i/B3067433872850389406380062188032/Screen-Shot-2022-08-15-at-10.52.01-AM-2.jpg | 200 | class=zoomable |
| 39 | D | image | IMG_1234-2.jpg | 5760x3840 | Still/photo, National Geographic 2021 shark shoot; inferred from position | https://freight.cargo.site/w/2000/q/85/i/U3067433872795049174158933533184/IMG_1234-2.jpg | 200 | class=zoomable |
| 40 | D | image | IMG_4562x.jpg | 3356x1888 | Still/photo, National Geographic 2021 shark shoot; inferred from position | https://freight.cargo.site/w/2000/q/85/i/T3067441299029938135929094447616/IMG_4562x.jpg | 200 | class=zoomable |
| 41 | D | image | IMG_4535x.jpg | 2268x4032 | Still/photo, National Geographic 2021 shark shoot; inferred from position | https://freight.cargo.site/w/2000/q/85/i/X3067441299011491391855384896000/IMG_4535x.jpg | 200 | class=zoomable |
| 42 | D | image | IMG_1574-2.jpg | 1091x1397 | Still/photo, National Geographic 2021 shark shoot; inferred from position | https://freight.cargo.site/w/2000/q/85/i/S3067433872831942662306352636416/IMG_1574-2.jpg | 200 | class=zoomable |
| 43 | D | image | IMG_4529x.jpg | 1789x3180 | Still/photo, National Geographic 2021 shark shoot; inferred from position | https://freight.cargo.site/w/2000/q/85/i/A3067441298993044647781675344384/IMG_4529x.jpg | 200 | class=zoomable |
| 44 | D | youtube | Counting Jaws: The Great White Shark Hot Spot (Full Episode) / National Geographic | 200x113 | Counting Jaws: The Great White Shark Hot Spot (Full Episode), National Geographic (SharkFest). STATED by page text: Kinsey filmed it, Nov 2021, R/V Sharkwater; YouTube oEmbed: channel National Geographic, runtime 44:24, published 2024-07-14; no Kinsey credit in YouTube description (episode match inferred from title + dates) | https://www.youtube.com/embed/Ua4Abrc6orM?si=i-hDLj-TRADy5rqp | 200 | browser-default=true, disable-zoom=true, limit-by=width, scale=55% |

GIF content-lengths: #1 12.3 MB, #4 9.0 MB, #5 12.8 MB, #8 15.0 MB, #19 15.2 MB, #20 12.0 MB, #22 14.3 MB (about 90.8 MB total for 7 GIFs at 739x415). JPEG sizes range from 74 KB (#37) to 1.39 MB (#34) at w/2000 q/85.

Vimeo oEmbed extras: all 5 videos are on Vimeo user "Kinsey" (https://vimeo.com/user10845038). Vimeo links in Cargo carry share params (`?share=copy&fl=sv&fe=ci` or `?fl=pl&fe=sh`); only the numeric id is needed.

| Vimeo id | Duration | Uploaded | Description (oEmbed, stated) |
|----------|----------|----------|------------------------------|
| 673075175 | 0:54 | 2022-02-03 | A Film by Kinsey and Adam Feuerman |
| 245137460 | 1:24 | 2017-11-30 | Director: Scott Council / DP: Michael Kinsey |
| 1043363273 | 0:21 | 2025-01-02 | Director Sarah Hein / Cinematographer Kinsey / Editor Tricia Rodrigo |
| 835789566 | 1:18 | 2023-06-13 | Director/Cinematographer Kinsey / Editor Tricia Rodrigo |
| 299803307 | 6:00 | 2018-11-08 | "In April 2018, Kinsey documented one of Operation Rainbow's annual medical charity events benefitting underserved citizens of countries around the globe. Thirty American medical professionals traveled to Guatemala with the medical supplies and tools needed to perform life-changing orthopedic procedures. In four days, 500 Guatemalans were seen and 70 surgeries performed. A majority of operations corrected clubbed feet, webbed hands, injuries sustained from motorcycle accidents, and torn ACL knee injuries — the patients travelled hours by foot or Chicken Bus to receive care. This will be shared to raise awareness for funding of travel expenses and medical supplies for Operation Rainbow. To learn more or get involved please visit OperationRainbow.org" |

YouTube (#44): id `Ua4Abrc6orM`, oEmbed 200, thumbnail https://i.ytimg.com/vi/Ua4Abrc6orM/hqdefault.jpg (200), embed URL 200. Watch-page metadata: runtime 44:24 (2664 s), published 2024-07-14 on the National Geographic channel; description: "Shark scientists dive deep into a new Great White hot spot in California, and Guadalupe island, to produce a new white shark population estimate." Tags #FullEpisode #CountingJaws.

## Linked/nested pages

None. `links` is empty, no `href` on any media-item, no text links. `unusedMedia` is empty (every media in the page's media list is placed in the layout). Nothing else to crawl from this page. External targets only: 5 Vimeo embeds, 1 YouTube embed.

## Layout & design notes

Page chrome (from site CSS + page local CSS; same for all pages unless overridden):
- Page background `rgba(134, 107, 107, 0.94)` (dusty mauve) over body `#a5a38f`. Body copy `#fff`, Favorit Variable weight 300, 2.5rem (mobile 4.1rem), line-height 1.2. h1/h2 use Diatype Variable (not used on this page; headings here are plain spans).
- Local CSS: `.page-content` padding 1rem top, 3rem left/right (the 11rem all-around value is overridden). No pin, no overlay, no page backdrop.
- Image defaults site-wide: scale 45%, limit-by width, zoom on (`class=zoomable` on all stills and GIFs; quick view lightbox, captions off). Vimeo/YouTube items have `disable-zoom=true` and `browser-default=true` (native player controls).
- Text colors are applied per span, not via styles: section titles are very dark translucent (`rgba(13,12,12,0.99)` for "Artist Profiles", `rgba(6,5,5,0.6)` for "Operation Rainbow 2018" and "Dior x Saks Carousel of Dreams 2023", `rgba(10,9,9,0.6)` for "National Geographic 2021"); body paragraphs are near-white (`rgb(252,252,252)`, intro `rgba(255,255,255,0.98)`). So headings read as dark labels and body as white on the mauve ground. Several spans use `--font-scale: 1.27` (titles, the intro, the NatGeo paragraph). Most text is wrapped in `<sup>`, which the site CSS neutralizes to `position: relative; vertical-align: baseline; top: -0.4em` (a 0.4em lift, not a real superscript). Title spacing: 2-3 blank lines above and below each title.

Order and pairing (a row = media-items on one line between `<br />`; `gallery-grid` = Cargo grid, gutter 1rem):
- Section A, intro text, then 4 rows of 2 items, each GIF + Vimeo with alternating sides: row 1 GIF(#1) | Vimeo(#2); row 2 Vimeo(#3) | GIF(#4); row 3 GIF(#5) | Vimeo(#6, autoplay=false, muted=true); row 4 Vimeo(#7) | GIF(#8). The GIFs are 739x415 (16:9) looping previews of the video next to them. GIF file names end in "Artist-Profile-high".
- Section B: text, then `gallery-grid` gutter 1rem with 6 stills (#9-14; #12, #14 portrait 2:3, #13 a 3456x1290 wide frame, #10 grid-vertical-align=center); single still #15 on its own line; `gallery-grid` of 3 (#16-18; #16 and #18 portrait, #17 square 2575x2575 with vertical-align center); row of 2 GIFs (#19, #20) inside a font-scale 1.27 span; row of Vimeo (#21, autoplay=false, muted=true) + GIF (#22).
- Section C: text, then `gallery-grid` gutter 1rem, mobile-gutter 0rem, vertical-align center, 6 stills (#23-28, all 3:2 landscape); row of 2 stills (#29, #30) each `limit-by=width, scale=50%` (half-width pair); `gallery-grid` of 3 (#31-33, mobile-gutter 1rem, vertical-align center); single portrait still #34 (2001x3000) last.
- Section D: text, then `gallery-grid` of 6 (#35-40: #35, #37, #38 are file-named "Screen Shot 2022-08-15" frame grabs at about 2:1, #36 "DJI_0054" (drone file name) at 3180x1450, #39 5760x3840, #40 3356x1888), `gallery-grid` of 3 (#41-43; #41 and #43 tall 9:16 portraits, #42 about 4:5; IMG_ file names), then the YouTube embed #44 with `limit-by=width, scale=55%`. Page ends with an empty `<sup></sup>`.
- Mobile: site mobile settings are desktop-view scaled (zoom 21, padding -6, responsive_columns 1, images_full_width true).

Design intent read: text-led case-study sections (title, first-person paragraph, then a mosaic of stills), with each artist-profile film paired to a looping GIF preview. Videos are meant to be played by the viewer (native controls); autoplay is explicitly off with muted on for #6 and #21, and unset on #2, #3, #7.

Redesign hints: the 7 GIFs total about 91 MB and could become short muted MP4/WebM loops with posters; stills could be re-served via srcset (Cargo serves any width via `/w/{w}/`); the YouTube thumbnail can serve as a click-to-load facade; the vertical-align and gutter attrs show a deliberate centered mosaic, not masonry.

## Open questions

1. Role credit on Mesple (#2): "A Film by Kinsey and Adam Feuerman" does not say who shot it. Is Kinsey cinematographer/co-director?
2. Is "Mesple" a person, studio or brand (the page does not say)? Same for Railcar Fine Goods (stated only in the title; likely a goods brand/maker).
3. The Railcar Vimeo description says "DP: Michael Kinsey" (2017); confirm whether "Michael Kinsey" is the full name to use on a resume/site, with "Kinsey" as the working name.
4. Operation Rainbow figures differ between sources: page text says "nearly seventy surgeries in two weeks", Vimeo says "in four days ... 70 surgeries" and "500 Guatemalans were seen", "April 2018". Which is the intended wording, and what are the exact mission dates? Also "thirty unpaid volunteers" (page) vs "Thirty American medical professionals" (Vimeo).
5. Dr. Gus has no surname on the page; the $59,000 fee waiver and the $90,000 premiere raise are stated only in the page text.
6. National Geographic: the YouTube video ("Counting Jaws", published 2024-07-14) has no Kinsey credit in its description, and the page text says "hour-long SharkFest episode" while the video runs 44:24. Confirm this is the right episode and Kinsey's formal credit (the text implies camera operator/cinematographer: boat to boat, monitor rig, bite-cam). Original air date unknown (shoot was November 2021).
7. Dior x Saks: is the "DIOR (feat. Rachael Ferris) Artist Profile" film (#7, Vimeo 2023-06-13) the same project as "Carousel of Dreams"? The page text says the film series did not come together, and the holiday windows would have opened in late 2023, after the June 2023 upload, so they may be separate jobs.
8. Photographer credit for stills: are all stills by Kinsey? #13, #35, #37, #38 are screenshots/frame grabs and #36 has a DJI drone file name; confirm they are the director's own footage.
9. Still #13 ("Screenshot-2026-08-25") looks like a recent upload of a frame grab; original source unknown.
