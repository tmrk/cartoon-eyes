import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

// base matches the GitHub Pages URL: https://tmrk.github.io/cartoon-eyes/
export default defineConfig({
  plugins: [react()],
  base: '/cartoon-eyes/',
  resolve: {
    // src/components has its own node_modules (react gets auto-installed there as a
    // peer dep); without dedupe the production bundle ships two React copies and
    // crashes with a null hook dispatcher
    dedupe: ['react', 'react-dom'],
  },
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        examples: fileURLToPath(new URL('./examples.html', import.meta.url)),
      },
    },
  },
  server: {
    port: Number(process.env.PORT) || 3000,
  },
});
