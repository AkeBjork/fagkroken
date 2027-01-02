// Ord som kan trykkes på (B101-B103): fagbegreper fra begrepslisten og kodeord fra src/data/kodeord.yaml.
// Ordet blir en knapp som åpner en liten boks (nettleserens innebygde popover) med forklaring og eksempel.
// Popover virker med tastatur og uten JavaScript, og lukkes med Escape eller ved å trykke utenfor.
// Første gang i hver del (teksten, og hver øvingsoppgave) blir ordet en knapp (B102). Senere forekomster blir vanlig tekst
// med data-ord, så valget «Hver gang» kan gjøre dem til knapper, og «Av» kan gjøre alle til tekst (B104, scripts/ordforklaring.ts).
import type { CollectionEntry } from 'astro:content';
import type { Fag } from './innhold';
import { begrepNavn, definisjonHtml, fagAttributt, lenke } from './innhold';
import { kodeHtml } from './kode';
import { byttNavnIKode } from './ordbok';
import { t } from '../i18n';

type Begrep = CollectionEntry<'begreper'>;
type Kodeord = CollectionEntry<'kodeord'>;
type Sprak = 'js' | 'python';

interface Forklaring {
    nokkel: string;
    tittel: string;
    /** Forklaringen som HTML (allerede trygg). */
    tekst: string;
    eksempel?: Partial<Record<Sprak, string>>;
    utskrift?: string | Partial<Record<Sprak, string>>;
    /** Forklaringen og eksemplet er godkjent av læreren (B103). */
    godkjent: boolean;
    lesMer?: string;
}

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const dekodet = (s: string) =>
    s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');

/** Bøyningsformer av et begrep: «løkke» gir løkke, løkka, løkker, løkkene og løkken. */
function former(ord: string): string[] {
    const o = ord.toLowerCase();
    if (o.endsWith('e')) {
        const stamme = o.slice(0, -1);
        return [o, ...['en', 'er', 'ene', 'a'].map((e) => stamme + e)];
    }
    if (o.endsWith('el')) {
        const stamme = o.slice(0, -2) + 'l';
        return [o, `${o}en`, `${stamme}er`, `${stamme}ene`];
    }
    return [o, ...['en', 'er', 'ene', 'et', 'a'].map((e) => o + e)];
}

const tegnFor = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Ord inni disse elementene blir aldri knapper.
const hoppOver = new Set(['a', 'button', 'code', 'pre', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'summary', 'label', 'legend', 'script', 'style', 'template', 'figcaption', 'svg']);

/** Fagene som bruker språket, som verdi til data-fag, eller ingenting når alle fagene bruker det. */
export function fagForSprak(sprak: Sprak, fag: Fag[]): string | undefined {
    const navn = sprak === 'js' ? 'javascript' : 'python';
    const ider = fag.filter((f) => (f.data.programmeringssprak as string[]).includes(navn)).map((f) => f.id);
    return ider.length < fag.length ? fagAttributt(ider) : undefined;
}

/**
 * Kodeeksempel i JavaScript og/eller Python med utskrift, uten linjenummer. Brukes i boksene og i begrepslisten.
 * Hvert språk merkes med fag, så fagvelgeren virker (B23).
 */
export async function eksempelHtml(
    eksempel: Partial<Record<Sprak, string>> | undefined,
    utskrift: string | Partial<Record<Sprak, string>> | undefined,
    fag: Fag[],
    kilde: string,
): Promise<string> {
    const o = t.ordforklaring;
    const deler: string[] = [];
    for (const sprak of ['js', 'python'] as const) {
        const kode = eksempel?.[sprak];
        if (!kode) continue;
        const f = fagForSprak(sprak, fag);
        const dataFag = f ? ` data-fag="${f}"` : '';
        const kodeblokk = byttNavnIKode(await kodeHtml(kode, sprak, kilde, { medLinjenummer: false }));
        const ut = typeof utskrift === 'string' ? undefined : utskrift?.[sprak];
        deler.push(
            `<div class="ordboble-eksempel"${dataFag}><p class="ordboble-sprak">${sprak === 'js' ? 'JavaScript' : 'Python'}</p>${kodeblokk}${
                ut ? `<p class="ordboble-sprak">${o.utskrift}</p><pre class="ordboble-utskrift">${escape(ut)}</pre>` : ''
            }</div>`,
        );
    }
    if (typeof utskrift === 'string') {
        deler.push(`<p class="ordboble-sprak">${o.utskrift}</p><pre class="ordboble-utskrift">${escape(utskrift)}</pre>`);
    }
    return deler.join('');
}

/** Felles for en hel side: gir unike id-er til boksene. */
export class Ordforklaringer {
    private teller = 0;
    private begreper: { begrep: Begrep; monster: RegExp }[];

    constructor(
        begreper: Begrep[],
        private kodeord: Kodeord[],
        private fag: Fag[],
        /** Det som er godkjent av læreren (B105). */
        private godkjente: Set<string>,
        /** Om en side (emne/underemne) har tekst. «Les mer» vises bare når siden finnes. */
        private finnes: (sti: string) => boolean,
        private prefiks = 'ord',
    ) {
        this.begreper = begreper.filter((b) => b.data.iTeksten).map((b) => ({
            begrep: b,
            monster: new RegExp(`(?<![\\p{L}\\p{N}])(${former(b.data.begrep).map(tegnFor).join('|')})(?![\\p{L}\\p{N}])`, 'iu'),
        }));
    }

    /** Lager en ny del. Ord som allerede er gjort til knapp i delen, blir ikke det igjen (B102). */
    nyDel() {
        const sett = new Map<string, string>();
        return { merk: (html: string) => this.merk(html, sett) };
    }

