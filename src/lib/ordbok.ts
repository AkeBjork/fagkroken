// Ordboka for kodevelgeren: leser src/data/ordbok.yaml og lager de fire variantene av hvert navn.
// Brukes både av Shiki-tillegget (kodeblokker) og av sidene (navn i teksten).
import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { z } from 'astro/zod';

export const kodestiler = ['en-camel', 'en-snake', 'nb-camel', 'nb-snake'] as const;
export type Kodestil = (typeof kodestiler)[number];

const ord = z.array(z.string().regex(/^[a-z0-9]+$/, 'Bare a–z og 0–9, uten æøå')).min(1);
const skjema = z.array(
    z.object({
        id: z.string().regex(/^[A-Za-z][A-Za-z0-9_]*$/),
        en: ord,
        nb: ord,
    }),
);

type Oppforing = z.infer<typeof skjema>[number];
type Form = 'vanlig' | 'klasse' | 'konstant';

const storForbokstav = (o: string) => o.charAt(0).toUpperCase() + o.slice(1);

function formFor(id: string): Form {
    if (/^[A-Z0-9_]+$/.test(id) && /[A-Z]/.test(id) && id.length > 1) return 'konstant';
    if (/^[A-Z]/.test(id)) return 'klasse';
    return 'vanlig';
}

/** Setter sammen ordene etter skrivemåten. Klasser og konstanter følger ikke valget (B28). */
function settSammen(deler: string[], form: Form, skrivemate: 'camel' | 'snake'): string {
    if (form === 'konstant') return deler.map((d) => d.toUpperCase()).join('_');
    if (form === 'klasse') return deler.map(storForbokstav).join('');
    if (skrivemate === 'snake') return deler.join('_');
    return deler[0] + deler.slice(1).map(storForbokstav).join('');
}

export type Varianter = Record<Kodestil, string>;

function lagVarianter(o: Oppforing): Varianter {
    const form = formFor(o.id);
    return {
        'en-camel': settSammen(o.en, form, 'camel'),
        'en-snake': settSammen(o.en, form, 'snake'),
        'nb-camel': settSammen(o.nb, form, 'camel'),
        'nb-snake': settSammen(o.nb, form, 'snake'),
    };
}

let hurtiglager: { endret: number; kart: Map<string, Varianter> } | undefined;

/** Leser og sjekker ordboka. Stopper byggingen med en norsk melding hvis noe er feil. */
export function lesOrdbok(): Map<string, Varianter> {
    // Fra prosjektmappen: import.meta.url peker et annet sted når sidene bygges.
    const fil = join(process.cwd(), 'src', 'data', 'ordbok.yaml');
    // Leses på nytt når filen er endret, så utviklingsserveren alltid bruker siste versjon.
    const endret = statSync(fil).mtimeMs;
    if (hurtiglager && hurtiglager.endret === endret) return hurtiglager.kart;
    const resultat = skjema.safeParse(parse(readFileSync(fil, 'utf-8')));
    if (!resultat.success) {
        throw new Error(`Ordboka (src/data/ordbok.yaml) har feil:\n${resultat.error.message}`);
    }
    const kart = new Map<string, Varianter>();
    const feil: string[] = [];
    for (const o of resultat.data) {
        if (kart.has(o.id)) feil.push(`«${o.id}» står to ganger.`);
        const v = lagVarianter(o);
        if (v['en-camel'] !== o.id) feil.push(`«${o.id}» stemmer ikke med de engelske ordene (blir «${v['en-camel']}»).`);
        kart.set(o.id, v);
    }
    if (feil.length > 0) throw new Error(`Ordboka (src/data/ordbok.yaml) har feil:\n- ${feil.join('\n- ')}`);
    hurtiglager = { endret, kart };
    return kart;
}

const escape = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Regulært uttrykk som finner alle navn fra ordboka som hele ord. */
export function navnemonster(ordbok: Map<string, Varianter>): RegExp | undefined {
    if (ordbok.size === 0) return undefined;
    const navn = [...ordbok.keys()].sort((a, b) => b.length - a.length).map(escape);
    // _navn og __navn (private variabler i Python) følger også ordboka, men ikke siste del av «user_name».
    return new RegExp(`(?<![A-Za-z0-9]|[A-Za-z0-9]_)(${navn.join('|')})(?![A-Za-z0-9_])`, 'g');
}

/** HTML for ett navn: alle fire variantene, der CSS viser den som er valgt. */
export function navnHtml(v: Varianter): string {
    return `<span class="kodenavn">${kodestiler.map((s) => `<span class="v-${s}">${v[s]}</span>`).join('')}</span>`;
}

