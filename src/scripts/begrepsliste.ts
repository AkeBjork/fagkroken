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
    const alfabetisk = [...liste.querySelectorAll<HTMLElement>('.bokstavgruppe')];
    const fagbegreper = begreper.filter((b) => b.closest('.bokstavgruppe'));
    const hjem = new Map(fagbegreper.map((b) => [b, b.parentElement!]));
    const bokstavnav = liste.querySelector<HTMLElement>('.bokstavnav')!;
    const valgt = (navn: string) => liste.querySelector<HTMLInputElement>(`input[name="${navn}"]:checked`)?.value ?? '';

    // Én gruppe per emne, i alfabetisk rekkefølge. Lages her og fylles bare når eleven velger «Etter emne».
    const emnegrupper = [...new Set(fagbegreper.map((b) => b.dataset.emne!))]
        .sort((a, b) => a.localeCompare(b, 'nb'))
        .map((emne, i) => {
            const gruppe = document.createElement('section');
            const tittel = document.createElement('h3');
            gruppe.className = 'bokstavgruppe';
            gruppe.hidden = true;
            gruppe.dataset.gruppe = emne;
            tittel.className = 'bokstav';
            tittel.id = `emne-${i}`;
            tittel.textContent = emne;
            gruppe.setAttribute('aria-labelledby', tittel.id);
            gruppe.append(tittel);
            return gruppe;
        });
    alfabetisk.at(-1)?.after(...emnegrupper);
    const grupper = [...liste.querySelectorAll<HTMLElement>('.bokstavgruppe, .kodeordliste')];

    function sorter() {
        const etterEmne = valgt('begrep-rekkefolge') === 'emne';
        for (const b of fagbegreper) (etterEmne ? emnegrupper.find((g) => g.dataset.gruppe === b.dataset.emne)! : hjem.get(b)!).append(b);
        bokstavnav.hidden = etterEmne;
        filtrer();
    }

    /** Passer begrepet til valgt nivå i et av fagene som vises? Begreper uten nivå, og kodeord, vises alltid. */
    function passerNiva(b: HTMLElement, niva: string): boolean {
        const nivaer = Object.entries(JSON.parse(b.dataset.niva ?? '{}') as Record<string, string>);
        if (niva === 'alle' || nivaer.length === 0) return true;
        const skjulte: string[] = JSON.parse(localStorage.getItem('fagkroken-skjulte-fag') ?? '[]');
        return nivaer.some(([fag, n]) => n === niva && !skjulte.includes(fag));
    }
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
        const niva = valgt('begrep-niva');
        let antall = 0;
        for (const b of begreper) {
            const passer = (sok === '' || (b.dataset.sok ?? '').includes(sok)) && passerNiva(b, niva);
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
        treff.textContent = sok === '' && niva === 'alle' ? '' : t.begreper.treff(antall);
    }

    felt.addEventListener('input', filtrer);
    for (const v of liste.querySelectorAll('.begrep-valg input')) v.addEventListener('change', sorter);
    document.addEventListener(HENDELSE, filtrer);
    filtrer();
}
