// Tekst i grensesnittet på norsk bokmål (B30). En engelsk fil (en.ts) får de samme nøklene senere.
// Innholdet i emnene ligger ikke her, bare menyer, knapper og faste tekster.

export const nb = {
    sideNavn: 'Fagkroken',
    lagetAv: 'Laget av Stein.',

    meny: {
        knapp: 'Meny',
        hovedmeny: 'Hovedmeny',
        forsiden: 'Forsiden',
        emner: 'Emner',
        innstillinger: 'Innstillinger',
        visFag: 'Vis fag',
        minstEttFag: 'Minst ett fag må være valgt.',
    },

    kodestil: {
        navnIKoden: 'Navn i koden',
        skrivemate: 'Skrivemåte',
        en: 'Engelske navn',
        nb: 'Norske navn',
        camel: 'camelCase',
        snake: 'snake_case',
        endre: 'Endre',
    },

    kopier: {
        knapp: 'Kopier',
        kopiert: 'Kopiert ✓',
        feilet: 'Kunne ikke kopiere',
        statusKopiert: 'Koden er kopiert',
        statusFeilet: 'Kunne ikke kopiere koden',
    },

    forside: {
        underArbeid: 'Siden er under arbeid.',
        seEmnene: 'Se emnene',
    },

    emner: {
        tittel: 'Emner',
        felles: (fag: string) => `Felles for ${fag}`,
        bare: (fag: string) => `Bare ${fag}`,
        fordypningI: (fag: string) => `Fordypning i ${fag}`,
        fag: 'Fag',
        fordypning: 'Fordypning',
        bareMerke: (fag: string) => `(bare ${fag})`,
        kommerSenere: 'kommer senere',
        iLaereboka: 'I læreboka',
        og: 'og',
    },

    kvalitet: {
        ikkeKvalitetssikret: 'Ikke kvalitetssikret:',
        forklaring: 'Denne teksten er laget med KI og er ikke gjennomgått av læreren ennå.',
    },
};

export type Tekster = typeof nb;
