// Henter innholdet og sjekker at samlingene henger sammen.
// Finner sjekken en feil, stopper byggingen med en melding på norsk.
import { getCollection, type CollectionEntry } from 'astro:content';

export type Fag = CollectionEntry<'fag'>;
export type Emne = CollectionEntry<'emner'>;
export type Underemne = Emne['data']['underemner'][number];

let sjekket = false;

export async function hentInnhold() {
    const fag = (await getCollection('fag')).sort((a, b) => a.data.rekkefolge - b.data.rekkefolge);
    const emner = await getCollection('emner');
    const bokkobling = await getCollection('bokkobling');
    const tekster = await getCollection('underemner');

    if (!sjekket) {
        sjekkSammenheng(fag, emner, bokkobling, tekster);
        sjekket = true;
    }

    return { fag, emner, bokkobling, tekster };
}

function sjekkSammenheng(
    fag: Fag[],
    emner: Emne[],
    bokkobling: CollectionEntry<'bokkobling'>[],
    tekster: CollectionEntry<'underemner'>[],
) {
    const feil: string[] = [];
    const fagId = new Set(fag.map((f) => f.id));
    const emneId = new Set(emner.map((e) => e.id));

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
        const [e, u] = tekst.id.split('/');
        const emne = emner.find((x) => x.id === e);
        if (!emne || !emne.data.underemner.some((x) => x.id === u)) {
            feil.push(`Teksten «${tekst.id}.md» hører ikke til noe underemne i src/data/emner.yaml.`);
        }
    }

    if (feil.length > 0) {
        throw new Error(`Innholdet henger ikke sammen:\n- ${feil.join('\n- ')}`);
    }
}

/** Fagene et underemne gjelder: underemnets egne fag, ellers emnets. */
export function fagForUnderemne(emne: Emne, under: Underemne): string[] {
    return under.fag ?? emne.data.fag;
}

/** Lenke med riktig base (/fagkroken). */
export function lenke(sti: string): string {
    const base = import.meta.env.BASE_URL.replace(/\/$/, '');
    return `${base}/${sti.replace(/^\//, '')}`;
}
