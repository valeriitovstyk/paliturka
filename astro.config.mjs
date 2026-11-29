// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages: SITE_URL = https://<user>.github.io, BASE_PATH = /<repo>/ (set in the deploy workflow).
// Later, to add a backend: install @astrojs/node, set `output: 'server'` (or keep static pages and
// mark only API routes with `export const prerender = false`) and add the adapter here.
export default defineConfig({
  site: process.env.SITE_URL || 'https://example.github.io',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  build: { format: 'directory', assets: 'assets' },
});
