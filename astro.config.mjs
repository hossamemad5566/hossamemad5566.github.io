import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://hossam-emad.web.app',
  integrations: [tailwind()],
});
