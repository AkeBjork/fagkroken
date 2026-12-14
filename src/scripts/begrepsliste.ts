// Søk i begrepslisten (B109): filtrerer mens eleven skriver, og skjuler tomme bokstaver og deler.
// Uten JavaScript vises hele listen.
import { t } from '../i18n';
import { HENDELSE } from './innstillinger';

const liste = document.querySelector<HTMLElement>('[data-begrepsliste]');
if (liste) {
    const felt = liste.querySelector<HTMLInputElement>('#begrep-sok')!;
    const treff = liste.querySelector<HTMLElement>('.begrep-treff')!;
    const ingen = liste.querySelector<HTMLElement>('.begrep-ingen')!;
    const begreper = [...liste.querySelectorAll<HTMLElement>('article.begrep')];
    const grupper = [...liste.querySelectorAll<HTMLElement>('.bokstavgruppe, .kodeordliste')];
    const bokstavlenker = [...liste.querySelectorAll<HTMLAnchorElement>('.bokstavnav a')];
    // Fagvelgeren skjuler med CSS. Et begrep som er skjult av fagvelgeren, telles ikke.
    const synligForFag = (el: HTMLElement) => {
        const var_ = el.hidden;
        el.hidden = false;
        const synlig = getComputedStyle(el).display !== 'none';
        el.hidden = var_;
        return synlig;
    };

    function filtrer() {
        const sok = felt.value.trim().toLowerCase();
        let antall = 0;
        for (const b of begreper) {
            const passer = sok === '' || (b.dataset.sok ?? '').includes(sok);
            b.hidden = !passer;
            if (passer && synligForFag(b)) antall++;
        }
        for (const g of grupper) {
            const harSynlige = [...g.querySelectorAll<HTMLElement>('article.begrep')].some((b) => !b.hidden && synligForFag(b));
            g.hidden = !harSynlige;
        }
        for (const a of bokstavlenker) {
            const mal = document.getElementById(a.hash.slice(1));
            const gruppe = mal?.closest<HTMLElement>('.bokstavgruppe, .kodeordliste');
            a.closest('li')!.hidden = !!gruppe?.hidden;
        }
        ingen.hidden = antall > 0;
        treff.textContent = sok === '' ? '' : t.begreper.treff(antall);
    }

    felt.addEventListener('input', filtrer);
    document.addEventListener(HENDELSE, filtrer);
    filtrer();
}
