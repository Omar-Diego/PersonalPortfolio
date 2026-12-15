// @ts-check
import { defineConfig } from 'astro/config';
import icon from 'astro-icon';
import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  output: 'server',
  adapter: vercel(),
  i18n: {
    locales: ['en', 'es'],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: false,
    },
  },
  redirects: {
    '/en': '/',
    '/en/': '/',
    '/en/gallery': '/gallery',
    '/en/privacy': '/privacy',
    '/en/legal-notice': '/legal-notice',
  },
  integrations: [icon()],
});
