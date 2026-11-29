import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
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
