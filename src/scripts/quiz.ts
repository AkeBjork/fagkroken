// Quizen i nettleseren (B86, B88-B90, B92).
// Feil svar: hint og ny sjanse, og knappen «Vis svaret». Riktig svar eller «Vis svaret»: forklaringen.
// Når alle synlige spørsmål er ferdige, vises antall riktige på første forsøk. Fremdriften vises øverst (F9).
// Svarene huskes i fanen (sessionStorage), så de ikke forsvinner ved ny innlasting. Ingenting sendes noe sted.
import { t } from '../i18n';
import { forsteUlikeLinje, rett, type Merknad } from '../lib/retting';
import { ikonFeil, ikonRiktig, lydFeil, lydRiktig, ruteregn, spill } from './effekter';
import { HENDELSE, hentRetting, settRetting, type Retting } from './innstillinger';

const o = t.ovelse;

interface Tilstand {
    forsok: number;
    ferdig: boolean;
    riktigForste: boolean;
    /** Svaret eleven sjekket sist: indeksen til alternativet eller teksten. */
    svar?: number | string;
    riktig?: boolean;
    visteSvaret?: boolean;
    merknader?: Merknad[];
}

/** Lagres bare i fanen. Feiler lagringen (privat modus, full), virker quizen som før. */
function hentLagret(nokkel: string): Tilstand[] | null {
    try {
        return JSON.parse(sessionStorage.getItem(nokkel) ?? 'null');
    } catch {
        return null;
    }
}

function lagre(nokkel: string, tilstander: Tilstand[]) {
    try {
        sessionStorage.setItem(nokkel, JSON.stringify(tilstander));
    } catch {
        // Ingen lagring. Svarene forsvinner da ved ny innlasting, som før.
    }
}

function kodestil(): string {
    return document.documentElement.dataset.kodestil ?? 'en-camel';
}

/** En blandet kopi av lista. */
function blandet<T>(liste: T[]): T[] {
    const ut = [...liste];
    for (let i = ut.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [ut[i], ut[j]] = [ut[j], ut[i]];
    }
    return ut;
}

/** Et spørsmål som fagvelgeren har skjult, telles ikke med (B23). */
const erSynlig = (li: HTMLElement) => getComputedStyle(li).display !== 'none';

function visMelding(boks: HTMLElement, type: 'riktig' | 'feil' | 'info', overskrift: string, html: string) {
    boks.className = `quiz-svar ${type === 'riktig' ? 'svar-riktig' : type === 'feil' ? 'svar-feil' : ''}`;
    const ikon = type === 'riktig' ? ikonRiktig : type === 'feil' ? ikonFeil : '';
    boks.innerHTML = `${ikon}<span>${overskrift ? `<strong>${overskrift}</strong> ` : ''}${html}</span>`;
    spill(boks, 'kom-inn');
}

function merknadHtml(merknader: Merknad[]): string {
    return merknader.map((m) => `<span class="quiz-merknad">${o.merknad[m]}</span>`).join('');
}

