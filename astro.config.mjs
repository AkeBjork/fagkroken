// @ts-check
import { defineConfig } from 'astro/config';
import { linjenummer } from './src/lib/linjenummer.ts';

// https://astro.build/config
export default defineConfig({
    site: 'https://akebjork.github.io',
    base: '/fagkroken',
    markdown: {
        shikiConfig: {
            // Standardtemaet i VS Code, som elevene kjenner (B76). Lys og mørk modus velges med CSS (kode.css).
            themes: {
                light: 'light-plus',
                dark: 'dark-plus',
            },
            defaultColor: false,
            transformers: [linjenummer()],
        },
    },
});
