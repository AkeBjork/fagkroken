// Siden i godkjenningsverktøyet. All tekst settes med textContent, aldri som HTML.

const NETTSIDE = 'https://akebjork.github.io/fagkroken/';
const LOKALT = '/fagkroken/'; // siden med kommentarer ved avsnittene (B157)

const grupper = [
    { type: 'tekst', tittel: 'Tekster på underemnene' },
    { type: 'quiz', tittel: 'Quiz (én per underemne)' },
    { type: 'oppgave', tittel: 'Øvingsoppgaver' },
    { type: 'begrep', tittel: 'Begreper' },
    { type: 'begrep-eksempel', tittel: 'Eksempler på begreper' },
    { type: 'kodeord', tittel: 'Kodeord' },
    { type: 'prompt', tittel: 'Promptbyggeren (KI-hjelp)' },
    { type: 'installering', tittel: 'Installeringshjelpen' },
    { type: 'ordbok', tittel: 'Navn i ordboka' },
];

const statusTekst = {
    godkjent: '✓ Godkjent',
    ny: '○ Ikke godkjent',
    endret: '⚠ Endret etter godkjenning',
};

const status = document.getElementById('status');
const filter = document.getElementById('bare-uferdige');
const oversikt = document.getElementById('oversikt');

// Kildetypene lagres uten æøå (laereren), men vises slik de skrives (læreren). Bare visningen endres.
const lesbar = (tekst) => tekst.replace(/\blaereren\b/g, 'læreren').replace(/\blaereboka\b/g, 'læreboka');

function lag(tagg, tekst, klasse) {
    const el = document.createElement(tagg);
    if (tekst !== undefined) el.textContent = tekst;
    if (klasse) el.className = klasse;
    return el;
}

// Kommentarer som er skrevet, men ikke lagret ennå. Nettleseren advarer hvis siden lukkes da.
const ulagrede = new Set();
window.addEventListener('beforeunload', (hendelse) => {
    if (ulagrede.size > 0) hendelse.preventDefault();
});

async function lagre(nokkel, endring) {
    const svar = await fetch('/lagre', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nokkel, ...endring }),
    });
    const resultat = await svar.json().catch(() => ({ ok: false }));
    status.textContent = resultat.ok ? `Lagret: ${nokkel}` : `Kunne ikke lagre ${nokkel}`;
    return resultat.ok;
}

/** Endringene linje for linje. Tegnet først på linja (+ eller −) viser det, ikke bare fargen. */
function visForskjell(forskjell) {
    const boks = lag('div', undefined, 'forskjell');
    boks.append(lag('p', 'Endret siden du godkjente (− tatt bort, + lagt til):', 'forskjell-tittel'));
    const pre = lag('pre');
    for (const { type, linje } of forskjell) {
        const tegn = type === 'ny' ? '+ ' : type === 'borte' ? '− ' : '  ';
        pre.append(lag('span', tegn + lesbar(linje) + '\n', `linje-${type}`));
    }
    boks.append(pre);
    return boks;
}

/**
 * Ordboka lagrer ordene i navnet («nb: forste tall»). Her vises navnene slik de står i koden,
 * så det er tydelig at det er navn i koden (uten æøå) og ikke vanlig tekst. Bare visningen endres:
 * godkjenningen gjelder fortsatt innholdet i ordboka.
 */
function navnIKoden(innhold) {
    const linjer = Object.fromEntries(innhold.split('\n').map((l) => [l.slice(0, 2), l.slice(4).split(' ')]));
    const camel = (ord) => ord.map((o, i) => (i === 0 ? o : o[0].toUpperCase() + o.slice(1))).join('');
    const snake = (ord) => ord.join('_');
    const vis = (ord) => `${camel(ord)}  ·  ${snake(ord)}`;
    return `Norske navn i koden:   ${vis(linjer.nb ?? [])}\nEngelske navn i koden: ${vis(linjer.en ?? [])}\n\nNavn i koden skrives uten æøå (fast regel 4).`;
}

