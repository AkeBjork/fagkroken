// Felles innstillinger: kodestil (B20) og hvilke fag som vises (B23). Lagres i nettleseren (B08).
// Startverdiene settes allerede i <head> (Grunnside.astro), så siden ikke blinker.
// Når noe endres, sendes hendelsen «innstillinger-endret», så meny og kodeblokker holder seg like.

import { t } from '../i18n';
import { standardBevegelse, standardKodestil } from '../lib/standardvalg';

export type Sprak = 'en' | 'nb';
export type Skrivemate = 'camel' | 'snake';

export const NOKKEL_KODESTIL = 'fagkroken-kodestil';
export const NOKKEL_SKJULTE_FAG = 'fagkroken-skjulte-fag';
export const HENDELSE = 'innstillinger-endret';

export const sprakNavn: Record<Sprak, string> = { en: t.kodestil.en, nb: t.kodestil.nb };
export const skrivemateNavn: Record<Skrivemate, string> = { camel: t.kodestil.camel, snake: t.kodestil.snake };

function lagre(nokkel: string, verdi: string) {
    try {
        localStorage.setItem(nokkel, verdi);
    } catch {
        // Lagring kan være slått av. Valget gjelder da bare denne siden.
    }
}

function varsle() {
    document.dispatchEvent(new CustomEvent(HENDELSE));
}

export function hentKodestil(): { sprak: Sprak; skrivemate: Skrivemate } {
    const [sprak, skrivemate] = (document.documentElement.dataset.kodestil ?? standardKodestil).split('-');
    return { sprak: sprak === 'nb' ? 'nb' : 'en', skrivemate: skrivemate === 'snake' ? 'snake' : 'camel' };
}

export function settKodestil(sprak: Sprak, skrivemate: Skrivemate) {
    const verdi = `${sprak}-${skrivemate}`;
    document.documentElement.dataset.kodestil = verdi;
    lagre(NOKKEL_KODESTIL, verdi);
    varsle();
}

export function kodestilTekst(): string {
    const { sprak, skrivemate } = hentKodestil();
    return `${sprakNavn[sprak]} · ${skrivemateNavn[skrivemate]}`;
}

/** Fag som er skjult, lest fra data-skjul-<fag> på <html>. */
export function hentSkjulteFag(alleFag: string[]): string[] {
    return alleFag.filter((f) => document.documentElement.hasAttribute(`data-skjul-${f}`));
}

export function settSkjulteFag(alleFag: string[], skjulte: string[]) {
    for (const f of alleFag) {
        document.documentElement.toggleAttribute(`data-skjul-${f}`, skjulte.includes(f));
    }
    lagre(NOKKEL_SKJULTE_FAG, JSON.stringify(skjulte));
    varsle();
}

// Lys eller mørk modus (B69). «system» følger maskinen og lagres som ingen verdi.
export type Tema = 'system' | 'lys' | 'mork';
export const NOKKEL_TEMA = 'fagkroken-tema';

export function hentTema(): Tema {
    const tema = document.documentElement.dataset.tema;
    return tema === 'lys' || tema === 'mork' ? tema : 'system';
}

export function settTema(tema: Tema) {
    if (tema === 'system') {
        delete document.documentElement.dataset.tema;
        fjern(NOKKEL_TEMA);
    } else {
        document.documentElement.dataset.tema = tema;
        lagre(NOKKEL_TEMA, tema);
    }
    varsle();
}

// Skrift (B73). Atkinson Hyperlegible er standard. Lexend kan velges i menyen.
export type Skrift = 'lexend' | 'atkinson';
export const NOKKEL_SKRIFT = 'fagkroken-skrift';

export function hentSkrift(): Skrift {
    return document.documentElement.dataset.skrift === 'lexend' ? 'lexend' : 'atkinson';
}

export function settSkrift(skrift: Skrift) {
    if (skrift === 'lexend') {
        document.documentElement.dataset.skrift = 'lexend';
        lagre(NOKKEL_SKRIFT, skrift);
    } else {
        delete document.documentElement.dataset.skrift;
        fjern(NOKKEL_SKRIFT);
    }
    varsle();
}

// Skrift i koden (B79). JetBrains Mono er standard. Cascadia Mono og Source Code Pro kan velges.
export type Kodeskrift = 'cascadia' | 'jetbrains' | 'source';
export const NOKKEL_KODESKRIFT = 'fagkroken-kodeskrift';

