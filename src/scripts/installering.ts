// Valg av maskin og søk i feilmeldingene på installeringssiden (B151). Valget av maskin lagres bare i nettleseren (B08).
import { t } from '../i18n';

const NOKKEL = 'fagkroken-maskin';
const rot = document.querySelector<HTMLElement>('[data-installering]')!;
const valg = [...rot.querySelectorAll<HTMLInputElement>('input[name="maskin"]')];
const sok = rot.querySelector<HTMLInputElement>('#feil-sok')!;
const treff = rot.querySelector<HTMLElement>('[data-treff]')!;
const grupper = [...rot.querySelectorAll<HTMLDetailsElement>('.feilgruppe')];

function sokEtter() {
    const ord = sok.value.toLowerCase().split(/\s+/).filter(Boolean);
    let antall = 0;
    for (const gruppe of grupper) {
        let iGruppen = 0;
        for (const feil of gruppe.querySelectorAll<HTMLElement>('[data-feil]')) {
            const passer = ord.every((o) => feil.textContent!.toLowerCase().includes(o));
            feil.hidden = !passer;
            if (passer && (rot.dataset.maskin === 'begge' || ['begge', rot.dataset.maskin].includes(feil.dataset.system))) iGruppen++;
        }
        const skjultFag = ord.length > 0 && getComputedStyle(gruppe).display === 'none' && !gruppe.hidden;
        gruppe.hidden = ord.length > 0 && iGruppen === 0;
        gruppe.open = ord.length > 0 && iGruppen > 0;
        if (!skjultFag) antall += iGruppen;
    }
    treff.textContent = ord.length > 0 ? t.installering.treff(antall) : '';
}

function bruk(maskin: string) {
    rot.dataset.maskin = maskin;
    valg.forEach((r) => (r.checked = r.value === maskin));
    sokEtter();
}

let start = /Mac/.test(navigator.userAgent) && !/iPhone|iPad/.test(navigator.userAgent) ? 'mac' : /Windows/.test(navigator.userAgent) ? 'windows' : 'begge';
try {
    const lagret = localStorage.getItem(NOKKEL);
    if (lagret && valg.some((r) => r.value === lagret)) start = lagret;
} catch {
    // Uten lagring brukes maskinen siden vises på.
}
bruk(start);
valg.forEach((r) =>
    r.addEventListener('change', () => {
        bruk(r.value);
        try {
            localStorage.setItem(NOKKEL, r.value);
        } catch {
            // Valget gjelder da bare til siden lukkes.
        }
    }),
);
sok.addEventListener('input', sokEtter);
