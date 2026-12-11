import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' keeps every link relative, so the built site works on any host or sub-folder.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { assetsInlineLimit: 0 }
});
