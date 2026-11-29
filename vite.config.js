import { defineConfig } from 'vite';
import { resolve } from 'node:path';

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

export default defineConfig({
  plugins: [noindex()],
  build: {
    target: 'es2022',
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        aura: resolve(__dirname, 'samples/aura/index.html'),
        nebula: resolve(__dirname, 'samples/nebula/index.html'),
        orbit: resolve(__dirname, 'samples/orbit/index.html'),
      },
    },
  },
  esbuild: { target: 'es2022' },
  test: { include: ['test/**/*.test.js'] },
});
