// @ts-check
import { defineConfig } from 'astro/config';
import { linjenummer } from './src/lib/linjenummer.ts';

// https://astro.build/config
export default defineConfig({
    site: 'https://akebjork.github.io',
    base: '/fagkroken',
    markdown: {
        shikiConfig: {
            // Midlertidig tema med god kontrast også på kommentarer (WCAG AA). Bestemmes i iterasjon 3.
            theme: 'github-dark-default',
            transformers: [linjenummer()],
        },
    },
});
