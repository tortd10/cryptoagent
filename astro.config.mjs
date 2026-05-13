import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import vercel from '@astrojs/vercel';

export default defineConfig({
  build: {
        inlineStylesheets: "always",
    },
    compressHTML: true,
    prefetch: true,
    devToolbar: {
        enabled: false,
    },
  integrations: [tailwind(), vercel()],
  output: 'static',
  adapter: vercel({
    skewProtection: true,
  }),
});
