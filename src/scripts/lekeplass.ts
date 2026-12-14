// Lekeplassen: tre nivåer av respons (B62b, B82). A er rolig, B middels og C livlig.
// Nivået og lyden er de samme innstillingene som i menyen. Lyd bare når eleven slår den på.
// Siden lagrer ingenting om eleven, bare innstillingene i nettleseren.
import { t } from '../i18n';
import { HENDELSE, hentBevegelse, hentLyd, settBevegelse, settLyd, type Bevegelse } from './innstillinger';

// Nivået gjelder hele siden (B82). Variantvelgeren her er den samme innstillingen som i menyen.
const variant = (): Bevegelse => hentBevegelse();
const medBevegelse = () => variant() !== 'a';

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

// ---------- Lyd (bare C): korte toner laget i nettleseren, ingen lydfiler ----------

let lydkontekst: AudioContext | undefined;

function spillTone(frekvenser: number[], type: OscillatorType, varighet: number) {
    if (!hentLyd()) return;
    lydkontekst ??= new AudioContext();
    const start = lydkontekst.currentTime;
    frekvenser.forEach((frekvens, i) => {
        const osc = lydkontekst!.createOscillator();
        const volum = lydkontekst!.createGain();
        const t0 = start + i * varighet;
        osc.type = type;
        osc.frequency.value = frekvens;
        volum.gain.setValueAtTime(0.0001, t0);
        volum.gain.exponentialRampToValueAtTime(0.08, t0 + 0.02);
        volum.gain.exponentialRampToValueAtTime(0.0001, t0 + varighet);
        osc.connect(volum).connect(lydkontekst!.destination);
        osc.start(t0);
        osc.stop(t0 + varighet + 0.02);
    });
}

const lydRiktig = () => spillTone([660, 880], 'sine', 0.12);
const lydFeil = () => spillTone([196], 'triangle', 0.2);

// ---------- Små ruter som spretter ut ved riktig svar (bare C) ----------

function ruteregn(fra: HTMLElement) {
    if (variant() !== 'c') return;
    const boks = fra.getBoundingClientRect();
    const farger = ['var(--penn)', 'var(--riktig)', 'var(--marg)'];
    for (let i = 0; i < 12; i++) {
        const rute = document.createElement('span');
        rute.className = 'rute-partikkel';
        rute.setAttribute('aria-hidden', 'true');
        rute.style.left = `${boks.left + boks.width * (0.2 + Math.random() * 0.6)}px`;
        rute.style.top = `${boks.top + boks.height / 2}px`;
        rute.style.background = farger[i % farger.length];
        document.body.append(rute);
        const vinkel = Math.random() * Math.PI - Math.PI;
        const avstand = 40 + Math.random() * 60;
        rute.animate(
            [
                { transform: 'translate(0, 0) rotate(0deg)', opacity: 1 },
                {
                    transform: `translate(${Math.cos(vinkel) * avstand}px, ${Math.sin(vinkel) * avstand}px) rotate(${Math.random() * 180}deg)`,
                    opacity: 0,
                },
            ],
            { duration: 600 + Math.random() * 200, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
        ).onfinish = () => rute.remove();
    }
}

function spill(element: Element, klasse: string) {
    if (!medBevegelse()) return;
    element.classList.remove(klasse);
    void (element as HTMLElement).offsetWidth; // starter animasjonen på nytt
    element.classList.add(klasse);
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

const ikonRiktig = '<svg class="ikon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const ikonFeil = '<svg class="ikon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg>';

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

// ---------- Flippkort ----------

const flipp = document.querySelector<HTMLElement>('.flippkort');
if (flipp) {
    const kort: { begrep: string; definisjon: string }[] = JSON.parse(flipp.dataset.kort ?? '[]');
    const teller = flipp.querySelector<HTMLElement>('.flippkort-teller')!;
    const knapp = flipp.querySelector<HTMLButtonElement>('.flippkort-kort')!;
    const forside = flipp.querySelector<HTMLElement>('.flippkort-forside')!;
    const bakside = flipp.querySelector<HTMLElement>('.flippkort-bakside')!;
    const status = flipp.querySelector<HTMLElement>('.flippkort-status')!;
    const svar = flipp.querySelector<HTMLElement>('.flippkort-svar')!;
    const fremdrift = flipp.querySelector<HTMLElement>('.flippkort-fremdrift > span')!;
    const ferdig = flipp.querySelector<HTMLElement>('.flippkort-ferdig')!;
    const scene = flipp.querySelector<HTMLElement>('.flippkort-scene')!;
    const hjelp = flipp.querySelector<HTMLElement>('#flippkort-hjelp')!;
    let nr = 0;
    let kunne = 0;
    let snudd = false;

    function visKort() {
        const k = kort[nr];
        snudd = false;
        flipp!.classList.remove('er-snudd');
        forside.textContent = k.begrep;
        bakside.textContent = k.definisjon;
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
        status.textContent = snudd ? kort[nr].definisjon : kort[nr].begrep;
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
}

// ---------- Knapp som svarer på trykk ----------

document.querySelector('.prov-knapp')?.addEventListener('click', (e) => {
    const knapp = e.currentTarget as HTMLElement;
    spill(knapp, 'sprett');
});

visValg();
document.addEventListener(HENDELSE, visValg);
