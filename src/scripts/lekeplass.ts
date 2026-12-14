// Lekeplassen: tre nivåer av respons (B62b, B82). A er rolig, B middels og C livlig.
// Nivået og lyden er de samme innstillingene som i menyen. Lyd bare når eleven slår den på.
// Siden lagrer ingenting om eleven, bare innstillingene i nettleseren.
import { t } from '../i18n';
import { HENDELSE, hentBevegelse, hentLyd, settBevegelse, settLyd, type Bevegelse } from './innstillinger';
import { ikonFeil, ikonRiktig, lydFeil, lydRiktig, ruteregn, spill } from './effekter';

// Nivået gjelder hele siden (B82). Variantvelgeren her er den samme innstillingen som i menyen.
const variant = (): Bevegelse => hentBevegelse();

const variantValg = [...document.querySelectorAll<HTMLInputElement>('input[name="variant"]')];
const lydBoks = document.querySelector<HTMLInputElement>('input[name="lyd"]');

variantValg.forEach((valg) =>
    valg.addEventListener('change', () => {
        settBevegelse(valg.value as Bevegelse);
        nullstillRekke();
    }),
);
lydBoks?.addEventListener('change', () => settLyd(lydBoks.checked));

function visValg() {
    const naa = variant();
    variantValg.forEach((v) => (v.checked = v.value === naa));
    if (lydBoks) lydBoks.checked = hentLyd();
}

// ---------- Quiz ----------

const rekke = document.querySelector<HTMLElement>('.rekke');
let paRad = 0;

function nullstillRekke() {
    paRad = 0;
    if (rekke) rekke.textContent = '';
}

function visRekke() {
    if (!rekke) return;
    if (variant() !== 'c' || paRad < 2) {
        rekke.textContent = '';
        return;
    }
    rekke.textContent = t.ovelse.paRad(paRad);
    spill(rekke, 'sprett');
}

document.querySelectorAll<HTMLFormElement>('form.quiz').forEach((skjema) => {
    const riktig = Number(skjema.dataset.riktig);
    const svar = skjema.querySelector<HTMLElement>('.quiz-svar')!;
    const sjekk = skjema.querySelector<HTMLButtonElement>('button[type="submit"]')!;
    const igjen = skjema.querySelector<HTMLButtonElement>('.quiz-igjen')!;
    const alternativer = [...skjema.querySelectorAll<HTMLInputElement>('input[type="radio"]')];

    skjema.addEventListener('submit', (e) => {
        e.preventDefault();
        const valgt = alternativer.find((a) => a.checked);
        if (!valgt) {
            svar.className = 'quiz-svar';
            svar.textContent = t.ovelse.velgEtSvar;
            return;
        }
        const erRiktig = Number(valgt.value) === riktig;
        const etikett = valgt.closest('label')!;
        etikett.classList.add(erRiktig ? 'er-riktig' : 'er-feil');
        alternativer.forEach((a) => (a.disabled = true));

        svar.className = `quiz-svar ${erRiktig ? 'svar-riktig' : 'svar-feil'}`;
        svar.innerHTML = `${erRiktig ? ikonRiktig : ikonFeil}<span><strong>${erRiktig ? t.ovelse.riktig : t.ovelse.feil}</strong> ${erRiktig ? svar.dataset.forklaring : (svar.dataset.hint ?? '')}</span>`;
        spill(svar, 'kom-inn');

        if (erRiktig) {
            spill(etikett, 'sprett');
            ruteregn(etikett);
            lydRiktig();
            paRad += 1;
        } else {
            spill(etikett, 'rist');
            lydFeil();
            paRad = 0;
        }
        visRekke();
        sjekk.hidden = true;
        igjen.hidden = false;
        igjen.focus();
    });

    igjen.addEventListener('click', () => {
        alternativer.forEach((a) => {
            a.disabled = false;
            a.checked = false;
            a.closest('label')!.classList.remove('er-riktig', 'er-feil', 'sprett', 'rist');
        });
        svar.className = 'quiz-svar';
        svar.textContent = '';
        igjen.hidden = true;
        sjekk.hidden = false;
        alternativer[0].focus();
    });
});

// ---------- Knapp som svarer på trykk ----------

document.querySelector('.prov-knapp')?.addEventListener('click', (e) => {
    const knapp = e.currentTarget as HTMLElement;
    spill(knapp, 'sprett');
});

visValg();
document.addEventListener(HENDELSE, visValg);
