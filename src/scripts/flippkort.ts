// Flippkort (B91): snu kortet, svar «Kunne det» eller «Må øve mer», og se hvor mange du kunne til slutt.
// Bare siden som vises, leses av skjermleser. Ingenting lagres om eleven.
import { t } from '../i18n';
import { lydRiktig, medBevegelse, ruteregn, spill } from './effekter';

document.querySelectorAll<HTMLElement>('.flippkort').forEach((flipp) => {
    const kort: { begrep: string; definisjon: string; tillegg?: { fag?: string; tekst: string }[] }[] = JSON.parse(
        flipp.dataset.kort ?? '[]',
    );
    const teller = flipp.querySelector<HTMLElement>('.flippkort-teller')!;
    const knapp = flipp.querySelector<HTMLButtonElement>('.flippkort-kort')!;
    const forside = flipp.querySelector<HTMLElement>('.flippkort-forside')!;
    const bakside = flipp.querySelector<HTMLElement>('.flippkort-bakside')!;
    const status = flipp.querySelector<HTMLElement>('.flippkort-status')!;
    const svar = flipp.querySelector<HTMLElement>('.flippkort-svar')!;
    const fremdrift = flipp.querySelector<HTMLElement>('.flippkort-fremdrift > span')!;
    const ferdig = flipp.querySelector<HTMLElement>('.flippkort-ferdig')!;
    const scene = flipp.querySelector<HTMLElement>('.flippkort-scene')!;
    const hjelp = flipp.querySelector<HTMLElement>('.flippkort-hjelp')!;
    let nr = 0;
    let kunne = 0;
    let snudd = false;

    function visKort() {
        const k = kort[nr];
        snudd = false;
        flipp.classList.remove('er-snudd');
        forside.textContent = k.begrep;
        // Teksten i ett element, så baksiden (en flexboks) ikke legger bitene ved siden av hverandre.
        const tekst = document.createElement('span');
        tekst.textContent = k.definisjon;
        // Språkdelene får data-fag, så fagvelgeren skjuler den som ikke er valgt (B108).
        for (const t of k.tillegg ?? []) {
            const del = document.createElement('span');
            del.className = 'sprak-tillegg';
            if (t.fag) del.dataset.fag = t.fag;
            del.textContent = ` ${t.tekst}`;
            tekst.append(del);
        }
        bakside.replaceChildren(tekst);
        forside.removeAttribute('aria-hidden');
        bakside.setAttribute('aria-hidden', 'true');
        teller.textContent = t.ovelse.kort(nr + 1, kort.length);
        fremdrift.style.width = `${(nr / kort.length) * 100}%`;
        svar.hidden = true;
        scene.hidden = false;
        hjelp.hidden = false;
        ferdig.hidden = true;
    }

    knapp.addEventListener('click', () => {
        snudd = !snudd;
        flipp.classList.toggle('er-snudd', snudd);
        // Bare siden som vises, leses av skjermleser.
        (snudd ? forside : bakside).setAttribute('aria-hidden', 'true');
        (snudd ? bakside : forside).removeAttribute('aria-hidden');
        status.textContent = snudd ? bakside.innerText : kort[nr].begrep;
        svar.hidden = !snudd;
    });

    svar.querySelectorAll<HTMLButtonElement>('button').forEach((b) =>
        b.addEventListener('click', () => {
            if (b.dataset.svar === 'kunne') {
                kunne += 1;
                lydRiktig();
            }
            spill(teller, 'sprett');
            nr += 1;
            if (nr < kort.length) {
                visKort();
                if (medBevegelse()) spill(scene, 'kom-inn');
                knapp.focus();
            } else {
                fremdrift.style.width = '100%';
                scene.hidden = true;
                hjelp.hidden = true;
                svar.hidden = true;
                ferdig.hidden = false;
                ferdig.querySelector('p')!.textContent = t.ovelse.ferdig(kunne, kort.length);
                spill(ferdig, 'kom-inn');
                if (kunne === kort.length) ruteregn(ferdig);
                ferdig.querySelector('button')!.focus();
            }
        }),
    );

    ferdig.querySelector('button')!.addEventListener('click', () => {
        nr = 0;
        kunne = 0;
        visKort();
        knapp.focus();
    });

    if (kort.length > 0) visKort();
});
