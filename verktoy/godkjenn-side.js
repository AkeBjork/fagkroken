// Siden i godkjenningsverktøyet. All tekst settes med textContent, aldri som HTML.

const kildeNavn = { laereboka: 'Læreboka', udir: 'Udir og læreplanen', dokumentasjon: 'Dokumentasjon', laereren: 'Læreren' };
const status = document.getElementById('status');
const filter = document.getElementById('bare-ikke-godkjente');

function lag(tagg, tekst, klasse) {
    const el = document.createElement(tagg);
    if (tekst !== undefined) el.textContent = tekst;
    if (klasse) el.className = klasse;
    return el;
}

async function lagre(samling, id, endring) {
    const svar = await fetch('/lagre', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ samling, id, ...endring }),
    });
    const resultat = await svar.json().catch(() => ({ ok: false }));
    status.textContent = resultat.ok ? `Lagret: ${id}` : `Kunne ikke lagre ${id}`;
    return resultat.ok;
}

function kort(samling, oppforing, felter) {
    const artikkel = lag('article', undefined, 'kort');
    artikkel.dataset.godkjent = String(!!oppforing.godkjent);

    const merke = lag('p', '', 'merke');
    const settMerke = (g) => {
        artikkel.dataset.godkjent = String(g);
        merke.textContent = g ? '✓ Godkjent' : '○ Ikke godkjent';
        oppdaterFilter();
    };
    settMerke(!!oppforing.godkjent);

    artikkel.append(lag('h3', felter.tittel), merke);
    const dl = lag('dl');
    for (const [navn, verdi] of felter.rader) {
        dl.append(lag('dt', navn), lag('dd', verdi));
    }
    artikkel.append(dl);

    const knapper = lag('div', undefined, 'knapper');
    const ja = lag('button', 'Godkjent');
    const nei = lag('button', 'Ikke godkjent');
    ja.type = nei.type = 'button';
    ja.addEventListener('click', async () => (await lagre(samling, oppforing.id, { godkjent: true })) && settMerke(true));
    nei.addEventListener('click', async () => (await lagre(samling, oppforing.id, { godkjent: false })) && settMerke(false));
    knapper.append(ja, nei);

    const feltId = `kommentar-${samling}-${oppforing.id}`;
    const etikett = lag('label', 'Kommentar (bare lokalt)');
    etikett.htmlFor = feltId;
    const tekstfelt = lag('textarea');
    tekstfelt.id = feltId;
    tekstfelt.rows = 2;
    tekstfelt.value = oppforing.kommentar;
    const lagreKnapp = lag('button', 'Lagre kommentar');
    lagreKnapp.type = 'button';
    lagreKnapp.addEventListener('click', () => lagre(samling, oppforing.id, { kommentar: tekstfelt.value }));

    artikkel.append(knapper, etikett, tekstfelt, lagreKnapp);
    return artikkel;
}

function oppdaterFilter() {
    document.querySelectorAll('.kort').forEach((k) => {
        k.hidden = filter.checked && k.dataset.godkjent === 'true';
    });
}

async function start() {
    const { begreper, ordbok } = await (await fetch('/data')).json();

    const begrepListe = document.getElementById('begreper');
    for (const b of begreper) {
        const kilde = [kildeNavn[b.kilde?.type] ?? b.kilde?.type, b.kilde?.tekst, b.kilde?.lenke].filter(Boolean).join(' · ');
        begrepListe.append(
            kort('begreper', b, {
                tittel: b.begrep,
                rader: [
                    ['Definisjon', b.definisjon],
                    ['Kilde', kilde],
                    ['Fag og emne', `${b.fag.join(', ').toUpperCase()} · ${b.emne}`],
                ],
            }),
        );
    }

    const ordListe = document.getElementById('ordbok');
    for (const o of ordbok) {
        ordListe.append(
            kort('ordbok', o, {
                tittel: o.id,
                rader: [
                    ['Engelske ord', o.en.join(' ')],
                    ['Norske ord', o.nb.join(' ')],
                    ['Blir på norsk', `${o.norsk.camel} · ${o.norsk.snake}`],
                ],
            }),
        );
    }
    filter.addEventListener('change', oppdaterFilter);
}

start();