export function hentKodeskrift(): Kodeskrift {
    const k = document.documentElement.dataset.kodeskrift;
    return k === 'cascadia' || k === 'source' ? k : 'jetbrains';
}

export function settKodeskrift(skrift: Kodeskrift) {
    if (skrift === 'jetbrains') {
        delete document.documentElement.dataset.kodeskrift;
        fjern(NOKKEL_KODESKRIFT);
    } else {
        document.documentElement.dataset.kodeskrift = skrift;
        lagre(NOKKEL_KODESKRIFT, skrift);
    }
    varsle();
}

// Bevegelse og respons (B82). «system» betyr at eleven ikke har valgt selv:
// da gjelder rolig (a) hvis maskinen ber om mindre bevegelse, ellers standardnivået.
export type Bevegelse = 'a' | 'b' | 'c';
export type BevegelseValg = 'system' | Bevegelse;
export const NOKKEL_BEVEGELSE = 'fagkroken-bevegelse';
const mindreBevegelse = window.matchMedia('(prefers-reduced-motion: reduce)');

function les(nokkel: string): string | null {
    try {
        return localStorage.getItem(nokkel);
    } catch {
        return null;
    }
}

export function hentBevegelseValg(): BevegelseValg {
    const v = les(NOKKEL_BEVEGELSE);
    return v === 'a' || v === 'b' || v === 'c' ? v : 'system';
}

/** Nivået som gjelder nå. */
export function hentBevegelse(): Bevegelse {
    const v = document.documentElement.dataset.bevegelse;
    return v === 'b' || v === 'c' ? v : 'a';
}

function brukBevegelse(valg: BevegelseValg) {
    document.documentElement.dataset.bevegelse =
        valg === 'system' ? (mindreBevegelse.matches ? 'a' : standardBevegelse) : valg;
}

export function settBevegelse(valg: BevegelseValg) {
    if (valg === 'system') fjern(NOKKEL_BEVEGELSE);
    else lagre(NOKKEL_BEVEGELSE, valg);
    brukBevegelse(valg);
    varsle();
}

// Endrer eleven innstillingen på maskinen mens siden er åpen, følger siden etter.
mindreBevegelse.addEventListener('change', () => {
    if (hentBevegelseValg() === 'system') {
        brukBevegelse('system');
        varsle();
    }
});

// Lyd ved riktig og feil svar. Av til eleven slår den på.
export const NOKKEL_LYD = 'fagkroken-lyd';

export function hentLyd(): boolean {
    return les(NOKKEL_LYD) === 'pa';
}

export function settLyd(pa: boolean) {
    if (pa) lagre(NOKKEL_LYD, 'pa');
    else fjern(NOKKEL_LYD);
    varsle();
}

function fjern(nokkel: string) {
    try {
        localStorage.removeItem(nokkel);
    } catch {
        // Lagring kan være slått av.
    }
}

// Hvor strengt quizen retter svar som eleven skriver (B89). Tilgivende er standard og lagres som ingen verdi.
export type Retting = 'tilgivende' | 'noyaktig';
export const NOKKEL_RETTING = 'fagkroken-retting';

export function hentRetting(): Retting {
    return les(NOKKEL_RETTING) === 'noyaktig' ? 'noyaktig' : 'tilgivende';
}

export function settRetting(retting: Retting) {
    if (retting === 'noyaktig') lagre(NOKKEL_RETTING, retting);
    else fjern(NOKKEL_RETTING);
    varsle();
}

// Forklaring av ord (B104): første gang (standard), hver gang eller av. Standard lagres som ingen verdi.
export type OrdforklaringValg = 'forste' | 'alle' | 'av';
export const NOKKEL_ORDFORKLARING = 'fagkroken-ordforklaring';

export function hentOrdforklaring(): OrdforklaringValg {
    const v = document.documentElement.dataset.ordforklaring;
    return v === 'alle' || v === 'av' ? v : 'forste';
}

export function settOrdforklaring(valg: OrdforklaringValg) {
    if (valg === 'forste') {
        delete document.documentElement.dataset.ordforklaring;
        fjern(NOKKEL_ORDFORKLARING);
    } else {
        document.documentElement.dataset.ordforklaring = valg;
        lagre(NOKKEL_ORDFORKLARING, valg);
    }
    varsle();
}
