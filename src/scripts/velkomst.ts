// Velkomst første gang (B137): eleven velger fag, og valget lagres som i fagvelgeren i menyen (B08, B23).
// Boksen vises bare når <html> har data-velkomst, som settes i <head> (Grunnside.astro) når ingenting er lagret.

import { t } from '../i18n';
import { settSkjulteFag } from './innstillinger';

const NOKKEL_VELKOMST = 'fagkroken-velkomst';

const boks = document.querySelector<HTMLElement>('.velkomst');
const knapper = [...document.querySelectorAll<HTMLButtonElement>('[data-velg-fag]')];
const alleFag = knapper.map((k) => k.dataset.velgFag!).filter((f) => f !== 'alle' && f !== 'ingen');

function husk() {
    try {
        localStorage.setItem(NOKKEL_VELKOMST, 'sett');
    } catch {
        // Lagring kan være slått av. Da kommer velkomsten igjen neste gang.
    }
}

for (const knapp of knapper) {
    knapp.addEventListener('click', () => {
        const valg = knapp.dataset.velgFag!;
        husk();
        if (valg === 'ingen') {
            delete document.documentElement.dataset.velkomst;
            document.querySelector<HTMLElement>('#innhold')?.focus();
            return;
        }
        settSkjulteFag(alleFag, valg === 'alle' ? [] : alleFag.filter((f) => f !== valg));
        // Valgene forsvinner, og en kort bekreftelse står igjen til neste side.
        boks?.querySelector<HTMLElement>('.velkomst-valg')?.remove();
        boks?.querySelector('h2')?.remove();
        const status = boks?.querySelector<HTMLElement>('.velkomst-status');
        if (status) {
            status.textContent = valg === 'alle' ? t.velkomst.valgtBegge : t.velkomst.valgt(knapp.dataset.kortnavn ?? valg);
            status.focus();
        }
    });
}
