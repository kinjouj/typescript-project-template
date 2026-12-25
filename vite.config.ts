import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [
    react(),
  ],
  build: {
    outDir: './build',
    emptyOutDir: false,
    copyPublicDir: false,
    rolldownOptions: {
      input: {
        app: 'index.html',
      },
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'vendor',
              test: /node_modules/,
            },
            {
              name: 'react',
              test: /node_modules[\\/]react/,
              priority: 1,
            },
          ],
        },
        entryFileNames: 'js/app.js',
        chunkFileNames: 'js/[name]-[hash].js',
      },
    },
  },
});
