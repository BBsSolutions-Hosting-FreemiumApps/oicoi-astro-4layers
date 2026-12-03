import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';

const repoRoot = fileURLToPath(new URL('../..', import.meta.url));

export default defineConfig({
  build: {
    // OiCoi-palet + theme zijn samen < 4 KB; 'auto' (default) inline't ze dan in de HTML.
    // 'never' forceert altijd een externe, gebundelde stylesheet: deterministische output
    // (dist/_astro/*.css + <link rel="stylesheet">), conform de output-tests en Variant A.
    inlineStylesheets: 'never',
  },
  vite: {
    fs: {
      allow: [repoRoot],
    },
  },
});
