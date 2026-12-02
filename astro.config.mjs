// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // URL pública: se usa para armar links absolutos (canónico e imagen para compartir).
  site: 'https://gestion-landing.vercel.app',
  vite: {
    plugins: [tailwindcss()]
  }
});
