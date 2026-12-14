// Valget «Forklaring av ord» (B104). Byggingen lager en knapp første gang i hver del og vanlig tekst ellers.
// Her byttes det etter valget: «Hver gang» gjør all teksten til knapper, «Av» gjør alle knappene til vanlig tekst.
// Vanlig tekst kan ikke nås med Tab, så tastaturbrukere slipper å hoppe gjennom ordene når valget er av.
import { HENDELSE, hentOrdforklaring } from './innstillinger';

function bytt(el: HTMLElement, tilKnapp: boolean) {
    const erKnapp = el.tagName === 'BUTTON';
    if (erKnapp === tilKnapp) return;
    const id = el.dataset.ord!;
    const nytt = document.createElement(tilKnapp ? 'button' : 'span');
    if (tilKnapp) {
        const knapp = nytt as HTMLButtonElement;
        knapp.type = 'button';
        knapp.className = 'ordforklaring';
        knapp.setAttribute('popovertarget', id);
        knapp.setAttribute('aria-describedby', `${id}-hint`);
    } else {
        nytt.className = 'ord-tekst';
    }
    nytt.dataset.ord = id;
    if ('forste' in el.dataset) nytt.dataset.forste = '';
    nytt.append(...el.childNodes);
    el.replaceWith(nytt);
}

function oppdater() {
    const valg = hentOrdforklaring();
    document.querySelectorAll<HTMLElement>('[data-ord]').forEach((el) => {
        const tilKnapp = valg === 'alle' || (valg === 'forste' && 'forste' in el.dataset);
        bytt(el, tilKnapp);
    });
}

oppdater();
document.addEventListener(HENDELSE, oppdater);
