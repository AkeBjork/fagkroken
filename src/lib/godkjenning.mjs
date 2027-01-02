// Godkjenning av innhold (B14d, B103, B105). Brukes både når siden bygges og av verktøyet (npm run godkjenn).
//
// Alle godkjenninger ligger i src/data/godkjenninger.json. For hver ting lagres innholdet slik det så ut
// da læreren godkjente det. Noe er godkjent bare så lenge innholdet er det samme. Endres det senere,
// faller godkjenningen bort av seg selv, og verktøyet viser hva som er endret.
//
// Vanlig JavaScript (ikke TypeScript), så verktøyet kan kjøre filen direkte med Node.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { parse, stringify } from 'yaml';

export const GODKJENNINGSFIL = join('src', 'data', 'godkjenninger.json');

/** @typedef {'tekst' | 'quiz' | 'oppgave' | 'begrep' | 'begrep-eksempel' | 'kodeord' | 'prompt' | 'installering' | 'ordbok'} Type */
/**
 * @typedef {object} Ting
 * @property {string} nokkel  For eksempel «tekst/lokker/for-lokker».
 * @property {Type} type
 * @property {string} tittel
 * @property {string} innhold  Teksten som godkjennes og sammenlignes.
 * @property {string} [sti]   Adressen på siden, for eksempel «emner/lokker/for-lokker/».
 */

const rydd = (tekst) => tekst.replace(/\r\n?/g, '\n').trim();
const somYaml = (verdi) => rydd(stringify(verdi, { lineWidth: 0 }));

function alleMd(mappe) {
    if (!existsSync(mappe)) return [];
    return readdirSync(mappe).flatMap((navn) => {
        const sti = join(mappe, navn);
        return statSync(sti).isDirectory() ? alleMd(sti) : sti.endsWith('.md') ? [sti] : [];
    });
}

/** Deler en Markdown-fil i toppen (frontmatter) og teksten. */
function delMd(innhold) {
    const m = rydd(innhold).match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
    return m ? { topp: parse(m[1]) ?? {}, tekst: rydd(m[2]) } : { topp: {}, tekst: rydd(innhold) };
}

const lesYaml = (rot, fil) => parse(readFileSync(join(rot, 'src', 'data', fil), 'utf-8')) ?? [];

/** Alt som kan godkjennes, i den rekkefølgen verktøyet viser det. */
export function alleTing(rot = process.cwd()) {
    /** @type {Ting[]} */
    const ting = [];
    const emner = lesYaml(rot, 'emner.yaml');
    const tittelFor = (emneId, underId) => {
        const emne = emner.find((e) => e.id === emneId);
        const under = emne?.underemner?.find((u) => u.id === underId);
        return `${emne?.tittel ?? emneId} › ${under?.tittel ?? underId}`;
    };

    const tekstMappe = join(rot, 'src', 'content', 'underemner');
    for (const fil of alleMd(tekstMappe)) {
        const id = relative(tekstMappe, fil).replace(/\\/g, '/').replace(/\.md$/, '');
        const [emne, under] = id.split('/');
        const { topp, tekst } = delMd(readFileSync(fil, 'utf-8'));
        const sti = `emner/${id}/`;
        ting.push({ nokkel: `tekst/${id}`, type: 'tekst', tittel: tittelFor(emne, under), innhold: tekst, sti });
        if (Array.isArray(topp.quiz) && topp.quiz.length > 0) {
            ting.push({ nokkel: `quiz/${id}`, type: 'quiz', tittel: tittelFor(emne, under), innhold: somYaml(topp.quiz), sti: `${sti}test/` });
        }
    }

    const oppgaveMappe = join(rot, 'src', 'content', 'oppgaver');
    for (const fil of alleMd(oppgaveMappe)) {
        const id = relative(oppgaveMappe, fil).replace(/\\/g, '/').replace(/\.md$/, '');
        const [emne, under, slug] = id.split('/');
        const { topp, tekst } = delMd(readFileSync(fil, 'utf-8'));
        const hode = somYaml({ tittel: topp.tittel, niva: topp.niva, ...(topp.fag ? { fag: topp.fag } : {}) });
        ting.push({
            nokkel: `oppgave/${id}`,
            type: 'oppgave',
            tittel: `${tittelFor(emne, under)} › ${topp.tittel ?? slug}`,
            innhold: `${hode}\n\n${tekst}`,
            sti: `emner/${emne}/${under}/oppgaver/#oppgave-${slug}`,
        });
    }

    for (const b of lesYaml(rot, 'begreper.yaml')) {
        ting.push({
            nokkel: `begrep/${b.id}`,
            type: 'begrep',
            tittel: b.begrep,
            innhold: somYaml({
                begrep: b.begrep,
                ...(b.engelsk ? { engelsk: b.engelsk } : {}),
                definisjon: b.definisjon,
                ...(b.iSprak ? { iSprak: b.iSprak } : {}),
                kilde: b.kilde,
                ...(b.niva ? { niva: b.niva } : {}),
            }),
        });
        if (b.eksempel) {
            ting.push({
                nokkel: `begrep-eksempel/${b.id}`,
                type: 'begrep-eksempel',
                tittel: `Eksempel: ${b.begrep}`,
                innhold: somYaml({ eksempel: b.eksempel, utskrift: b.utskrift }),
            });
        }
    }

    for (const k of lesYaml(rot, 'kodeord.yaml')) {
        ting.push({
            nokkel: `kodeord/${k.id}`,
            type: 'kodeord',
            tittel: k.ord,
            innhold: somYaml({ ord: k.ord, forklaring: k.forklaring, sprak: k.sprak, sok: k.sok, eksempel: k.eksempel, utskrift: k.utskrift }),
        });
    }

    // Promptbyggeren (B116): felles tekst, nivåene, hver type hjelp og klassereglene for hvert fag godkjennes hver for seg.
    const promptFil = join(rot, 'src', 'data', 'promptbygger.yaml');
    if (existsSync(promptFil)) {
        const p = parse(readFileSync(promptFil, 'utf-8')) ?? {};
        ting.push({ nokkel: 'prompt/felles', type: 'prompt', tittel: 'Felles tekst og tekst på siden', innhold: somYaml({ felles: p.felles, side: p.side }), sti: 'ki-hjelp/' });
        ting.push({ nokkel: 'prompt/nivaer', type: 'prompt', tittel: 'Nivåene', innhold: somYaml(p.nivaer), sti: 'ki-hjelp/' });
        for (const h of p.hjelpetyper ?? []) {
            ting.push({ nokkel: `prompt/hjelpetype/${h.id}`, type: 'prompt', tittel: `Type hjelp: ${h.navn}`, innhold: somYaml(h), sti: 'ki-hjelp/' });
        }
        for (const [fag, regler] of Object.entries(p.klasseregler ?? {})) {
            ting.push({ nokkel: `prompt/klasseregler/${fag}`, type: 'prompt', tittel: `Klasseregler i prompten: ${fag.toUpperCase()}`, innhold: somYaml(regler), sti: 'ki-hjelp/' });
        }
    }

    for (const v of lesYaml(rot, 'installering.yaml').verktoy ?? []) {
        ting.push({ nokkel: `installering/${v.id}`, type: 'installering', tittel: v.navn, innhold: somYaml(v), sti: `installering/#${v.id}` });
    }

    for (const o of lesYaml(rot, 'ordbok.yaml')) {
        ting.push({ nokkel: `ordbok/${o.id}`, type: 'ordbok', tittel: o.id, innhold: `en: ${o.en.join(' ')}\nnb: ${o.nb.join(' ')}` });
    }
    return ting;
}