function kort(ting) {
    const artikkel = lag('article', undefined, 'kort');
    artikkel.dataset.status = ting.status;
    artikkel.append(lag('h3', ting.tittel));

    const merke = lag('p', '', 'merke');
    const settStatus = (s, dato) => {
        artikkel.dataset.status = s;
        merke.textContent = statusTekst[s] + (s === 'godkjent' && dato ? ` (${dato})` : '');
        oppdaterFilter();
    };
    settStatus(ting.status, ting.dato);
    artikkel.append(merke);

    if (ting.sti) {
        const lenker = lag('p', undefined, 'lenker');
        const nett = lag('a', 'Se på nettsiden');
        nett.href = NETTSIDE + ting.sti;
        nett.target = '_blank';
        nett.rel = 'noopener noreferrer';
        const lokal = lag('a', 'Kommenter på siden');
        lokal.href = LOKALT + ting.sti;
        lokal.target = '_blank';
        lokal.rel = 'noopener noreferrer';
        lenker.append(nett, ' · ', lokal);
        artikkel.append(lenker);
    }

    if (ting.forskjell) artikkel.append(visForskjell(ting.forskjell));

    const innhold = lag('details');
    const visning = ting.type === 'ordbok' ? navnIKoden(ting.innhold) : lesbar(ting.innhold);
    innhold.append(lag('summary', 'Vis hele innholdet'), lag('pre', visning));
    // Korte ting (begreper, kodeord, navn) vises åpne.
    if (ting.innhold.length < 600) innhold.open = true;
    artikkel.append(innhold);

    const knapper = lag('div', undefined, 'knapper');
    const ja = lag('button', 'Godkjent');
    const nei = lag('button', 'Ikke godkjent');
    ja.type = nei.type = 'button';
    ja.addEventListener('click', async () => {
        if (await lagre(ting.nokkel, { godkjent: true })) {
            settStatus('godkjent', new Date().toISOString().slice(0, 10));
            artikkel.querySelector('.forskjell')?.remove();
        }
    });
    nei.addEventListener('click', async () => (await lagre(ting.nokkel, { godkjent: false })) && settStatus('ny'));
    knapper.append(ja, nei);
    artikkel.append(knapper);

    const feltId = `kommentar-${ting.nokkel.replace(/[^A-Za-z0-9-]/g, '-')}`;
    const etikett = lag('label', 'Kommentar (bare lokalt)');
    etikett.htmlFor = feltId;
    const tekstfelt = lag('textarea');
    tekstfelt.id = feltId;
    tekstfelt.rows = 2;
    tekstfelt.value = ting.kommentar;
    const lagreKnapp = lag('button', 'Lagre kommentar');
    lagreKnapp.type = 'button';
    const kommentarStatus = lag('span', '', 'kommentar-status');

    // Autolagring: et sekund etter at læreren slutter å skrive, og når feltet forlates.
    // Knappen blir stående, så det alltid går an å lagre med en gang.
    let lagret = ting.kommentar;
    let tidtaker;
    const lagreKommentar = async () => {
        clearTimeout(tidtaker);
        const tekst = tekstfelt.value;
        if (tekst === lagret) return;
        if (await lagre(ting.nokkel, { kommentar: tekst })) {
            lagret = tekst;
            ulagrede.delete(ting.nokkel);
            kommentarStatus.textContent = 'Kommentaren er lagret';
        } else {
            kommentarStatus.textContent = 'Kunne ikke lagre kommentaren';
        }
    };
    tekstfelt.addEventListener('input', () => {
        ulagrede.add(ting.nokkel);
        kommentarStatus.textContent = 'Ikke lagret ennå';
        clearTimeout(tidtaker);
        tidtaker = setTimeout(lagreKommentar, 1000);
    });
    tekstfelt.addEventListener('blur', lagreKommentar);
    lagreKnapp.addEventListener('click', lagreKommentar);
    artikkel.append(etikett, tekstfelt, lagreKnapp, kommentarStatus);
    return artikkel;
}

function oppdaterFilter() {
    const kortene = [...document.querySelectorAll('.kort')];
    kortene.forEach((k) => (k.hidden = filter.checked && k.dataset.status === 'godkjent'));
    document.querySelectorAll('main > section').forEach((s) => {
        s.hidden = ![...s.querySelectorAll('.kort')].some((k) => !k.hidden);
    });
    const antall = (s) => kortene.filter((k) => k.dataset.status === s).length;
    oversikt.textContent = `${antall('endret')} endret etter godkjenning · ${antall('ny')} ikke godkjent · ${antall('godkjent')} godkjent`;
}

async function start() {
    const ting = await (await fetch('/data')).json();
    const main = document.querySelector('main');
    for (const gruppe of grupper) {
        const liste = ting.filter((t) => t.type === gruppe.type);
        if (liste.length === 0) continue;
        const seksjon = lag('section');
        const id = `gruppe-${gruppe.type}`;
        const h2 = lag('h2', gruppe.tittel);
        h2.id = id;
        seksjon.setAttribute('aria-labelledby', id);
        seksjon.append(h2);
        // Det som er endret, først.
        const rekkefolge = { endret: 0, ny: 1, godkjent: 2 };
        liste.sort((a, b) => rekkefolge[a.status] - rekkefolge[b.status]);
        for (const t of liste) seksjon.append(kort(t));
        main.append(seksjon);
    }
    filter.addEventListener('change', oppdaterFilter);
    oppdaterFilter();
}

start();
