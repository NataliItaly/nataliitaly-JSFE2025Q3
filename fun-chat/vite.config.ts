import { defineConfig } from 'vite';

export default defineConfig({
  base: '/nataliitaly-JSFE2025Q3/fun-chat/',
  build: {
    outDir: 'dist',
    emptyOutDir: true
  },
  server: {
    port: 5173,
  }
});