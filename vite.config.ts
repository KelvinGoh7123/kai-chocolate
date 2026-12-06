import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { normalizeBasePath } from './src/lib/config/base-path.js';
import { siteUrlFor } from './src/lib/config/site-url.js';

const base = normalizeBasePath(process.env.BASE_PATH);
// Phase 4E: a build-time choice of sound design for the owner's comparison (src/lib/sound/config.ts).
const sound = process.env.KAI_SOUND || null;
const designs = ['v218', 'v217-a', 'v217-b', 'v217-c', 'v216', 'off'];
if (sound !== null && !designs.includes(sound))
  throw new Error(`KAI_SOUND must be one of ${designs.join(', ')}.`);

export default defineConfig({
  // Phase 4E: the confirmed public address, or null (see src/lib/config/site-url.js).
  define: {
    __KAI_SITE_URL__: JSON.stringify(siteUrlFor(process.env.SITE_URL, base)),
    __KAI_SOUND__: JSON.stringify(sound),
  },
  build: { rolldownOptions: { output: { comments: { legal: true } } } },
  plugins: [
    tailwindcss(),
    sveltekit({
      preprocess: vitePreprocess(),
      adapter: adapter({ strict: true }),
      paths: { base },
    }),
  ],
});
