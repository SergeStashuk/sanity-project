// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import vercel from '@astrojs/vercel';

// SSR, so Sanity changes show up without a rebuild
export default defineConfig({
  // Vercel sets VERCEL=1 when it builds, everywhere else use Node
  adapter: process.env.VERCEL ? vercel() : node({ mode: 'standalone' }),
  output: 'server',
});
