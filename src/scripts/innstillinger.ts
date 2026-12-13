// Felles innstillinger: kodestil (B20) og hvilke fag som vises (B23). Lagres i nettleseren (B08).
// Startverdiene settes allerede i <head> (Grunnside.astro), så siden ikke blinker.
// Når noe endres, sendes hendelsen «innstillinger-endret», så meny og kodeblokker holder seg like.

import { t } from '../i18n';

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
    const [sprak, skrivemate] = (document.documentElement.dataset.kodestil ?? 'en-camel').split('-');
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

function fjern(nokkel: string) {
    try {
        localStorage.removeItem(nokkel);
    } catch {
        // Lagring kan være slått av.
    }
}
