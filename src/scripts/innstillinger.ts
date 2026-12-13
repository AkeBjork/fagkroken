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
