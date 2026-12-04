import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base path must match the GitHub Pages project site path: /fresherkit-india/
export default defineConfig({
  plugins: [react()],
  base: '/fresherkit-india/',
});
