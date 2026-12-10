import { defineConfig } from 'vite';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

// Photos are optional: until they land in public/img the page draws its own placeholders.
// Restart the dev server after adding a file.
const has = (f) => existsSync(resolve(__dirname, 'public/img', f));

export default defineConfig({
  base: './',
  define: {
    __HAS_HERO__: JSON.stringify(has('hero.webp')),
    __HAS_MACRO__: JSON.stringify(has('paint-macro.webp')),
  },
  build: { target: 'es2020' },
});
