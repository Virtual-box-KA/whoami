import { defineConfig } from 'astro/config';
import { readFileSync } from 'node:fs';

// Single source of truth: read site URL from site.config.json so the
// sitemap / canonical / OG URLs always match what you set in one place.
const siteConfig = JSON.parse(
  readFileSync(new URL('./site.config.json', import.meta.url), 'utf-8')
);

export default defineConfig({
  // The canonical domain. Change it in site.config.json (meta.siteUrl).
  site: siteConfig.meta?.siteUrl || 'https://example.com',
  // For GitHub Pages *project* sites (username.github.io/repo), set this to
  // '/repo-name/'. Leave as '/' for Vercel / Netlify / custom domains.
  base: '/',
  compressHTML: true,
  build: {
    format: 'directory'
  }
});