    private async merk(html: string, sett: Map<string, string>): Promise<string> {
        const bokser: Promise<string>[] = [];
        const lagKnapp = (f: Forklaring, innhold: string) => {
            const brukt = sett.get(f.nokkel);
            if (brukt) return `<span class="ord-tekst" data-ord="${brukt}">${innhold}</span>`;
            const id = `${this.prefiks}-${++this.teller}`;
            sett.set(f.nokkel, id);
            bokser.push(this.boks(id, f));
            return `<button type="button" class="ordforklaring" data-ord="${id}" data-forste="" popovertarget="${id}" aria-describedby="${id}-hint">${innhold}</button>`;
        };

        const biter = html.split(/(<[^>]+>)/);
        const stabel: string[] = [];
        let iPre = 0;
        for (let i = 0; i < biter.length; i++) {
            const bit = biter[i];
            if (bit.startsWith('<')) {
                const m = bit.match(/^<(\/?)([a-zA-Z0-9]+)/);
                if (!m) continue;
                const [, slutt, navn] = m;
                const tagg = navn.toLowerCase();
                if (tagg === 'pre') iPre += slutt ? -1 : 1;

                // `kode` i teksten (ikke i kodeblokker): blir knapp hvis den inneholder et kodeord.
                if (tagg === 'code' && !slutt && iPre === 0 && stabel.every((s) => s !== 'a' && s !== 'button')) {
                    let j = i + 1;
                    let dybde = 1;
                    for (; j < biter.length; j++) {
                        if (/^<code[\s>]/i.test(biter[j])) dybde++;
                        else if (/^<\/code>/i.test(biter[j]) && --dybde === 0) break;
                    }
                    const innhold = biter.slice(i, j + 1).join('');
                    const tekst = dekodet(
                        innhold.replace(/<span class="v-(?!en-camel)[^"]*">[^<]*<\/span>/g, '').replace(/<[^>]+>/g, ''),
                    );
                    const treff = this.kodeord.find((k) => k.data.sok.some((s) => tekst.includes(s)));
                    if (treff) {
                        biter.splice(i, j - i + 1, lagKnapp(this.fraKodeord(treff), innhold));
                    }
                    continue;
                }

                if (/\/>$/.test(bit)) continue;
                if (slutt) {
                    const plass = stabel.lastIndexOf(tagg);
                    if (plass !== -1) stabel.splice(plass);
                } else if (!/^(br|img|hr|input|meta|link|source|wbr)$/.test(tagg)) {
                    stabel.push(tagg);
                }
                continue;
            }

            // Vanlig tekst: alle begrepene, det som står først i teksten først.
            if (iPre > 0 || stabel.some((s) => hoppOver.has(s)) || bit.trim() === '') continue;
            let rest = bit;
            let ferdig = '';
            for (;;) {
                let forst: { begrep: Begrep; index: number; ord: string } | undefined;
                for (const { begrep, monster } of this.begreper) {
                    const m = rest.match(monster);
                    if (m?.index !== undefined && (!forst || m.index < forst.index)) forst = { begrep, index: m.index, ord: m[0] };
                }
                if (!forst) break;
                ferdig += rest.slice(0, forst.index) + lagKnapp(this.fraBegrep(forst.begrep), forst.ord);
                rest = rest.slice(forst.index + forst.ord.length);
            }
            biter[i] = ferdig + rest;
        }
        return biter.join('') + (await Promise.all(bokser)).join('');
    }

    private fraBegrep(b: Begrep): Forklaring {
        return {
            nokkel: `begreper/${b.id}`,
            tittel: begrepNavn(b),
            tekst: definisjonHtml(b, this.fag),
            eksempel: b.data.eksempel,
            utskrift: b.data.utskrift,
            // Definisjonen og eventuelt eksemplet må begge være godkjent.
            godkjent: this.godkjente.has(`begrep/${b.id}`) && (!b.data.eksempel || this.godkjente.has(`begrep-eksempel/${b.id}`)),
            lesMer: b.data.lesMer && this.finnes(b.data.lesMer) ? b.data.lesMer : undefined,
        };
    }

    private fraKodeord(k: Kodeord): Forklaring {
        return {
            nokkel: `kodeord/${k.id}`,
            tittel: k.data.ord,
            tekst: escape(k.data.forklaring),
            eksempel: k.data.eksempel,
            utskrift: k.data.utskrift,
            godkjent: this.godkjente.has(`kodeord/${k.id}`),
        };
    }

    private async boks(id: string, f: Forklaring): Promise<string> {
        const o = t.ordforklaring;
        const deler = await eksempelHtml(f.eksempel, f.utskrift, this.fag, `ordforklaring ${f.nokkel}`);
        const merke = f.godkjent
            ? ''
            : `<p class="utkast utkast-liten"><svg class="ikon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/></svg><span><strong>${t.kvalitet.ikkeKvalitetssikret}</strong></span></p>`;
        const lesMer = f.lesMer ? `<p class="ordboble-mer"><a href="${lenke(`emner/${f.lesMer}/`)}">${o.lesMer}</a></p>` : '';
        return `<div id="${id}" popover class="ordboble" role="dialog" aria-labelledby="${id}-tittel">
<div class="ordboble-topp"><p class="ordboble-tittel" id="${id}-tittel">${escape(f.tittel)}</p><button type="button" class="ordboble-lukk" popovertarget="${id}" popovertargetaction="hide"><svg class="ikon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg><span class="skjult-for-oyet">${o.lukk}</span></button></div>
${merke}<p>${f.tekst}</p>${deler}${lesMer}
<span id="${id}-hint" hidden>${o.trykkForForklaring}</span></div>`;
    }
}
