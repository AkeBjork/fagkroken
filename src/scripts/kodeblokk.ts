// Verktøylinja over hver kodeblokk: viser valgt kodestil med en «Endre»-knapp, og en kopieringsknapp.
// Utskrift fra et program (uten linjenummer) får ingen verktøylinje.
import {
    HENDELSE,
    hentKodestil,
    kodestilTekst,
    settKodestil,
    skrivemateNavn,
    sprakNavn,
    type Skrivemate,
    type Sprak,
} from './innstillinger';
import { t } from '../i18n';

const stilTekster: HTMLElement[] = [];
const valgPaneler: HTMLElement[] = [];

function oppdaterAlle() {
    const naa = hentKodestil();
    stilTekster.forEach((t) => (t.textContent = kodestilTekst()));
    valgPaneler.forEach((panel) => {
        panel.querySelectorAll<HTMLInputElement>('input').forEach((input) => {
            input.checked = input.value === naa[input.dataset.gruppe as 'sprak' | 'skrivemate'];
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

function lagRadioGruppe<T extends string>(
    gruppe: 'sprak' | 'skrivemate',
    overskrift: string,
    valg: Record<T, string>,
    onValg: (v: T) => void,
) {
    const fieldset = document.createElement('fieldset');
    const legend = document.createElement('legend');
    legend.textContent = overskrift;
    fieldset.append(legend);
    for (const [verdi, tekst] of Object.entries(valg) as [T, string][]) {
        const etikett = document.createElement('label');
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = `${gruppe}-${teller}`;
        input.value = verdi;
        input.dataset.gruppe = gruppe;
        input.addEventListener('change', () => onValg(verdi));
        etikett.append(input, ` ${tekst}`);
        fieldset.append(etikett);
    }
    return fieldset;
}

function lagVerktoylinje(pre: HTMLPreElement) {
    teller += 1;
    const ramme = document.createElement('div');
    ramme.className = 'kodeblokk';
    // Fagvelgeren skjuler hele blokken, også verktøylinja.
    if (pre.dataset.fag) ramme.dataset.fag = pre.dataset.fag;
    pre.replaceWith(ramme);

    const linje = document.createElement('div');
    linje.className = 'kodeblokk-verktoy';

    const stil = document.createElement('p');
    stil.className = 'kodestil';
    const stilTekst = document.createElement('span');
    stilTekster.push(stilTekst);
    const endre = document.createElement('button');
    endre.type = 'button';
    endre.className = 'kodestil-endre';
    endre.textContent = t.kodestil.endre;
    endre.setAttribute('aria-expanded', 'false');
    stil.append(stilTekst, ' ', endre);

    const panel = document.createElement('div');
    panel.className = 'kodestil-valg';
    panel.id = `kodestil-valg-${teller}`;
    panel.hidden = true;
    endre.setAttribute('aria-controls', panel.id);
    valgPaneler.push(panel);
    panel.append(
        lagRadioGruppe<Sprak>('sprak', t.kodestil.navnIKoden, sprakNavn, (v) => settKodestil(v, hentKodestil().skrivemate)),
        lagRadioGruppe<Skrivemate>('skrivemate', t.kodestil.skrivemate, skrivemateNavn, (v) =>
            settKodestil(hentKodestil().sprak, v),
        ),
    );
    endre.addEventListener('click', () => {
        const apen = endre.getAttribute('aria-expanded') === 'true';
        endre.setAttribute('aria-expanded', String(!apen));
        panel.hidden = apen;
    });

    const knapp = document.createElement('button');
    knapp.type = 'button';
    knapp.className = 'kopier-knapp';
    knapp.textContent = t.kopier.knapp;
    const status = document.createElement('span');
    status.className = 'skjult-for-oyet';
    status.setAttribute('role', 'status');
    let tidtaker: number | undefined;
    knapp.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(hentKode(pre));
            knapp.textContent = t.kopier.kopiert;
            knapp.classList.add('kopiert');
            status.textContent = t.kopier.statusKopiert;
        } catch {
            knapp.textContent = t.kopier.feilet;
            status.textContent = t.kopier.statusFeilet;
        }
        window.clearTimeout(tidtaker);
        tidtaker = window.setTimeout(() => {
            knapp.textContent = t.kopier.knapp;
            knapp.classList.remove('kopiert');
            status.textContent = '';
        }, 2000);
    });

    linje.append(stil);
    if (navigator.clipboard) linje.append(knapp, status);
    ramme.append(linje, panel, pre);
}

document.querySelectorAll<HTMLPreElement>('pre.med-linjenummer').forEach(lagVerktoylinje);
oppdaterAlle();
document.addEventListener(HENDELSE, oppdaterAlle);
