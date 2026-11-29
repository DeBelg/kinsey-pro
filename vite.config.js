import { defineConfig } from 'vite';

// NOINDEX=1 (set in the Pages workflow): every page gets <meta name="robots" content="noindex">
// and the build ships a robots.txt that disallows everything, so the redesign never competes
// with kinsey.pro in search. Remove NOINDEX when this becomes the real site.
function noindex() {
  const on = process.env.NOINDEX === '1';
  return {
    name: 'noindex',
    transformIndexHtml: (html) => (on ? html.replace('<head>', '<head>\n  <meta name="robots" content="noindex, nofollow" />') : html),
    generateBundle() {
      if (on) this.emitFile({ type: 'asset', fileName: 'robots.txt', source: 'User-agent: *\nDisallow: /\n' });
    },
  };
}

// One page: the Orbit design at the root (public/samples/orbit/ redirects old links).
export default defineConfig({
  plugins: [noindex()],
  build: { target: 'es2022' },
  esbuild: { target: 'es2022' },
  test: { include: ['test/**/*.test.js'] },
});
