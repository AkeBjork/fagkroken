// Tekst i grensesnittet på norsk bokmål (B30). En engelsk fil (en.ts) får de samme nøklene senere.
// Innholdet i emnene ligger ikke her, bare menyer, knapper og faste tekster.

export const nb = {
    sideNavn: 'Fagkroken',
    lagetAv: 'Laget av en lærer.',

    meny: {
        knapp: 'Meny',
        hovedmeny: 'Hovedmeny',
        forsiden: 'Forsiden',
        emner: 'Emner',
        innstillinger: 'Innstillinger',
        visFag: 'Vis fag',
        minstEttFag: 'Minst ett fag må være valgt.',
        tema: 'Lys eller mørk',
        temaSystem: 'Som på maskinen',
        temaLys: 'Lys',
        temaMork: 'Mørk',
        skrift: 'Skrift',
        skriftLexend: 'Lexend',
        skriftAtkinson: 'Atkinson Hyperlegible',
        kodeskrift: 'Skrift i koden',
        bevegelse: 'Bevegelse og respons',
        bevegelseSystem: 'Som på maskinen',
        bevegelseA: 'Rolig (ingen bevegelse)',
        bevegelseB: 'Middels',
        bevegelseC: 'Livlig',
        bevegelseHjelp: 'Som på maskinen: rolig hvis du har slått på «Reduser bevegelse», ellers middels.',
        lyd: 'Lyd',
        lydPa: 'Lyd ved riktig og feil svar',
        ordforklaring: 'Forklaring av ord',
        ordforklaringForste: 'Første gang',
        ordforklaringAlle: 'Hver gang',
        ordforklaringAv: 'Av',
        ordforklaringHjelp: 'Ord med prikket strek under kan trykkes på og gir en kort forklaring med eksempel.',
    },

    side: {
        hoppTilInnhold: 'Hopp til innholdet',
        brodsmulesti: 'Brødsmulesti',
        underemner: (emne: string) => `Underemner i ${emne}`,
        forrige: 'Forrige',
        neste: 'Neste',
        blaINavigasjon: 'Forrige og neste underemne',
        kommer: 'kommer',
        begreper: 'Begreper',
        alleUnderemner: (emne: string) => `Alle underemner i ${emne}`,
        paSiden: 'På denne siden',
        forklaring: 'Forklaring',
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
        kopiert: 'Kopiert',
        feilet: 'Kunne ikke kopiere',
        statusKopiert: 'Koden er kopiert',
        kodeRuller: 'Kode. Rull sidelengs for å se hele linjene.',
        statusFeilet: 'Kunne ikke kopiere koden',
    },

    forside: {
        underArbeid: 'Siden er under arbeid.',
        ingress: 'Oppsummering og øving i Informasjonsteknologi 1 og 2. Emnene forklares steg for steg, med kode i JavaScript og Python.',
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

    // Øving: quiz og flippkort (brukes på lekeplassen nå, og i komponentene i iterasjon 4).
    ovelse: {
        sjekk: 'Sjekk svaret',
        provIgjen: 'Prøv igjen',
        riktig: 'Riktig!',
        feil: 'Ikke helt.',
        velgEtSvar: 'Velg et svar først.',
        paRad: (antall: number) => `${antall} riktige på rad`,
        snu: 'Snu kortet',
        snuTilbake: 'Vis begrepet igjen',
        kunneDet: 'Kunne det',
        maOve: 'Må øve mer',
        kort: (nr: number, av: number) => `Kort ${nr} av ${av}`,
        ferdig: (kunne: number, av: number) => `Ferdig! Du kunne ${kunne} av ${av}.`,
        startPaNytt: 'Start på nytt',
        snuHjelp: 'Trykk på kortet for å snu det.',
        flippkortTittel: 'Øv på begrepene',
        flippkortIntro: 'Les begrepet, tenk på hva det betyr, og snu kortet.',
        quizTittel: 'Test deg selv',
        quizEmneTittel: 'Test deg selv på hele emnet',
        quizEmneIntro: 'Spørsmålene fra alle underemnene samlet.',
        visSvaret: 'Vis svaret',
        dittSvar: 'Ditt svar',
        skrivEtSvar: 'Skriv et svar først.',
        riktigSvarEr: 'Riktig svar:',
        nesten:
            'Nesten! Med nøyaktig retting må alle tegn være like. Sjekk store og små bokstaver, mellomrom og anførselstegn.',
        merknad: {
            anforselstegn: 'Merk: konsollen og terminalen viser tekst uten anførselstegn.',
            'store-sma': 'Merk: store og små bokstaver teller i kode, og ofte i utskrift.',
            mellomrom: 'Merk: sjekk mellomrommene. I utskrift teller hvert mellomrom.',
        },
        retting: 'Retting av svar du skriver selv',
        rettingTilgivende: 'Tilgivende',
        rettingTilgivendeHjelp: 'ser bort fra ekstra mellomrom, store og små bokstaver og anførselstegn',
        rettingNoyaktig: 'Nøyaktig som datamaskinen',
        rettingNoyaktigHjelp: 'alle tegn må være like, som på en prøve der alle tegn teller',
        resultat: (riktige: number, av: number) => `Du hadde ${riktige} av ${av} riktig på første forsøk.`,
        taQuizenPaNytt: 'Ta quizen på nytt',
    },

    // Øvingsoppgaver (B85, B97-B99).
    oppgaver: {
        tittel: 'Øvingsoppgaver',
        intro: 'Prøv selv i VS Code først. Bruk hintet hvis du står fast, og se på løsningsforslaget etterpå.',
        niva: { grunnleggende: 'Grunnleggende', middels: 'Middels', utfordring: 'Utfordring' } as Record<string, string>,
        nivaLesbar: (niva: string) => `Nivå: ${niva}`,
        visHint: 'Vis hint',
        skjulHint: 'Skjul hint',
        visLosning: 'Vis løsningsforslag',
        skjulLosning: 'Skjul løsningsforslag',
        hint: 'Hint:',
        bareEtForslag: 'Dette er ett forslag. Andre løsninger kan også være riktige.',
        flereForslag: (antall: number) => `Her er ${antall} måter å løse oppgaven på. Andre løsninger kan også være riktige.`,
        losning: (nr: number) => `Løsning ${nr}`,
        iEmnet: 'Øvingsoppgaver i emnet',
    },

    // Ord som kan trykkes på (B101).
    ordforklaring: {
        lukk: 'Lukk',
        utskrift: 'Utskrift:',
        lesMer: 'Les mer om begrepet',
        trykkForForklaring: 'Trykk for å se forklaring og eksempel.',
    },

    kvalitet: {
        ikkeKvalitetssikret: 'Ikke kvalitetssikret.',
        forklaring: 'Denne teksten er laget med KI og er ikke gjennomgått av læreren ennå.',
    },
};

export type Tekster = typeof nb;
