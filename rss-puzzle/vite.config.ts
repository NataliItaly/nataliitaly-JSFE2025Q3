import { defineConfig } from 'vite';

export default defineConfig({
  root: 'src',
  base: '/nataliitaly-JSFE2025Q3/rss-puzzle/',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },
});