// Navn som hører til språket eller et bibliotek, og som aldri skal oversettes selv om ordet står i ordboka:
// pg.event, plt.title, stock.items(), event.target, style.left, rect.width, next(leser) …
const fasteEiere = /(?:^|[^\w])(?:pg(?:\.\w+)?|pygame|plt|rd|random|m|math|csv|document|window|localStorage|classList|style|rect|Math|Date|console|db)\.$/;
// Path-objekter har egne attributter, som FILE.name og path.suffix.
const stiEiere = /(?:\b(?:\w*FILE|FOLDER|SRC|path|\w*Path|parent)|"\))\.$/;
const stiMedlemmer = new Set(['name', 'suffix']);
const fasteMedlemmer = new Set(['target', 'length', 'value', 'checked']);
const fasteMetoder = new Set(['items', 'values', 'index', 'count', 'title', 'format', 'insert', 'remove', 'reverse', 'copy', 'replace', 'find', 'search', 'add']);
const fasteFunksjoner = new Set(['next', 'hex', 'bin', 'sum', 'round', 'map', 'range', 'input', 'print', 'type', 'format', 'filter']);

/** Er navnet en del av språket eller et bibliotek her? Avhenger av det som står rett før og rett etter. */
function erFast(for_: string, navn: string, etter: string): boolean {
    if (fasteEiere.test(for_)) return true;
    if (stiEiere.test(for_) && stiMedlemmer.has(navn)) return true;
    const kalles = /^\s*\(/.test(etter);
    if (/\.$/.test(for_)) return fasteMedlemmer.has(navn) || (kalles && fasteMetoder.has(navn));
    return kalles && fasteFunksjoner.has(navn) && !/(?:def|function)\s+$/.test(for_);
}

/** Bytter navn i ren tekst. `foran` og `bak` er teksten på hver side når den er delt av HTML-tagger. */
function byttITekst(tekst: string, monster: RegExp, bytt: (navn: string) => string, foran = '', bak = ''): string {
    return tekst.replace(monster, (navn, ...resten) => {
        const plass = resten.find((r) => typeof r === 'number') as number;
        return erFast((foran + tekst.slice(0, plass)).slice(-40), navn, (tekst.slice(plass + navn.length) + bak).slice(0, 10)) ? navn : bytt(navn);
    });
}

/** Bytter navn i tekst mellom HTML-tagger, aldri inni selve taggene. */
function byttITekstbiter(html: string, ordbok: Map<string, Varianter>, monster: RegExp): string {
    const biter = html.split(/(<[^>]+>)/);
    let foran = '';
    return biter
        .map((bit, i) => {
            if (bit.startsWith('<')) return bit;
            const bak = biter.slice(i + 1, i + 8).filter((b) => !b.startsWith('<')).join('');
            const ny = byttITekst(bit, monster, (navn) => navnHtml(ordbok.get(navn)!), foran, bak);
            foran = (foran + bit).slice(-40);
            return ny;
        })
        .join('');
}

const dekodet = (t: string) =>
    t.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');

// HTML og CSS har faste ord som «width» og «position», som også er variabelnavn i JavaScript og Python.
// De skal aldri oversettes i slike kodeblokker, i tagger og regler i teksten, eller på sidene som handler om HTML og CSS.
const fasteOrd = new Set(['html', 'css']);
const omHtmlOgCss = /(^|\/)(html|css|universell-utforming)\/|representasjon\/bilder/;
const erHtmlEllerCss = (kode: string) => /&lt;\/?[a-z]|&#x3C;\/?[a-z]|^[a-z-]+: /.test(kode);

/**
 * Gjør navnene i en ferdig side klare for kodevelgeren (B20, B24, B27):
 * både i kodeblokkene og i `kode` i teksten. Skjer hver gang siden bygges,
 * så endringer i ordboka alltid kommer med.
 * Varsler om navn som lages i koden, men mangler i ordboka.
 */
export function byttNavnIHtml(html: string, kilde: string): string {
    const ordbok = lesOrdbok();
    const monster = navnemonster(ordbok);

    // Kodeblokker med linjenummer (utskrift fra programmet har ingen navn å bytte).
    html = html.replace(
        /(<pre[^>]*class="[^"]*med-linjenummer[^"]*"[^>]*data-language="([^"]*)"[^>]*>)([\s\S]*?)(<\/pre>)/g,
        (_alt, start: string, sprak: string, innhold: string, slutt: string) => {
            const kode = dekodet(
                innhold.replace(/<span class="linjenummer"[^>]*>\d+<\/span>/g, '').replace(/<[^>]+>/g, ''),
            );
            // Klasseregel (B96): `x += 1`, ikke `x = x + 1`.
            const gjentatt = kode.match(/\b([A-Za-z_]\w*)\s*=\s*\1\s*[-+*/%]\s*/g);
            if (gjentatt) {
                console.warn(`[kodestil] ${kilde}: skriv ${gjentatt.map((g) => `«${g.trim()}»`).join(', ')} med +=, -=, *= eller /=.`);
            }
            const mangler = manglendeNavn(kode, sprak, ordbok);
            if (mangler.length > 0) {
                console.warn(`[kodevelger] ${kilde}: navn som mangler i src/data/ordbok.yaml: ${mangler.join(', ')}`);
            }
            return start + (monster && !fasteOrd.has(sprak) ? byttITekstbiter(innhold, ordbok, monster) : innhold) + slutt;
        },
    );

    // Navn i klassediagrammer: <text class="kode"> i en SVG-tegning.
    if (monster) {
        html = html.replace(/(<text class="kode"[^>]*>)([^<]*)(<\/text>)/g, (_alt, start: string, innhold: string, slutt: string) =>
            start + innhold.replace(monster, (navn) => navnHtml(ordbok.get(navn)!).replace(/span/g, 'tspan')) + slutt,
        );
    }

    // `kode` i teksten
    if (monster && !omHtmlOgCss.test(kilde)) {
        html = html.replace(/<code>([^<]*)<\/code>/g, (alt, innhold: string) =>
            erHtmlEllerCss(innhold) ? alt : `<code>${byttITekst(innhold, monster, (navn) => navnHtml(ordbok.get(navn)!))}</code>`,
        );
    }
    return html;
}

// Enkel sjekk av navn som lages i koden, men mangler i ordboka (B27).
const deklarasjoner: Record<string, RegExp[]> = {
    // (?<![\p{L}\w$]) i stedet for \b, så slutten av et norsk ord som «målet» ikke leses som «let».
    js: [/(?<![\p{L}\w$])(?:let|const|var|function|class)\s+([A-Za-z_$][\w$]*)/gu, /\bfunction\s*[\w$]*\s*\(([^)]*)\)/g],
    python: [
        /^\s*([A-Za-z_]\w*)\s*=(?!=)/gm,
        /(?<![\p{L}\w])(?:def|class)\s+([A-Za-z_]\w*)/gu,
        /\bfor\s+([A-Za-z_]\w*)\s+in\b/g,
        /\bdef\s+\w+\s*\(([^)]*)\)/g,
    ],
};
deklarasjoner.javascript = deklarasjoner.js;
deklarasjoner.py = deklarasjoner.python;

