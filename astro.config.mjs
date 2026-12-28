// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://florian-noirbent.nofl.uk',
  output: 'static',
  redirects: {
    // Contact moved into the About page.
    '/contact': '/about#contact',
    // Set was renamed Karioka.
    '/games/set': '/games/karioka',
    // Rabbit jump was renamed Jumper.
    '/games/rabbit-jump': '/games/jumper'
  },
  vite: {
    plugins: [tailwindcss()]
  }
});
