// @ts-check
import { defineConfig } from 'astro/config';
import { linjenummer } from './src/lib/linjenummer.ts';

// https://astro.build/config
export default defineConfig({
    site: 'https://akebjork.github.io',
    base: '/fagkroken',
    markdown: {
        shikiConfig: {
            transformers: [linjenummer()],
        },
    },
});
