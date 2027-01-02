// Henter innholdet og sjekker at samlingene henger sammen.
// Finner sjekken en feil, stopper byggingen med en melding på norsk.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { getCollection, type CollectionEntry } from 'astro:content';
import { godkjenteNokler } from './godkjenning.mjs';

export type Fag = CollectionEntry<'fag'>;
export type Emne = CollectionEntry<'emner'>;
export type Underemne = Emne['data']['underemner'][number];

let sjekket = false;
let lagretGodkjente: Set<string> | undefined;

export async function hentInnhold() {
    const fag = (await getCollection('fag')).sort((a, b) => a.data.rekkefolge - b.data.rekkefolge);
    const emner = await getCollection('emner');
    const bokkobling = await getCollection('bokkobling');
    const tekster = await getCollection('underemner');
    const begreper = await getCollection('begreper');
    const kodeord = await getCollection('kodeord');
    const oppgaver = (await getCollection('oppgaver')).sort((a, b) => a.data.rekkefolge - b.data.rekkefolge);

    if (!sjekket) {
        sjekkSammenheng(fag, emner, bokkobling, tekster, begreper, oppgaver);
        sjekket = true;
    }

    // Det læreren har godkjent, og som ikke er endret siden (B105). Nøkler som «tekst/lokker/for-lokker».
    // Under bygging endres ikke innholdet, så listen regnes ut bare én gang. Det gjør byggingen mange ganger raskere.
    const godkjente: Set<string> = (import.meta.env.PROD && lagretGodkjente) || godkjenteNokler();
    lagretGodkjente = godkjente;

    return { fag, emner, bokkobling, tekster, begreper, oppgaver, kodeord, godkjente };
}

