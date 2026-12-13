// Menyen øverst: åpne og lukke, og innstillingene for fag og kodestil.
import {
    HENDELSE,
    hentKodestil,
    hentSkjulteFag,
    settKodestil,
    settSkjulteFag,
    type Skrivemate,
    type Sprak,
} from './innstillinger';

const knapp = document.querySelector<HTMLButtonElement>('.meny-knapp');
const meny = document.querySelector<HTMLElement>('#meny');

function settApen(apen: boolean) {
    if (!knapp || !meny) return;
    knapp.setAttribute('aria-expanded', String(apen));
    meny.classList.toggle('apen', apen);
}

knapp?.addEventListener('click', () => settApen(knapp.getAttribute('aria-expanded') !== 'true'));

// Escape lukker menyen og setter fokus tilbake på knappen.
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && knapp?.getAttribute('aria-expanded') === 'true') {
        settApen(false);
        knapp.focus();
    }
});

// Fag
const fagBokser = [...document.querySelectorAll<HTMLInputElement>('input[name="vis-fag"]')];
const alleFag = fagBokser.map((b) => b.value);

function oppdaterFag() {
    const skjulte = hentSkjulteFag(alleFag);
    const synlige = alleFag.filter((f) => !skjulte.includes(f));
    for (const boks of fagBokser) {
        boks.checked = !skjulte.includes(boks.value);
        // Minst ett fag må være valgt, ellers blir siden tom.
        boks.disabled = synlige.length === 1 && boks.checked;
    }
}

for (const boks of fagBokser) {
    boks.addEventListener('change', () => {
        const skjulte = fagBokser.filter((b) => !b.checked).map((b) => b.value);
        if (skjulte.length === alleFag.length) return;
        settSkjulteFag(alleFag, skjulte);
    });
}

// Kodestil
const sprakValg = [...document.querySelectorAll<HTMLInputElement>('input[name="meny-sprak"]')];
const skrivemateValg = [...document.querySelectorAll<HTMLInputElement>('input[name="meny-skrivemate"]')];

function oppdaterKodestil() {
    const { sprak, skrivemate } = hentKodestil();
    sprakValg.forEach((r) => (r.checked = r.value === sprak));
    skrivemateValg.forEach((r) => (r.checked = r.value === skrivemate));
}

sprakValg.forEach((r) =>
    r.addEventListener('change', () => settKodestil(r.value as Sprak, hentKodestil().skrivemate)),
);
skrivemateValg.forEach((r) =>
    r.addEventListener('change', () => settKodestil(hentKodestil().sprak, r.value as Skrivemate)),
);

function oppdater() {
    oppdaterFag();
    oppdaterKodestil();
}

oppdater();
document.addEventListener(HENDELSE, oppdater);
