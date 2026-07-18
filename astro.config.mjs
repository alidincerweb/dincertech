import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({
  site: 'https://www.dincertech.com',
  output: 'static',
  integrations: [sitemap(), mdx(), react()],
  vite: { plugins: [tailwindcss()] },
  markdown: { syntaxHighlight: 'shiki' },
});