function sjekkSammenheng(
    fag: Fag[],
    emner: Emne[],
    bokkobling: CollectionEntry<'bokkobling'>[],
    tekster: CollectionEntry<'underemner'>[],
    begreper: CollectionEntry<'begreper'>[],
    oppgaver: CollectionEntry<'oppgaver'>[],
) {
    const feil: string[] = [];
    const fagId = new Set(fag.map((f) => f.id));
    const emneId = new Set(emner.map((e) => e.id));

    for (const b of begreper) {
        if (!emneId.has(b.data.emne)) feil.push(`Begrepet «${b.id}» viser til emnet «${b.data.emne}», som ikke finnes.`);
        if (b.data.lesMer) {
            const [e, u] = b.data.lesMer.split('/');
            const finnes = emner.find((x) => x.id === e)?.data.underemner.some((x) => x.id === u);
            if (!finnes) feil.push(`Begrepet «${b.id}» har «les mer» til «${b.data.lesMer}», som ikke finnes.`);
        }
        for (const f of b.data.fag) {
            if (!fagId.has(f)) feil.push(`Begrepet «${b.id}» viser til faget «${f}», som ikke finnes.`);
        }
    }

    for (const emne of emner) {
        for (const f of emne.data.fag) {
            if (!fagId.has(f)) feil.push(`Emnet «${emne.id}» viser til faget «${f}», som ikke finnes.`);
        }
        const sett = new Set<string>();
        for (const under of emne.data.underemner) {
            if (sett.has(under.id)) feil.push(`Emnet «${emne.id}» har underemnet «${under.id}» to ganger.`);
            sett.add(under.id);
            for (const f of under.fag ?? []) {
                if (!emne.data.fag.includes(f)) {
                    feil.push(`Underemnet «${emne.id}/${under.id}» har faget «${f}», men emnet har det ikke.`);
                }
            }
        }
    }

    for (const kobling of bokkobling) {
        if (!fagId.has(kobling.data.fag)) feil.push(`Bokkoblingen «${kobling.id}» viser til et fag som ikke finnes.`);
        for (const e of kobling.data.emner) {
            if (!emneId.has(e)) feil.push(`Bokkoblingen «${kobling.id}» viser til emnet «${e}», som ikke finnes.`);
            const emne = emner.find((x) => x.id === e);
            if (emne && !emne.data.fag.includes(kobling.data.fag)) {
                feil.push(`Bokkoblingen «${kobling.id}» viser til «${e}», som ikke hører til faget.`);
            }
        }
    }

    for (const tekst of tekster) {
        tekst.data.quiz.forEach((s, i) => {
            for (const f of s.fag ?? []) {
                if (!fagId.has(f)) feil.push(`Spørsmål ${i + 1} i «${tekst.id}.md» viser til faget «${f}», som ikke finnes.`);
            }
        });
        const [e, u] = tekst.id.split('/');
        const emne = emner.find((x) => x.id === e);
        if (!emne || !emne.data.underemner.some((x) => x.id === u)) {
            feil.push(`Teksten «${tekst.id}.md» hører ikke til noe underemne i src/data/emner.yaml.`);
        }
    }

    for (const oppgave of oppgaver) {
        const deler = oppgave.id.split('/');
        const emne = emner.find((x) => x.id === deler[0]);
        if (deler.length !== 3 || !emne || !emne.data.underemner.some((x) => x.id === deler[1])) {
            feil.push(`Oppgaven «${oppgave.id}.md» må ligge i src/content/oppgaver/<emne>/<underemne>/, og underemnet må finnes.`);
        } else if (!tekster.some((x) => x.id === `${deler[0]}/${deler[1]}`)) {
            feil.push(`Oppgaven «${oppgave.id}.md» hører til et underemne som ikke har tekst ennå.`);
        }
        for (const f of oppgave.data.fag ?? []) {
            if (!emne?.data.fag.includes(f)) feil.push(`Oppgaven «${oppgave.id}.md» har faget «${f}», men emnet har det ikke.`);
        }
        if (!/^## Løsning/m.test(oppgave.body ?? '')) feil.push(`Oppgaven «${oppgave.id}.md» mangler «## Løsning».`);
    }

    if (feil.length > 0) {
        throw new Error(`Innholdet henger ikke sammen:\n- ${feil.join('\n- ')}`);
    }
}

/** Fagene et underemne gjelder: underemnets egne fag, ellers emnets. */
export function fagForUnderemne(emne: Emne, under: Underemne): string[] {
    return under.fag ?? emne.data.fag;
}

/** Verdien til data-fag: fag-id-ene sortert og skilt med mellomrom, for eksempel «it1 it2». */
export function fagAttributt(fag: string[]): string {
    return [...fag].sort().join(' ');
}

/**
 * CSS for fagvelgeren (B23): et element med data-fag skjules når alle fagene det hører til, er skjult.
 * Uten JavaScript er ingenting skjult. Lages fra faglisten, så nye fag virker uten å endre koden.
 */
export function fagvelgerCss(fagId: string[]): string {
    const regler: string[] = [];
    const n = fagId.length;
    for (let maske = 1; maske < 1 << n; maske++) {
        const utvalg = fagId.filter((_, i) => maske & (1 << i));
        const rot = utvalg.map((f) => `[data-skjul-${f}]`).join('');
        regler.push(`:root${rot} [data-fag="${fagAttributt(utvalg)}"]`);
    }
    return `${regler.join(',\n')} { display: none !important; }`;
}

const sprakAlias: Record<string, string> = { js: 'javascript', javascript: 'javascript', py: 'python', python: 'python' };
const sprakOverskrift: Record<string, string> = { javascript: 'JavaScript', python: 'Python' };

/**
 * Merker kodeblokker og språkoverskrifter («## JavaScript», «## Python») med fagene som bruker språket,
 * så fagvelgeren kan skjule dem på felles emner (B23).
 */
export function merkFag(html: string, fag: Fag[]): string {
    const fagForSprak = (sprak: string) =>
        fag.filter((f) => (f.data.programmeringssprak as string[]).includes(sprak)).map((f) => f.id);

    html = html.replace(/<pre([^>]*)data-language="([^"]*)"/g, (alt, foran: string, kode: string) => {
        const sprak = sprakAlias[kode];
        const ider = sprak ? fagForSprak(sprak) : [];
        return ider.length > 0 ? `<pre${foran}data-language="${kode}" data-fag="${fagAttributt(ider)}"` : alt;
    });

    for (const [sprak, tekst] of Object.entries(sprakOverskrift)) {
        const ider = fagForSprak(sprak);
        if (ider.length === 0) continue;
        html = html.replace(
            new RegExp(`<(h[2-5])([^>]*)>${tekst}</h[2-5]>`, 'g'),
            (_alt, tagg: string, attr: string) => `<${tagg}${attr} data-fag="${fagAttributt(ider)}">${tekst}</${tagg}>`,
        );
    }
    return html;
}

