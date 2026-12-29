import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // Keep output directory as `build` to stay compatible with existing Vercel CRA settings.
    outDir: 'build',
    emptyOutDir: true,
  },
});