document.querySelectorAll<HTMLElement>('[data-quiz]').forEach((quiz) => {
    const sporsmal = [...quiz.querySelectorAll<HTMLLIElement>('.quiz-liste > li')];
    const slutt = quiz.querySelector<HTMLElement>('.quiz-slutt')!;
    const resultat = quiz.querySelector<HTMLElement>('.quiz-resultat')!;
    const tilstand = new Map<HTMLLIElement, Tilstand>();
    const nullstillere: (() => void)[] = [];
    const gjenoppretting: (() => void)[] = [];
    const nokkel = `fagkroken-quiz:${location.pathname}:${quiz.querySelector('h2')?.id ?? ''}`;
    const lagret = hentLagret(nokkel);
    const lagreAlle = () => lagre(nokkel, sporsmal.map((li) => tilstand.get(li)!));

    // Fremdrift øverst (F9): tekst og én rute per synlig spørsmål. Rutene er bare pynt, teksten sier det samme.
    const fremdrift = quiz.querySelector<HTMLElement>('.quiz-fremdrift')!;
    const fremdriftRuter = fremdrift.querySelector<HTMLElement>('.niva-ruter')!;
    const fremdriftTekst = fremdrift.querySelector<HTMLElement>('.quiz-fremdrift-tekst')!;
    function visFremdrift() {
        const synlige = sporsmal.filter(erSynlig);
        const ferdige = synlige.filter((li) => tilstand.get(li)!.ferdig).length;
        fremdrift.hidden = synlige.length < 2;
        fremdriftTekst.textContent = o.fremdrift(ferdige, synlige.length);
        fremdriftRuter.innerHTML = synlige
            .map((li) => `<span class="niva-rute${tilstand.get(li)!.ferdig ? ' fylt' : ''}"></span>`)
            .join('');
    }

    // Strenghet (B89): samme valg i alle quizer, og det huskes i nettleseren.
    // Valget står som en liten linje ved første synlige svarfelt (B136), og i menyen.
    const rettingBoks = quiz.querySelector<HTMLDetailsElement>('.quiz-retting');
    const rettingNavn = rettingBoks?.querySelector<HTMLElement>('.quiz-retting-navn');
    const rettingValg = [...quiz.querySelectorAll<HTMLInputElement>('.quiz-retting input')];
    const visRetting = () => {
        const retting = hentRetting();
        rettingValg.forEach((r) => (r.checked = r.value === retting));
        if (rettingNavn) rettingNavn.textContent = o.rettes[retting];
    };
    rettingValg.forEach((r) => r.addEventListener('change', () => settRetting(r.value as Retting)));
    const flyttRetting = () => {
        const forste = [...quiz.querySelectorAll<HTMLElement>('.quiz-liste > li')]
            .filter(erSynlig)
            .map((li) => li.querySelector<HTMLElement>('.quiz-skriv'))
            .find((x) => x);
        if (rettingBoks && forste && rettingBoks.parentElement !== forste) forste.append(rettingBoks);
    };
    visRetting();
    flyttRetting();
    document.addEventListener(HENDELSE, () => {
        visRetting();
        flyttRetting();
    });

    function sjekkOmFerdig(stille = false) {
        visFremdrift();
        const synlige = sporsmal.filter(erSynlig);
        if (synlige.length === 0 || !synlige.every((li) => tilstand.get(li)!.ferdig)) {
            slutt.hidden = true;
            return;
        }
        const riktige = synlige.filter((li) => tilstand.get(li)!.riktigForste).length;
        resultat.textContent = o.resultat(riktige, synlige.length);
        const varSkjult = slutt.hidden;
        slutt.hidden = false;
        if (stille || !varSkjult) return;
        spill(slutt, 'kom-inn');
        if (riktige === synlige.length) ruteregn(resultat);
    }

    sporsmal.forEach((li) => {
        const skjema = li.querySelector<HTMLFormElement>('form.quiz')!;
        const type = skjema.dataset.type!;
        const svarBoks = skjema.querySelector<HTMLElement>('.quiz-svar')!;
        const sjekk = skjema.querySelector<HTMLButtonElement>('button[type="submit"]')!;
        const vis = skjema.querySelector<HTMLButtonElement>('.quiz-vis')!;
        const fasit = skjema.querySelector<HTMLElement>('.quiz-fasit');
        const hint = skjema.querySelector<HTMLTemplateElement>('.quiz-hint')!.innerHTML;
        const forklaring = skjema.querySelector<HTMLTemplateElement>('.quiz-forklaring')!.innerHTML;
        const alternativer = [...skjema.querySelectorAll<HTMLInputElement>('.quiz-valg input[type="radio"]')];
        const felt = skjema.querySelector<HTMLInputElement | HTMLTextAreaElement>('.quiz-skriv input, .quiz-skriv textarea');
        const riktigIndeks = Number(skjema.dataset.riktig);
        const godtatte: Record<string, string[]> = skjema.dataset.svar ? JSON.parse(skjema.dataset.svar) : {};
        // Hvilken linje som er feil, for svar over flere linjer (F13).
        let ulikLinje = '';

        const nyTilstand = (): Tilstand => ({ forsok: 0, ferdig: false, riktigForste: false });
        tilstand.set(li, nyTilstand());

        // Et nytt valg fjerner merket fra forrige feil svar.
        alternativer.forEach((a) =>
            a.addEventListener('change', () =>
                alternativer.forEach((b) => b.closest('label')!.classList.remove('er-feil', 'rist', 'sprett')),
            ),
        );

        function avslutt(riktig: boolean, merknader: Merknad[] = [], stille = false) {
            const st = tilstand.get(li)!;
            st.ferdig = true;
            st.riktig = riktig;
            st.merknader = merknader;
            alternativer.forEach((a) => (a.disabled = true));
            if (felt) felt.readOnly = true;
            sjekk.hidden = true;
            vis.hidden = true;
            if (riktig) {
                visMelding(svarBoks, 'riktig', o.riktig, forklaring + merknadHtml(merknader));
            } else {
                visMelding(svarBoks, 'info', '', forklaring);
            }
            if (!stille) {
                lagreAlle();
                sjekkOmFerdig();
            }
        }

        skjema.addEventListener('submit', (e) => {
            e.preventDefault();
            const st = tilstand.get(li)!;
            if (st.ferdig) return;

            let riktig = false;
            let merknader: Merknad[] = [];
            let nesten = false;
            let etikett: HTMLElement | null = null;

            if (type === 'flervalg') {
                const valgt = alternativer.find((a) => a.checked);
                if (!valgt) {
                    visMelding(svarBoks, 'info', '', o.velgEtSvar);
                    return;
                }
                riktig = Number(valgt.value) === riktigIndeks;
                st.svar = Number(valgt.value);
                etikett = valgt.closest('label');
                etikett!.classList.add(riktig ? 'er-riktig' : 'er-feil');
            } else {
                const tekst = felt!.value;
                if (tekst.trim() === '') {
                    visMelding(svarBoks, 'info', '', o.skrivEtSvar);
                    return;
                }
                st.svar = tekst;
                const retting = hentRetting();
                // Streng retting godtar bare navnene i kodestilen som er valgt. Tilgivende godtar alle.
                const fasiter = retting === 'noyaktig' ? (godtatte[kodestil()] ?? []) : [...new Set(Object.values(godtatte).flat())];
                const r = rett(tekst, fasiter, retting);
                riktig = r.riktig;
                const ulik = r.riktig ? undefined : forsteUlikeLinje(tekst, fasiter, retting);
                if (ulik) {
                    // Stemmer alle linjene eleven skrev, mangler det linjer: da sies bare antallet.
                    const deler = [];
                    if (ulik.linje <= ulik.antallISvaret) deler.push(o.ulikLinje(ulik.linje));
                    if (ulik.antallISvaret !== ulik.antallIFasiten) deler.push(o.ulikeAntallLinjer(ulik.antallISvaret, ulik.antallIFasiten));
                    ulikLinje = ` <span class="quiz-ulik-linje">${deler.join(' ')}</span>`;
                } else {
                    ulikLinje = '';
                }
                merknader = r.merknader;
                nesten = r.nesten;
                felt!.setAttribute('aria-invalid', String(!riktig));
            }

            st.forsok += 1;
            if (riktig) {
                if (st.forsok === 1) st.riktigForste = true;
                if (etikett) spill(etikett, 'sprett');
                ruteregn(etikett ?? svarBoks);
                lydRiktig();
                avslutt(true, merknader);
                // Sjekk-knappen forsvinner, så fokus flyttes til svaret.
                svarBoks.focus();
            } else {
                if (etikett) spill(etikett, 'rist');
                lydFeil();
                visMelding(svarBoks, 'feil', o.feil, (nesten ? o.nesten : hint) + ulikLinje);
                vis.hidden = false;
                lagreAlle();
            }
        });

        function visSvaret(stille = false) {
            tilstand.get(li)!.visteSvaret = true;
            if (type === 'flervalg') {
                alternativer[riktigIndeks].closest('label')!.classList.add('er-riktig');
            } else if (fasit) {
                fasit.hidden = false;
            }
            avslutt(false, [], stille);
            sjekk.hidden = true;
        }

        vis.addEventListener('click', () => {
            visSvaret();
            svarBoks.focus();
        });

        // Svaret fra forrige gang i denne fanen settes tilbake uten lyd og bevegelse.
        gjenoppretting.push(() => {
            const gammel = lagret?.[sporsmal.indexOf(li)];
            if (!gammel || (gammel.forsok === 0 && !gammel.visteSvaret)) return;
            const st = tilstand.get(li)!;
            Object.assign(st, { forsok: gammel.forsok, riktigForste: gammel.riktigForste, svar: gammel.svar });
            if (typeof gammel.svar === 'number' && alternativer[gammel.svar]) {
                alternativer[gammel.svar].checked = true;
                if (gammel.ferdig && !gammel.visteSvaret) {
                    alternativer[gammel.svar].closest('label')!.classList.add(gammel.riktig ? 'er-riktig' : 'er-feil');
                }
            } else if (typeof gammel.svar === 'string' && felt) {
                felt.value = gammel.svar;
                if (gammel.ferdig && !gammel.visteSvaret) felt.setAttribute('aria-invalid', String(!gammel.riktig));
            }
            if (gammel.visteSvaret) visSvaret(true);
            else if (gammel.ferdig) avslutt(!!gammel.riktig, gammel.merknader ?? [], true);
            else vis.hidden = false;
        });

        nullstillere.push(() => {
            tilstand.set(li, nyTilstand());
            alternativer.forEach((a) => {
                a.disabled = false;
                a.checked = false;
                a.closest('label')!.classList.remove('er-riktig', 'er-feil', 'sprett', 'rist');
            });
            if (felt) {
                felt.readOnly = false;
                felt.value = '';
                felt.removeAttribute('aria-invalid');
            }
            if (fasit) fasit.hidden = true;
            svarBoks.className = 'quiz-svar';
            svarBoks.textContent = '';
            sjekk.hidden = false;
            vis.hidden = true;
        });

        // Svarboksen får fokus når spørsmålet er ferdig, fordi knappene forsvinner.
        svarBoks.tabIndex = -1;
    });

    // Blandet repetisjon (F12): bare et tilfeldig utvalg vises, spredt på underemnene.
    // Utvalget huskes i fanen sammen med svarene, så det ikke byttes ved ny innlasting.
    const antall = Number(quiz.dataset.utvalg) || 0;
    const nokkelUtvalg = `${nokkel}:utvalg`;
    function velgUtvalg(indekser?: number[]) {
        sporsmal.forEach((li) => (li.hidden = false));
        if (!indekser) {
            const grupper = new Map<string, HTMLLIElement[]>();
            for (const li of sporsmal.filter(erSynlig)) {
                const g = li.dataset.gruppe ?? '';
                grupper.set(g, [...(grupper.get(g) ?? []), li]);
            }
            const kort = [...grupper.values()].map(blandet);
            const valgte: HTMLLIElement[] = [];
            // Ett fra hvert underemne om gangen, så alle underemnene kommer med.
            while (valgte.length < antall && kort.some((k) => k.length > 0)) {
                for (const k of blandet(kort)) if (k.length > 0 && valgte.length < antall) valgte.push(k.shift()!);
            }
            indekser = valgte.map((li) => sporsmal.indexOf(li)).sort((a, b) => a - b);
        }
        sporsmal.forEach((li, i) => (li.hidden = !indekser!.includes(i)));
        try {
            sessionStorage.setItem(nokkelUtvalg, JSON.stringify(indekser));
        } catch {
            // Ingen lagring: nytt utvalg ved ny innlasting.
        }
    }
    if (antall > 0) {
        let gammelt: number[] | undefined;
        try {
            gammelt = JSON.parse(sessionStorage.getItem(nokkelUtvalg) ?? 'null') ?? undefined;
        } catch {
            gammelt = undefined;
        }
        velgUtvalg(gammelt);
        quiz.querySelector<HTMLElement>('.quiz-ny-runde')!.hidden = false;
    }

    quiz.querySelector('.quiz-pa-nytt')!.addEventListener('click', () => {
        nullstillere.forEach((n) => n());
        if (antall > 0) velgUtvalg();
        slutt.hidden = true;
        lagreAlle();
        visFremdrift();
        const forste = sporsmal.find(erSynlig);
        forste?.querySelector<HTMLElement>('input, textarea')?.focus();
    });

    gjenoppretting.forEach((g) => g());
    sjekkOmFerdig(true);

    // Velger eleven andre fag, kan quizen bli ferdig eller uferdig.
    // I den blandede repetisjonen trekkes et nytt utvalg hvis eleven ikke har svart på noe ennå.
    document.addEventListener(HENDELSE, () => {
        if (antall > 0 && sporsmal.every((li) => tilstand.get(li)!.forsok === 0 && !tilstand.get(li)!.visteSvaret)) velgUtvalg();
        sjekkOmFerdig();
    });
});