/**
 * Tekst under en språkoverskrift («JavaScript» eller «Python») hører til det språket, fram til neste overskrift.
 * Delen pakkes inn med data-fag, så fagvelgeren skjuler hele delen, ikke bare koden (B23, B108).
 * Felles tekst skrives før språkene eller under en annen overskrift, for eksempel «### Utskrift».
 * Varsler når felles tekst nevner ett av språkene («I Python …»), fordi den da bør deles.
 */
export function delEtterSprak(html: string, kilde: string, flereFag = true): string {
    // Delene samles først, så språkdeler som står rett etter hverandre kan settes i et par (B135).
    const deler: { html: string; sprak: boolean }[] = [];
    let apen: { html: string; sprak: boolean } | null = null;
    const felles: string[] = [];
    for (const bit of html.split(/(<h[2-6][^>]*>[\s\S]*?<\/h[2-6]>)/)) {
        const m = bit.match(/^<h[2-6][^>]*\sdata-fag="([^"]+)"/);
        if (/^<h[2-6]/.test(bit)) {
            apen = m ? { html: `<div class="sprakdel" data-fag="${m[1]}">${bit}`, sprak: true } : null;
            deler.push(apen ?? { html: bit, sprak: false });
        } else if (apen) {
            apen.html += bit;
        } else {
            felles.push(bit.replace(/<pre[\s\S]*?<\/pre>/g, '').replace(/<[^>]+>/g, ' '));
            deler.push({ html: bit, sprak: false });
        }
    }
    const blandet = felles.join(' ').match(/\b[Ii] (JavaScript|Python)\b[^.]*\./g);
    // Emner for bare ett fag har ikke noe å dele.
    if (blandet && flereFag) {
        console.warn(`[språk] ${kilde}: felles tekst som nevner ett språk, bør stå under «### JavaScript» eller «### Python»:\n  ${blandet.join('\n  ')}`);
    }

    // To eller flere språkdeler på rad (bare mellomrom imellom) pakkes i .sprakpar.
    // På brede skjermer står de da side om side når begge fag vises (B135).
    let ut = '';
    for (let i = 0; i < deler.length; i++) {
        if (!deler[i].sprak) {
            ut += deler[i].html;
            continue;
        }
        const par = [deler[i].html + '</div>'];
        let j = i + 1;
        while (j < deler.length) {
            if (deler[j].sprak) par.push(deler[j].html + '</div>');
            else if (deler[j].html.trim() !== '') break;
            j++;
        }
        // Side om side bare når all koden får plass i en halv spalte. Ellers står delene under hverandre som før.
        const passer = par.every((del) => lengsteKodelinje(del) <= maksLinjeSideOmSide);
        ut += par.length > 1 && passer ? `<div class="sprakpar">${par.join('')}</div>` : par.join('');
        i = j - 1;
    }
    return ut;
}

/** Så mange tegn får plass i en kodeblokk i en halv spalte på en PC med 1280 px bredde, også med rullefelt (målt 2026-12-15).
 *  Henger sammen med bruddpunktet for .sprakpar i grunn.css (80rem). */
const maksLinjeSideOmSide = 38;

/**
 * Den lengste kodelinjen i HTML-en, målt i den lengste av de fire kodestilene (B20),
 * så koden ikke kuttes uansett hva eleven har valgt i kodevelgeren.
 */
