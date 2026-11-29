# kinsey.pro revamp

A redesign of the portfolio of Kinsey, a cinematographer and photographer, built around his existing media.

**Status:** the Orbit direction is chosen. Aura and Nebula are kept for reference. Content is pulled live from his current Cargo site.

**Live:** https://debelg.github.io/kinsey-pro/ (Orbit: [/samples/orbit/](https://debelg.github.io/kinsey-pro/samples/orbit/)). Every push to `site` runs the tests, builds and publishes through `.github/workflows/pages.yml`. Search engines are kept out (`NOINDEX`) while kinsey.pro is still the real site. For a custom domain later, set `BASE_PATH: /` in the workflow, add the domain under Settings → Pages, and point DNS at GitHub Pages.

## Orbit

- Graphite black with mint and sky dust that joins into faint constellations near the cursor, and a soft pastel-yellow aura.
- **Desktop:** films are listed as an index. Hovering a title shows a floating preview: the still first, then the moving loop. The preview stays inside the screen and follows scrolling.
- **Phone:** the project in focus while scrolling previews itself. There are three variations, switchable with the 1 · 2 · 3 control in the header or with `?m=`:
  1. `viewfinder`: a glass card docked at the bottom follows the project in focus.
  2. `unfold`: the row in focus opens in place with its still, then its loop.
  3. `ambient`: the still becomes soft, blurred light behind the list, with a small lens on the row.

  Heavy loops only load after a project has stayed in focus for a moment, and never on Save-Data or slow connections.

## Layout

- `samples/orbit`: the chosen direction (`samples/aura` and `samples/nebula` are alternatives); `/` is the chooser
- `src/shared`: media rendering, hover preview, phone preview, space background, page chrome
- `tools/`: Cargo 3 extractor and content builder (`npm run content` writes `public/content.json`)
- `research/`: how the current Cargo site works, its media URL scheme, and one crawl report per page
- `RESUME.md`: resume built from the CV, the bio and the credits on Kinsey's Vimeo uploads

```
npm install
npm test          # vitest
npm run content   # refresh public/content.json from kinsey.pro
npm run dev       # opens http://127.0.0.1:5179/samples/orbit/
npm run build     # static site in dist/; phone checks go via a VPS test site, not the local network
```

## Licence

The design and code © 2026 Mf ([DeBelg](https://github.com/DeBelg)), all rights reserved. Kinsey may use, host and modify it for his own website. All photographs, films and text belong to Kinsey and are not covered by this licence. See [LICENSE](LICENSE).
