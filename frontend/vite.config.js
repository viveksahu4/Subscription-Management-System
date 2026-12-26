import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

// Name of the GitHub repository -> site is served at
// https://<user>.github.io/<repo>/
const REPO_NAME = 'Subscription-Management-System';

// GitHub Pages has no server-side rewrites. Copying index.html to 404.html
// lets the React Router app handle deep links (e.g. /classes/aerobics).
function spaFallback404() {
  let outDir;
  return {
    name: 'spa-fallback-404',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const index = path.join(outDir, 'index.html');
      if (fs.existsSync(index)) {
        fs.copyFileSync(index, path.join(outDir, '404.html'));
      }
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), spaFallback404()],
  // Dev server stays at '/', production build (and `vite preview`) is served
  // from the repo sub-path.
  base: mode === 'production' ? `/${REPO_NAME}/` : '/',
  server: {
    port: 3000,
    proxy: {
      '/api': { target: 'http://localhost:5000', changeOrigin: true },
    },
  },
}));