// i, j og k er vanlige navn på tellere i løkker og er like på norsk og engelsk.
const ignorer = new Set(['self', 'cls', '_', 'i', 'j', 'k']);

export function manglendeNavn(kode: string, sprak: string, ordbok: Map<string, Varianter>): string[] {
    const monstre = deklarasjoner[sprak];
    if (!monstre) return [];
    const funnet = new Set<string>();
    for (const m of monstre) {
        for (const treff of kode.matchAll(m)) {
            for (const del of treff[1].split(',')) {
                const navn = del.split(/[=:]/)[0].trim();
                if (navn && /^[A-Za-z_$][\w$]*$/.test(navn) && !ignorer.has(navn) && !navn.startsWith('__') && !ordbok.has(navn)) funnet.add(navn);
            }
        }
    }
    return [...funnet];
}

/** Ren tekst i alle fire kodestilene, for eksempel et svar i quizen der et navn fra ordboka inngår. */
export function tekstVarianter(tekst: string): Varianter {
    const ordbok = lesOrdbok();
    const monster = navnemonster(ordbok);
    const ut = {} as Varianter;
    for (const stil of kodestiler) {
        ut[stil] = monster ? byttITekst(tekst, monster, (navn) => ordbok.get(navn)![stil]) : tekst;
    }
    return ut;
}

/** Bytter navn i kode som ikke har linjenummer (for eksempel eksemplene i ordforklaringene). */
export function byttNavnIKode(html: string): string {
    const ordbok = lesOrdbok();
    const monster = navnemonster(ordbok);
    return monster ? byttITekstbiter(html, ordbok, monster) : html;
}
