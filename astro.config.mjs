// @ts-check
import {defineConfig} from 'astro/config';
import react from '@astrojs/react';

// User site: served from the domain root, so no `base` is needed.
export default defineConfig({
  site: 'https://ekansh09.github.io',
  integrations: [react()],
  build: {inlineStylesheets: 'auto'},
});