export function lengsteKodelinje(html: string): number {
    const kode = [...html.matchAll(/<pre[\s\S]*?<\/pre>/g)].map((m) => m[0].replace(/<span class="linjenummer"[^>]*>[^<]*<\/span>/g, ''));
    let lengst = 0;
    for (const stil of ['en-camel', 'en-snake', 'nb-camel', 'nb-snake']) {
        const andre = new RegExp(`<span class="v-(?!${stil}")[a-z-]+">[^<]*</span>`, 'g');
        for (const blokk of kode) {
            const tekst = blokk
                .replace(andre, '')
                .replace(/<[^>]+>/g, '')
                .replace(/&lt;/g, '<')
                .replace(/&gt;/g, '>')
                .replace(/&quot;/g, '"')
                .replace(/&#39;|&#x27;/g, "'")
                .replace(/&amp;/g, '&');
            for (const linje of tekst.split('\n')) lengst = Math.max(lengst, [...linje].length);
        }
    }
    return lengst;
}

/** Begrepet med engelsk term i parentes når den finnes (B112): «løkke (loop)». */
export function begrepNavn(b: CollectionEntry<'begreper'>): string {
    return b.data.engelsk ? `${b.data.begrep} (${b.data.engelsk})` : b.data.begrep;
}

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Fagene som bruker et språk, som verdi til data-fag («it1»), eller undefined når alle fagene bruker det. */
export function fagForKode(sprak: 'js' | 'python', fag: Fag[]): string | undefined {
    const navn = sprak === 'js' ? 'javascript' : 'python';
    const ider = fag.filter((f) => (f.data.programmeringssprak as string[]).includes(navn)).map((f) => f.id);
    return ider.length < fag.length ? fagAttributt(ider) : undefined;
}

/** Tilleggene for hvert språk i et begrep, med fagene de hører til (B108). */
export function sprakTillegg(b: CollectionEntry<'begreper'>, fag: Fag[]): { fag?: string; tekst: string }[] {
    return (['js', 'python'] as const)
        .filter((s) => b.data.iSprak?.[s])
        .map((s) => ({ fag: fagForKode(s, fag), tekst: b.data.iSprak![s]! }));
}

/** Definisjonen som HTML, med språkdelene merket for fagvelgeren. */
export function definisjonHtml(b: CollectionEntry<'begreper'>, fag: Fag[]): string {
    const tillegg = sprakTillegg(b, fag)
        .map((x) => ` <span class="sprak-tillegg"${x.fag ? ` data-fag="${x.fag}"` : ''}>${escapeHtml(x.tekst)}</span>`)
        .join('');
    return escapeHtml(b.data.definisjon) + tillegg;
}

/** Lenke med riktig base (/fagkroken). */
export function lenke(sti: string): string {
    const base = import.meta.env.BASE_URL.replace(/\/$/, '');
    return `${base}/${sti.replace(/^\//, '')}`;
}

/**
 * Legger usynlige brytepunkter (<wbr>) i kode i tabeller, så lange kodebiter får plass på mobil uten å deles midt i et ord.
 * Kjøres til slutt, fordi ordforklaringene kjenner igjen koden på teksten.
 */
export function medBrytepunkter(html: string): string {
    return html.replace(/<t([dh])([^>]*)>([\s\S]*?)<\/t\1>/g, (_alt, t: string, attr: string, celle: string) => {
        const ny = celle.replace(/<code[^>]*>[\s\S]*?<\/code>/g, (kode) =>
            kode.replace(/>([^<]+)/g, (_b, tekst: string) =>
                '>' + tekst.replace(/(?<=[\w)\]])\.(?=\w)|(?:\((?!\))|=(?!=)|_(?=\w)|:(?=\w))/g, (tegn) => (tegn === '.' ? '<wbr>.' : `${tegn}<wbr>`)),
            ),
        );
        return `<t${t}${attr}>${ny}</t${t}>`;
    });
}

/** Bilder fra public/eksempler/: riktig adresse, og størrelsen fra PNG-filen så siden ikke hopper når bildet lastes. */
export function medBilder(html: string): string {
    return html.replace(/<img src="\/(eksempler\/[\w-]+\.png)"/g, (_alt, sti: string) => {
        const png = readFileSync(join(process.cwd(), 'public', sti));
        return `<img class="eksempelbilde" src="${lenke(sti)}" width="${png.readUInt32BE(16)}" height="${png.readUInt32BE(20)}" loading="lazy"`;
    });
}
