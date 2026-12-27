// Felles respons på riktig og feil svar (B61, B82): bevegelse, små ruter, lyd og ikoner.
// Brukes av quizen, flippkortene og lekeplassen. Nivået følger innstillingen for hele siden.
import { hentBevegelse, hentLyd } from './innstillinger';

const variant = () => hentBevegelse();
export const medBevegelse = () => variant() !== 'a';

// ---------- Lyd: korte toner laget i nettleseren, ingen lydfiler (B62c) ----------

let lydkontekst: AudioContext | undefined;

function spillTone(frekvenser: number[], type: OscillatorType, varighet: number) {
    if (!hentLyd()) return;
    lydkontekst ??= new AudioContext();
    // Nettleseren kan sette lyden på pause (for eksempel når fanen har ligget i bakgrunnen).
    if (lydkontekst.state === 'suspended') void lydkontekst.resume();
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

export const lydRiktig = () => spillTone([660, 880], 'sine', 0.12);
export const lydFeil = () => spillTone([196], 'triangle', 0.2);

// ---------- Små ruter som spretter ut ved riktig svar (bare C) ----------

export function ruteregn(fra: HTMLElement) {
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

export function spill(element: Element, klasse: string) {
    if (!medBevegelse()) return;
    element.classList.remove(klasse);
    void (element as HTMLElement).offsetWidth; // starter animasjonen på nytt
    element.classList.add(klasse);
}

export const ikonRiktig = '<svg class="ikon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
export const ikonFeil = '<svg class="ikon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg>';

