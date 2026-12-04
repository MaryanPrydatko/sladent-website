// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://sladent.com',
  output: 'static',
  trailingSlash: 'always',
  // 'preserve': every page is a folder/index.astro, so URLs stay folder/; only en/404.astro becomes en/404.html, the file the host serves for missing English URLs.
  build: { format: 'preserve', inlineStylesheets: 'auto' },
  vite: { plugins: [tailwindcss()] },
});
