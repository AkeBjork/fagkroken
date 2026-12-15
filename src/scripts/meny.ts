// Menyen øverst: åpne og lukke, og innstillingene for fag og kodestil.
import {
    HENDELSE,
    hentBevegelseValg,
    hentKodeskrift,
    hentLyd,
    hentOrdforklaring,
    hentRetting,
    hentKodestil,
    hentSkjulteFag,
    hentSkrift,
    hentTema,
    settBevegelse,
    settKodeskrift,
    settLyd,
    settOrdforklaring,
    settRetting,
    settKodestil,
    settSkjulteFag,
    settSkrift,
    settTema,
    type BevegelseValg,
    type OrdforklaringValg,
    type Retting,
    type Kodeskrift,
    type Skrift,
    type Skrivemate,
    type Sprak,
    type Tema,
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

// Et klikk utenfor menyen lukker den, siden den ligger over innholdet.
document.addEventListener('click', (e) => {
    if (!knapp || !meny || knapp.getAttribute('aria-expanded') !== 'true') return;
    const mal = e.target as Node;
    if (!meny.contains(mal) && !knapp.contains(mal)) settApen(false);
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

// Lys eller mørk, og skrift
const temaValg = [...document.querySelectorAll<HTMLInputElement>('input[name="meny-tema"]')];
const skriftValg = [...document.querySelectorAll<HTMLInputElement>('input[name="meny-skrift"]')];

temaValg.forEach((r) => r.addEventListener('change', () => settTema(r.value as Tema)));
skriftValg.forEach((r) => r.addEventListener('change', () => settSkrift(r.value as Skrift)));
const kodeskriftValg = [...document.querySelectorAll<HTMLInputElement>('input[name="meny-kodeskrift"]')];
kodeskriftValg.forEach((r) => r.addEventListener('change', () => settKodeskrift(r.value as Kodeskrift)));
const bevegelseValg = [...document.querySelectorAll<HTMLInputElement>('input[name="meny-bevegelse"]')];
bevegelseValg.forEach((r) => r.addEventListener('change', () => settBevegelse(r.value as BevegelseValg)));
const lydBoks = document.querySelector<HTMLInputElement>('input[name="meny-lyd"]');
lydBoks?.addEventListener('change', () => settLyd(lydBoks.checked));
const ordValg = [...document.querySelectorAll<HTMLInputElement>('input[name="meny-ordforklaring"]')];
ordValg.forEach((r) => r.addEventListener('change', () => settOrdforklaring(r.value as OrdforklaringValg)));
const rettingValg = [...document.querySelectorAll<HTMLInputElement>('input[name="meny-retting"]')];
rettingValg.forEach((r) => r.addEventListener('change', () => settRetting(r.value as Retting)));

function oppdaterUtseende() {
    const tema = hentTema();
    const skrift = hentSkrift();
    temaValg.forEach((r) => (r.checked = r.value === tema));
    skriftValg.forEach((r) => (r.checked = r.value === skrift));
    const kodeskrift = hentKodeskrift();
    kodeskriftValg.forEach((r) => (r.checked = r.value === kodeskrift));
    const bevegelse = hentBevegelseValg();
    bevegelseValg.forEach((r) => (r.checked = r.value === bevegelse));
    if (lydBoks) lydBoks.checked = hentLyd();
    const ord = hentOrdforklaring();
    ordValg.forEach((r) => (r.checked = r.value === ord));
    const retting = hentRetting();
    rettingValg.forEach((r) => (r.checked = r.value === retting));
}

function oppdater() {
    oppdaterFag();
    oppdaterKodestil();
    oppdaterUtseende();
}

oppdater();
document.addEventListener(HENDELSE, oppdater);
