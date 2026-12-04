// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://sladent.com',
  output: 'static',
  trailingSlash: 'always',
  // 'preserve' keeps folder/ URLs and makes en/404.astro into en/404.html
  build: { format: 'preserve', inlineStylesheets: 'auto' },
  vite: { plugins: [tailwindcss()] },
});
