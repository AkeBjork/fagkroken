// Retting av svar som eleven skriver selv: «skriv svaret» og «hva skrives ut?» (B86, B89, B92).
// Ren logikk uten nettleser, så den kan testes for seg.

export type Merknad = 'anforselstegn' | 'store-sma' | 'mellomrom';

export interface Resultat {
    riktig: boolean;
    /** Ting som ble godtatt i tilgivende retting, men som er verdt å merke seg. */
    merknader: Merknad[];
    /** Streng retting: svaret hadde vært riktig med tilgivende retting. */
    nesten: boolean;
}

/**
 * Begge skrivemåtene er lov for elevene (B96): `x = x + 1` gjøres om til `x += 1` før svaret sammenlignes.
 * Siden selv bruker alltid den korte formen.
 */
const kortForm = (tekst: string) => tekst.replace(/\b([A-Za-z_]\w*)\s*=\s*\1\s*([-+*/%])\s*/g, '$1 $2= ');

/** Samme linjeskift, ingen mellomrom på slutten av linjene og ingen tomme linjer først og sist. */
function rydd(tekst: string): string {
    return kortForm(tekst)
        .replace(/\r\n?/g, '\n')
        .split('\n')
        .map((linje) => linje.trimEnd())
        .join('\n')
        .replace(/^\n+|\n+$/g, '');
}

/** Ett mellomrom mellom ordene og ingen mellomrom først og sist på linjene. */
const fjernEkstraMellomrom = (tekst: string) =>
    tekst
        .split('\n')
        .map((linje) => linje.trim().replace(/\s+/g, ' '))
        .join('\n');

/** Fjerner anførselstegn rundt hver linje: "Hei", 'Hei', «Hei» eller “Hei”. */
function utenAnforselstegn(tekst: string): string {
    return tekst
        .split('\n')
        .map((linje) => {
            const m = linje.match(/^\s*(["'«“”])(.*)(["'»”“])\s*$/);
            return m ? m[2] : linje;
        })
        .join('\n');
}

function tilgivende(svar: string, fasit: string): Resultat | undefined {
    const merknader: Merknad[] = [];
    let s = fjernEkstraMellomrom(rydd(svar));
    const f = fjernEkstraMellomrom(rydd(fasit));
    if (s !== f && utenAnforselstegn(s) !== s && utenAnforselstegn(f) === f) {
        s = utenAnforselstegn(s);
        merknader.push('anforselstegn');
    }
    if (s.toLowerCase() !== f.toLowerCase()) return undefined;
    if (s !== f) merknader.push('store-sma');
    if (fjernEkstraMellomrom(rydd(svar)) !== rydd(svar) && !merknader.includes('anforselstegn')) merknader.push('mellomrom');
    return { riktig: true, merknader, nesten: false };
}

/**
 * Retter et svar mot en liste med godtatte svar.
 * Nøyaktig: tegn for tegn likt (bare linjeskift og mellomrom på slutten av linjene er likegyldige).
 * Tilgivende: ser bort fra ekstra mellomrom, store og små bokstaver og anførselstegn rundt svaret,
 * men sier fra om det med en merknad (B92).
 */
export function rett(svar: string, fasiter: string[], retting: 'tilgivende' | 'noyaktig'): Resultat {
    if (retting === 'noyaktig') {
        if (fasiter.some((f) => rydd(f) === rydd(svar))) return { riktig: true, merknader: [], nesten: false };
        const nesten = fasiter.some((f) => tilgivende(svar, f));
        return { riktig: false, merknader: [], nesten };
    }
    for (const f of fasiter) {
        const r = tilgivende(svar, f);
        if (r) return r;
    }
    return { riktig: false, merknader: [], nesten: false };
}

export interface UlikLinje {
    /** Den første linjen i svaret som ikke stemmer, regnet fra 1. */
    linje: number;
    antallISvaret: number;
    antallIFasiten: number;
}

/**
 * For svar over flere linjer (F13): den første linjen som ikke stemmer, så eleven vet hvor feilen er.
 * Sammenligner linje for linje med samme regler som rettingen. Bruker fasiten som stemmer lengst.
 * Gir ingenting når svaret eller fasiten bare har én linje.
 */
export function forsteUlikeLinje(svar: string, fasiter: string[], retting: 'tilgivende' | 'noyaktig'): UlikLinje | undefined {
    const linjer = (tekst: string) => {
        const ryddet = retting === 'noyaktig' ? rydd(tekst) : fjernEkstraMellomrom(rydd(tekst)).toLowerCase();
        return ryddet.split('\n').map((l) => (retting === 'noyaktig' ? l : utenAnforselstegn(l)));
    };
    const s = linjer(svar);
    let best: UlikLinje | undefined;
    for (const fasit of fasiter) {
        const f = linjer(fasit);
        if (s.length < 2 && f.length < 2) continue;
        let i = 0;
        while (i < s.length && i < f.length && s[i] === f[i]) i++;
        if (i === s.length && i === f.length) return undefined;
        if (!best || i + 1 > best.linje) best = { linje: i + 1, antallISvaret: s.length, antallIFasiten: f.length };
    }
    return best;
}
