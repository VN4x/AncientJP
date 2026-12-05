import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import alpine from '@astrojs/alpinejs';

export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [alpine()],
});
