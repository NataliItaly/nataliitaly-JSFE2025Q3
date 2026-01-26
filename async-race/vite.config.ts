import { defineConfig } from 'vite';

export default defineConfig({
  base: '/nataliitaly-JSFE2025Q3/async-race/',
  build: {
    outDir: 'dist',
    emptyOutDir: true
  },
  server: {
    port: 5173,
  }
});
