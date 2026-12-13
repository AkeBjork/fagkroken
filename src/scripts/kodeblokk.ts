// Verktøylinja over hver kodeblokk: viser valgt kodestil med en «Endre»-knapp, og en kopieringsknapp.
// Kodestilen lagres i nettleseren (B08) og settes som data-kodestil på <html> (se Grunnside.astro).
// Utskrift fra et program (uten linjenummer) får ingen verktøylinje.

const NOKKEL = 'fagkroken-kodestil';
type Sprak = 'en' | 'nb';
type Skrivemate = 'camel' | 'snake';

const sprakNavn: Record<Sprak, string> = { en: 'Engelske navn', nb: 'Norske navn' };
const skrivemateNavn: Record<Skrivemate, string> = { camel: 'camelCase', snake: 'snake_case' };

function hentKodestil(): { sprak: Sprak; skrivemate: Skrivemate } {
    const [sprak, skrivemate] = (document.documentElement.dataset.kodestil ?? 'en-camel').split('-');
    return {
        sprak: sprak === 'nb' ? 'nb' : 'en',
        skrivemate: skrivemate === 'snake' ? 'snake' : 'camel',
    };
}

function settKodestil(sprak: Sprak, skrivemate: Skrivemate) {
    const verdi = `${sprak}-${skrivemate}`;
    document.documentElement.dataset.kodestil = verdi;
    try {
        localStorage.setItem(NOKKEL, verdi);
    } catch {
        // Lagring kan være slått av. Valget gjelder da bare denne siden.
    }
    oppdaterAlleLinjer();
}

function beskrivelse(): string {
    const { sprak, skrivemate } = hentKodestil();
    return `${sprakNavn[sprak]} · ${skrivemateNavn[skrivemate]}`;
}

const stilTekster: HTMLElement[] = [];
const valgPaneler: HTMLElement[] = [];

function oppdaterAlleLinjer() {
    const naa = hentKodestil();
    stilTekster.forEach((t) => (t.textContent = beskrivelse()));
    valgPaneler.forEach((panel) => {
        panel.querySelectorAll<HTMLInputElement>('input').forEach((input) => {
            input.checked = input.value === naa[input.name.split('-')[0] as 'sprak' | 'skrivemate'];
        });
    });
}

/** Koden i blokken slik eleven ser den: uten linjenummer og bare med valgt variant av navnene. */
function hentKode(pre: HTMLPreElement): string {
    const stil = document.documentElement.dataset.kodestil ?? 'en-camel';
    return [...pre.querySelectorAll<HTMLElement>('.line')]
        .map((linje) => {
            const kopi = linje.cloneNode(true) as HTMLElement;
            kopi.querySelector('.linjenummer')?.remove();
            kopi.querySelectorAll('.kodenavn > span').forEach((v) => {
                if (!v.classList.contains(`v-${stil}`)) v.remove();
            });
            return kopi.textContent ?? '';
        })
        .join('\n');
}

let teller = 0;

function lagRadioGruppe<T extends string>(navn: string, overskrift: string, valg: Record<T, string>, onValg: (v: T) => void) {
    const gruppe = document.createElement('fieldset');
    const legend = document.createElement('legend');
    legend.textContent = overskrift;
    gruppe.append(legend);
    for (const [verdi, tekst] of Object.entries(valg) as [T, string][]) {
        const etikett = document.createElement('label');
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = navn;
        input.value = verdi;
        input.addEventListener('change', () => onValg(verdi));
        etikett.append(input, ` ${tekst}`);
        gruppe.append(etikett);
    }
    return gruppe;
}

function lagVerktoylinje(pre: HTMLPreElement) {
    teller += 1;
    const ramme = document.createElement('div');
    ramme.className = 'kodeblokk';
    pre.replaceWith(ramme);

    const linje = document.createElement('div');
    linje.className = 'kodeblokk-verktoy';

    // Kodestil og «Endre»
    const stil = document.createElement('p');
    stil.className = 'kodestil';
    const stilTekst = document.createElement('span');
    stilTekster.push(stilTekst);
    const endre = document.createElement('button');
    endre.type = 'button';
    endre.className = 'kodestil-endre';
    endre.textContent = 'Endre';
    endre.setAttribute('aria-expanded', 'false');
    stil.append(stilTekst, ' ', endre);

    const panel = document.createElement('div');
    panel.className = 'kodestil-valg';
    panel.id = `kodestil-valg-${teller}`;
    panel.hidden = true;
    endre.setAttribute('aria-controls', panel.id);
    valgPaneler.push(panel);
    panel.append(
        lagRadioGruppe<Sprak>(`sprak-${teller}`, 'Navn i koden', sprakNavn, (v) => settKodestil(v, hentKodestil().skrivemate)),
        lagRadioGruppe<Skrivemate>(`skrivemate-${teller}`, 'Skrivemåte', skrivemateNavn, (v) =>
            settKodestil(hentKodestil().sprak, v),
        ),
    );
    endre.addEventListener('click', () => {
        const apen = endre.getAttribute('aria-expanded') === 'true';
        endre.setAttribute('aria-expanded', String(!apen));
        panel.hidden = apen;
    });

    // Kopier
    const knapp = document.createElement('button');
    knapp.type = 'button';
    knapp.className = 'kopier-knapp';
    knapp.textContent = 'Kopier';
    const status = document.createElement('span');
    status.className = 'skjult-for-oyet';
    status.setAttribute('role', 'status');
    let tidtaker: number | undefined;
    knapp.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(hentKode(pre));
            knapp.textContent = 'Kopiert ✓';
            status.textContent = 'Koden er kopiert';
        } catch {
            knapp.textContent = 'Kunne ikke kopiere';
            status.textContent = 'Kunne ikke kopiere koden';
        }
        window.clearTimeout(tidtaker);
        tidtaker = window.setTimeout(() => {
            knapp.textContent = 'Kopier';
            status.textContent = '';
        }, 2000);
    });

    linje.append(stil);
    if (navigator.clipboard) linje.append(knapp, status);
    ramme.append(linje, panel, pre);
}

document.querySelectorAll<HTMLPreElement>('pre.med-linjenummer').forEach(lagVerktoylinje);
oppdaterAlleLinjer();
