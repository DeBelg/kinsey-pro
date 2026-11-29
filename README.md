# kinsey.pro revamp

A redesign of the portfolio of Kinsey, a cinematographer and photographer, built around his existing media.

**Status:** the site is the Orbit design (the Aura and Nebula samples were removed on 2026-11-29 and are still in git history). Content is pulled live from his current Cargo site.

**Live:** https://kinsey.pro (GitHub Pages, custom domain since 2026-11-29). Every push to `site` runs the tests, builds and publishes through `.github/workflows/pages.yml`. DNS moved from Cargo to Namecheap BasicDNS with `tools/dns/namecheap.mjs`: web points at GitHub Pages, and Private Email (MX, SPF, `mail` CNAME) and the Google verification TXT were kept. Backups of the old settings are in `~/.kinsey-dns-backups/`.

## Orbit

- Graphite black with mint and sky dust that joins into faint constellations near the cursor, and a soft pastel-yellow aura.
- **Desktop:** films are listed as an index. Each title has an always-visible play button with the film's length (from Vimeo). Hovering a title shows a floating preview, still first and then the moving loop. It sits to the right of the play button, stays inside the screen and follows scrolling.
- **Stories** (documentary, portraits) put the title on the left and the text on the right, in Cormorant Garamond.
- **Curation** (all in `tools/build-content.mjs`, kept across content refreshes):
  - `HIDE`: projects left off the site. Currently the Towa Bird Vogue cover, Reflection and the three low-res reel crops.
  - `MOVES`: order changes. The trumpet player leads Portraits, and Operation Rainbow no longer ends on the feet.
  - `linkVideos`: gives loops their full Vimeo film when it sits unused in his Cargo library (GXVE, Our Creative Nature, Milani Bronzer).
- **Previews:**
  - Projects with a film preview the film itself: Vimeo in muted background mode, faded in only once it is playing.
  - Loops without a film (The Laterals, Coterie, Tatcha, Benefit, Urban Decay All Nighter) use small MP4s and posters that `tools/make-loops.mjs` makes from the GIFs (`public/loops/`, needs ffmpeg). That is 0.5–1.3 MB each instead of 10–15 MB.
  - Phones only ever load these MP4s.
- **Photos** keep their real shape in justified rows (no cropping) and load sharper sizes on large or retina screens.
- **Phone:** the project in focus while scrolling previews itself. There are three variations, switchable with the 1 · 2 · 3 control in the header or with `?m=`:
  1. `viewfinder`: a glass card docked at the bottom follows the project in focus.
  2. `unfold`: the row in focus opens in place with its still, then its loop.
  3. `ambient`: the still becomes soft, blurred light behind the list, with a small lens on the row.

  Heavy loops only load after a project has stayed in focus for a moment, and never on Save-Data or slow connections.

## Layout

- `index.html` + `src/orbit/`: the site (Orbit); `public/samples/orbit/` redirects old links
- `src/shared`: media rendering, hover preview, phone preview, space background, page chrome
- `tools/`: Cargo 3 extractor and content builder (`npm run content` writes `public/content.json`)
- `research/`: how the current Cargo site works, its media URL scheme, and one crawl report per page
- `RESUME.md`: resume built from the CV, the bio and the credits on Kinsey's Vimeo uploads

```
npm install
npm test          # vitest
npm run content   # refresh public/content.json from kinsey.pro + make MP4 loops (needs ffmpeg)
npm run dev       # opens http://127.0.0.1:5179/
npm run build     # static site in dist/; phone checks go via a VPS test site, not the local network
```

## Licence

The design and code © 2026 Mf ([DeBelg](https://github.com/DeBelg)), all rights reserved. Kinsey may use, host and modify it for his own website. All photographs, films and text belong to Kinsey and are not covered by this licence. See [LICENSE](LICENSE).
