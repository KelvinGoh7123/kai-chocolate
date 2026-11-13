import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { normalizeBasePath } from './src/lib/config/base-path.js';

export default defineConfig({
  build: { rolldownOptions: { output: { comments: { legal: true } } } },
  plugins: [
    tailwindcss(),
    sveltekit({
      preprocess: vitePreprocess(),
      adapter: adapter({ strict: true }),
      paths: { base: normalizeBasePath(process.env.BASE_PATH) },
    }),
  ],
});
