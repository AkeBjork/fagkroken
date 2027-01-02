// Kommentarlaget på den lokale siden (B157): en knapp ved hvert avsnitt, og godkjenning av hver del.
// Lastes bare av godkjenningsverktøyet (npm run godkjenn). All tekst settes med textContent, aldri som HTML.
(async () => {
    const sti = location.pathname.slice('/fagkroken/'.length);
    const innhold = document.getElementById('innhold');
    if (!innhold) return;

    const lag = (tagg, tekst, klasse) => {
        const el = document.createElement(tagg);
        if (tekst !== undefined) el.textContent = tekst;
        if (klasse) el.className = klasse;
        if (tagg === 'button') el.type = 'button';
        return el;
    };
    const post = async (adresse, kropp) => {
        try {
            const svar = await fetch(adresse, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(kropp) });
            return await svar.json();
        } catch {
            return { ok: false, feil: 'Får ikke kontakt med verktøyet. Kjører npm run godkjenn?' };
        }
    };

    const [alleTing, alleAvsnitt] = await Promise.all(['/data', '/avsnitt'].map(async (a) => (await fetch(a)).json()));
    const ting = new Map(alleTing.map((t) => [t.nokkel, t]));

    // Hvilken del et element hører til. Nøklene er de samme som i godkjenninger.json.
    const [, emne, under, steg] = sti.match(/^emner\/([^/]+)\/([^/]+)\/(?:(oppgaver|test)\/)?$/) ?? [];
    function nokkelFor(el) {
        const artikkel = el.closest('article[id]');
        if (artikkel?.classList.contains('oppgave')) return `oppgave/${emne}/${under}/${artikkel.id.replace(/^oppgave-/, '')}`;
        if (artikkel?.classList.contains('begrep')) {
            if (artikkel.id.startsWith('kodeord-')) return `kodeord/${artikkel.id.slice('kodeord-'.length)}`;
            return `${el.closest('.begrep-eksempel') ? 'begrep-eksempel' : 'begrep'}/${artikkel.id.slice('begrep-'.length)}`;
        }
        const verktoy = el.closest('.verktoy');
        if (verktoy) return `installering/${verktoy.id}`;
        if (emne && steg === 'test') return `quiz/${emne}/${under}`;
        if (emne && !steg) return `tekst/${emne}/${under}`;
        return `side/${sti}`;
    }

    // Avsnittene. Navigasjon, velkomst og KI-merket er ikke innhold som kommenteres.
    const utenfor = 'nav, .kodeblokk-verktoy, .kodestil-valg, .velkomst, .notater, .utkast, .quiz-retting, .quiz-fremdrift, [popover], form.begrep-sok';
    const kandidater = '.quiz-liste > li, .feilgruppe dl > div, p, li, h2, h3, h4, tr, pre, dt, dd, figure';
    const blokker = [...innhold.querySelectorAll(kandidater)].filter(
        (el) => !el.closest(utenfor) && !el.parentElement.closest(kandidater) && el.textContent.trim() !== '',
    );

    function utdragFor(el) {
        const kopi = el.cloneNode(true);
        // Hvert navn i koden står i fire varianter. Bare den engelske tas med, så utdraget blir likt uansett valg.
        kopi.querySelectorAll('.kodenavn > span:not(.v-en-camel), .linjenummer, button, [popover]').forEach((x) => {
            if (x.matches('button')) x.replaceWith(x.textContent);
            else x.remove();
        });
        return kopi.textContent.replace(/\s+/g, ' ').trim().slice(0, 300);
    }
    const antallLike = new Map();
    const avsnitt = blokker.map((el) => {
        const utdrag = utdragFor(el);
        const nr = antallLike.get(utdrag) ?? 0;
        antallLike.set(utdrag, nr + 1);
        const lagret = alleAvsnitt.find((a) => a.sti === sti && a.utdrag === utdrag && a.nr === nr);
        return { el, utdrag, nr, nokkel: nokkelFor(el), kommentar: lagret?.kommentar ?? '' };
    });

    // ---------- Boksen for å skrive ----------
    const boks = lag('section', undefined, 'ks-boks');
    boks.setAttribute('aria-label', 'Kommentar til avsnittet');
    boks.hidden = true;
    const utdragP = lag('p', '', 'ks-utdrag');
    const etikett = lag('label', 'Kommentar (bare lokalt)');
    const felt = lag('textarea');
    felt.id = 'ks-felt';
    felt.rows = 4;
    etikett.htmlFor = felt.id;
    const melding = lag('p');
    melding.setAttribute('role', 'status');
    const lukk = lag('button', 'Lagre og lukk');
    const slett = lag('button', 'Slett');
    boks.append(utdragP, etikett, felt, lukk, slett, melding);

    let valgt;
    let tidtaker;
    async function lagre() {
        clearTimeout(tidtaker);
        const a = valgt;
        const kommentar = felt.value;
        if (!a || kommentar === a.kommentar) return true;
        const svar = await post('/avsnitt', { sti, nokkel: a.nokkel, utdrag: a.utdrag, nr: a.nr, kommentar });
        if (!svar.ok) {
            melding.textContent = svar.feil ?? 'Kunne ikke lagre.';
            return false;
        }
        a.kommentar = kommentar;
        melding.textContent = 'Lagret';
        visKnapp(a);
        return true;
    }
    async function lukkBoks() {
        if (!(await lagre())) return;
        valgt?.el.classList.remove('ks-valgt');
        const knapp = valgt?.knapp;
        valgt = undefined;
        boks.hidden = true;
        knapp?.focus();
    }
    async function apne(a) {
        if (valgt && !(await lagre())) return;
        valgt?.el.classList.remove('ks-valgt');
        valgt = a;
        a.el.classList.add('ks-valgt');
        utdragP.textContent = `«${a.utdrag.slice(0, 110)}${a.utdrag.length > 110 ? ' …' : ''}»`;
        felt.value = a.kommentar;
        melding.textContent = '';
        boks.hidden = false;
        felt.focus();
    }
    felt.addEventListener('input', () => {
        melding.textContent = 'Ikke lagret ennå';
        clearTimeout(tidtaker);
        tidtaker = setTimeout(lagre, 1000);
    });
    lukk.addEventListener('click', lukkBoks);
    slett.addEventListener('click', () => {
        felt.value = '';
        lukkBoks();
    });
    boks.addEventListener('keydown', (h) => h.key === 'Escape' && lukkBoks());
    addEventListener('beforeunload', (h) => {
        if (valgt && felt.value !== valgt.kommentar) h.preventDefault();
    });

    // ---------- Knappene ved avsnittene ----------
    const knapper = lag('div', undefined, 'ks-lag');
    function visKnapp(a) {
        const har = a.kommentar.trim() !== '';
        a.knapp.classList.toggle('har-kommentar', har);
        a.knapp.textContent = har ? '✎' : '+';
        a.knapp.setAttribute('aria-label', `${har ? 'Endre kommentaren' : 'Kommenter'}: ${a.utdrag.slice(0, 60)}`);
    }
    for (const a of avsnitt) {
        a.knapp = lag('button', '+', 'ks-knapp');
        a.knapp.addEventListener('click', () => apne(a));
        visKnapp(a);
        knapper.append(a.knapp);
    }
    function plasser() {
        const bredde = document.documentElement.clientWidth;
        // Les alle målene først, og flytt etterpå, så nettleseren ikke regner ut siden på nytt for hver knapp.
        const mal = avsnitt.map((a) => a.el.getClientRects().length > 0 && a.el.getBoundingClientRect());
        avsnitt.forEach((a, i) => {
            a.knapp.hidden = !mal[i];
            if (!mal[i]) return;
            a.knapp.style.top = `${mal[i].top + scrollY}px`;
            a.knapp.style.left = `${Math.min(mal[i].right + 6, bredde - 30)}px`;
        });
    }

    // ---------- Godkjenning av delene på siden ----------
    const panel = lag('details', undefined, 'ks-panel');
    const sammendrag = lag('summary');
    panel.append(sammendrag);
    const delene = [...new Set(avsnitt.map((a) => a.nokkel))].map((n) => ting.get(n)).filter(Boolean);
    const navn = { godkjent: '✓ Godkjent', ny: '○ Ikke godkjent', endret: '⚠ Endret etter godkjenning' };
    const oppsummer = () => {
        const ferdige = delene.filter((d) => d.status === 'godkjent').length;
        sammendrag.textContent = delene.length ? `Godkjenning: ${ferdige} av ${delene.length}` : 'Kommentarer';
    };
    for (const d of delene) {
        const rad = lag('section', undefined, 'ks-del');
        const statusP = lag('p', navn[d.status]);
        statusP.setAttribute('role', 'status');
        const ja = lag('button', 'Godkjent');
        const nei = lag('button', 'Ikke godkjent');
        const sett = async (godkjent) => {
            const svar = await post('/lagre', { nokkel: d.nokkel, godkjent, sett: d.innhold });
            if (svar.ok) d.status = godkjent ? 'godkjent' : 'ny';
            statusP.textContent = svar.ok ? navn[d.status] : (svar.feil ?? 'Kunne ikke lagre.');
            oppsummer();
        };
        ja.addEventListener('click', () => sett(true));
        nei.addEventListener('click', () => sett(false));
        rad.append(lag('h2', `${d.type === 'quiz' ? 'Quiz: ' : ''}${d.tittel}`), statusP, ja, nei);
        panel.append(rad);
    }
    // Kommentarer til tekst som er endret siden: vises her, så de ikke blir borte.
    const funnet = new Set(avsnitt.map((a) => `${a.nr} ${a.utdrag}`));
    for (const a of alleAvsnitt.filter((x) => x.sti === sti && !funnet.has(`${x.nr} ${x.utdrag}`))) {
        const rad = lag('section', undefined, 'ks-del');
        const fjern = lag('button', 'Fjern kommentaren');
        fjern.addEventListener('click', async () => (await post('/avsnitt', { ...a, kommentar: '' })).ok && rad.remove());
        rad.append(lag('h2', 'Kommentar til tekst som er endret'), lag('p', `«${a.utdrag.slice(0, 110)}»`, 'ks-utdrag'), lag('p', a.kommentar), fjern);
        panel.append(rad);
    }
    const tilbake = lag('a', 'Oversikt over alt');
    tilbake.href = '/';
    const bunn = lag('p', undefined, 'ks-del');
    bunn.append(tilbake);
    panel.append(bunn);
    oppsummer();

    document.body.append(knapper, panel, boks);
    plasser();
    new ResizeObserver(plasser).observe(document.body);
    document.addEventListener('toggle', plasser, true);
    document.fonts.ready.then(plasser);
})();