/** @returns {Record<string, { innhold: string, dato: string }>} */
export function lesGodkjenninger(rot = process.cwd()) {
    const fil = join(rot, GODKJENNINGSFIL);
    return existsSync(fil) ? JSON.parse(readFileSync(fil, 'utf-8')) : {};
}

/**
 * Status for én ting: «godkjent», «endret» (godkjent før, men innholdet er endret siden) eller «ny».
 * @param {Ting} ting
 * @param {Record<string, { innhold: string }>} godkjenninger
 */
export function status(ting, godkjenninger) {
    const g = godkjenninger[ting.nokkel];
    if (!g) return 'ny';
    return rydd(g.innhold) === rydd(ting.innhold) ? 'godkjent' : 'endret';
}

/** Nøklene til alt som er godkjent nå. Brukes når siden bygges. */
export function godkjenteNokler(rot = process.cwd()) {
    const godkjenninger = lesGodkjenninger(rot);
    return new Set(
        alleTing(rot)
            .filter((t) => status(t, godkjenninger) === 'godkjent')
            .map((t) => t.nokkel),
    );
}

/**
 * Enkel linje-for-linje sammenligning (lengste felles delfølge), til visningen av hva som er endret.
 * @returns {{ type: 'lik' | 'ny' | 'borte', linje: string }[]}
 */
export function forskjell(gammel, ny) {
    const a = rydd(gammel).split('\n');
    const b = rydd(ny).split('\n');
    const lengde = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
    for (let i = a.length - 1; i >= 0; i--) {
        for (let j = b.length - 1; j >= 0; j--) {
            lengde[i][j] = a[i] === b[j] ? lengde[i + 1][j + 1] + 1 : Math.max(lengde[i + 1][j], lengde[i][j + 1]);
        }
    }
    const ut = [];
    let i = 0;
    let j = 0;
    while (i < a.length && j < b.length) {
        if (a[i] === b[j]) {
            ut.push({ type: 'lik', linje: a[i] });
            i++;
            j++;
        } else if (lengde[i + 1][j] >= lengde[i][j + 1]) {
            ut.push({ type: 'borte', linje: a[i++] });
        } else {
            ut.push({ type: 'ny', linje: b[j++] });
        }
    }
    while (i < a.length) ut.push({ type: 'borte', linje: a[i++] });
    while (j < b.length) ut.push({ type: 'ny', linje: b[j++] });
    return ut;
}
