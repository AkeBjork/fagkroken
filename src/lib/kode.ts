// Kodeblokker i .astro-sider (for eksempel lekeplassen), laget likt som kodeblokkene i Markdown:
// samme VS Code-farger (B76), linjenummer (B25) og kodevelger (B20, B27).
import { codeToHtml, type ShikiTransformer } from 'shiki';
import { linjenummer } from './linjenummer';
import { byttNavnIHtml } from './ordbok';

function somIMarkdown(sprak: string): ShikiTransformer {
    return {
        name: 'fagkroken-som-i-markdown',
        pre(node) {
            this.addClassToHast(node, 'astro-code');
            node.properties['data-language'] = sprak;
        },
    };
}

/** Kode som HTML. Uten linjenummer blir det en enkel boks uten verktøylinje (som utskrift). */
export async function kodeHtml(
    kode: string,
    sprak: string,
    kilde: string,
    { medLinjenummer = true }: { medLinjenummer?: boolean } = {},
): Promise<string> {
    const html = await codeToHtml(kode.trim(), {
        lang: sprak,
        themes: { light: 'light-plus', dark: 'dark-plus' },
        defaultColor: false,
        transformers: medLinjenummer ? [linjenummer(), somIMarkdown(sprak)] : [somIMarkdown(sprak)],
    });
    return byttNavnIHtml(html, kilde);
}
