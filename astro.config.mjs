// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';

/**
 * GitHub Pages notes
 * ------------------
 * User/organisation page (https://you.github.io):        BASE_PATH=""
 * Project page   (https://you.github.io/portfolio):      BASE_PATH="/portfolio"
 *
 * Set these as repository *variables* (Settings > Secrets and variables >
 * Actions > Variables) so CI can build for the right URL, or put them in a
 * local `.env` (see .env.example).
 */
const env = loadEnv(process.env.NODE_ENV || 'production', process.cwd(), '');
const site =
  process.env.SITE_URL || env.SITE_URL || 'https://fervflow.github.io';
const base = process.env.BASE_PATH || env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  build: {
    inlineStylesheets: 'auto',
  },
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  devToolbar: {
    enabled: false,
  },
});
