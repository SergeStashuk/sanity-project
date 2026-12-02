// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

// SSR, so Sanity changes show up without a rebuild
export default defineConfig({
  adapter: node({
    mode: 'standalone',
  }),
  output: 'server',
});
