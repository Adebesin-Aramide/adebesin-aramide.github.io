import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    // Stamped each time the site is built, so the footer date updates itself
    __LAST_UPDATED__: JSON.stringify(new Date().toISOString()),
  },
});