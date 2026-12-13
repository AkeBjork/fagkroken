// Linjenummer i kodeblokker, som i lærerens presentasjoner: grå og høyrejustert til venstre for koden.
// Nummeret skjules for skjermlesere og kommer ikke med når koden kopieres.
// Utskrift fra et program (språket «text») får ikke linjenummer.
import type { ShikiTransformer } from 'shiki';

const utenLinjenummer = new Set(['text', 'txt', 'plaintext']);

export function linjenummer(): ShikiTransformer {
    return {
        name: 'fagkroken-linjenummer',
        pre(node) {
            if (utenLinjenummer.has(this.options.lang)) return;
            this.addClassToHast(node, 'med-linjenummer');
        },
        line(node, linje) {
            if (utenLinjenummer.has(this.options.lang)) return;
            node.children.unshift({
                type: 'element',
                tagName: 'span',
                properties: { class: 'linjenummer', 'aria-hidden': 'true' },
                children: [{ type: 'text', value: String(linje) }],
            });
        },
    };
}
