// Gjør øvingsoppgavene klare når siden bygges (B85, B97-B99).
// Teksten deles ved «## Hint» og «## Løsning …». Kodeblokkene får kodevelger og fagvelger som resten av siden.
import type { CollectionEntry } from 'astro:content';
import type { Fag } from './innhold';
import { fagAttributt, merkFag } from './innhold';
import { byttNavnIHtml } from './ordbok';

export type Niva = CollectionEntry<'oppgaver'>['data']['niva'];

export interface ForberedtOppgave {
    /** Id på siden, for eksempel «oppgave-sum-av-partall». */
    anker: string;
    underemne: string;
    tittel: string;
    niva: Niva;
    tekst: string;
    hint?: string;
    losninger: string[];
    kvalitetssikret: boolean;
    /** Verdien til data-fag når oppgaven bare gjelder noen av fagene i emnet (B23). */
    fag?: string;
}

/** Overskriftene i oppgaven flyttes ned, så de passer under oppgavetittelen, og mister id (unngår like id-er). */
function flyttOverskrifter(html: string, nivaer: number): string {
    return html.replace(/<(\/?)h([2-6])([^>]*)>/g, (_alt, slutt: string, n: string, attr: string) => {
        const nytt = Math.min(6, Number(n) + nivaer);
        return `<${slutt}h${nytt}${slutt ? '' : attr.replace(/\s*id="[^"]*"/, '')}>`;
    });
}

/**
 * Tekst under «### JavaScript» eller «### Python» hører til det språket, fram til neste overskrift.
 * Delen pakkes inn med data-fag, så fagvelgeren skjuler hele delen, ikke bare koden (B23).
 * Felles tekst skrives før språkene eller under en annen overskrift, for eksempel «### Utskrift».
 */
function delEtterSprak(html: string): string {
    let ut = '';
    let apen = false;
    for (const bit of html.split(/(<h[2-6][^>]*>[\s\S]*?<\/h[2-6]>)/)) {
        const m = bit.match(/^<h[2-6][^>]*\sdata-fag="([^"]+)"/);
        if (/^<h[2-6]/.test(bit)) {
            if (apen) ut += '</div>';
            apen = !!m;
            if (m) ut += `<div class="sprakdel" data-fag="${m[1]}">`;
        }
        ut += bit;
    }
    return apen ? `${ut}</div>` : ut;
}

export function forberedOppgaver(
    oppgaver: CollectionEntry<'oppgaver'>[],
    emneFag: string[],
    fag: Fag[],
    godkjente: Set<string>,
): ForberedtOppgave[] {
    return oppgaver.map((o) => {
        const [, underemne, slug] = o.id.split('/');
        const kilde = `src/content/oppgaver/${o.id}.md`;
        const html = merkFag(byttNavnIHtml(o.rendered?.html ?? '', kilde), fag);

        // Deler ved h2: [tekst, overskrift, innhold, overskrift, innhold, …]
        const deler = html.split(/<h2[^>]*>([\s\S]*?)<\/h2>/);
        const tekstDel = deler[0];
        let hint: string | undefined;
        const losningDeler: string[] = [];
        for (let i = 1; i < deler.length; i += 2) {
            const overskrift = deler[i].replace(/<[^>]+>/g, '').trim();
            if (/^hint$/i.test(overskrift)) hint = deler[i + 1];
            else if (/^løsning/i.test(overskrift)) losningDeler.push(deler[i + 1]);
            else throw new Error(`${kilde}: ukjent overskrift «## ${overskrift}». Bruk «## Hint» eller «## Løsning».`);
        }
        const flere = losningDeler.length > 1;
        const fagForOppgave = o.data.fag ?? emneFag;
        return {
            anker: `oppgave-${slug}`,
            underemne,
            tittel: o.data.tittel,
            niva: o.data.niva,
            // Under oppgavetittelen (h3): ### i Markdown blir h4. Med flere løsninger står «Løsning 1» som h4, og ### blir h5.
            tekst: flyttOverskrifter(delEtterSprak(tekstDel), 1),
            hint: hint ? flyttOverskrifter(delEtterSprak(hint), 1) : undefined,
            losninger: losningDeler.map((l) => flyttOverskrifter(delEtterSprak(l), flere ? 2 : 1)),
            kvalitetssikret: godkjente.has(`oppgave/${o.id}`),
            fag: fagForOppgave.length < emneFag.length ? fagAttributt(fagForOppgave) : undefined,
        };
    });
}
