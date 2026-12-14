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

// Godkjent-merke og knapper for ett felt. Et kort er «ferdig» når alle feltene er godkjent.
function godkjenning(artikkel, samling, oppforing, felt, overskrift) {
    const del = lag('div', undefined, 'godkjenning');
    const merke = lag('p', '', 'merke');
    const sett = (g) => {
        del.dataset.godkjent = String(g);
        merke.textContent = `${overskrift ? `${overskrift}: ` : ''}${g ? '✓ Godkjent' : '○ Ikke godkjent'}`;
        artikkel.dataset.godkjent = String([...artikkel.querySelectorAll('.godkjenning')].every((d) => d.dataset.godkjent === 'true'));
        oppdaterFilter();
    };
    const knapper = lag('div', undefined, 'knapper');
    const ja = lag('button', overskrift ? `${overskrift} godkjent` : 'Godkjent');
    const nei = lag('button', overskrift ? `${overskrift} ikke godkjent` : 'Ikke godkjent');
    ja.type = nei.type = 'button';
    ja.addEventListener('click', async () => (await lagre(samling, oppforing.id, { felt, godkjent: true })) && sett(true));
    nei.addEventListener('click', async () => (await lagre(samling, oppforing.id, { felt, godkjent: false })) && sett(false));
    knapper.append(ja, nei);
    del.append(merke, knapper);
    return { del, start: () => sett(!!oppforing[felt]) };
}

function kort(samling, oppforing, felter) {
    const artikkel = lag('article', undefined, 'kort');
    artikkel.append(lag('h3', felter.tittel));

    const dl = lag('dl');
    for (const [navn, verdi] of felter.rader) {
        const dd = lag('dd');
        // Kode vises som forhåndsformatert tekst, fortsatt bare med textContent.
        if (verdi && typeof verdi === 'object') dd.append(lag('pre', verdi.kode));
        else dd.textContent = verdi;
        dl.append(lag('dt', navn), dd);
    }
    artikkel.append(dl);

    const deler = [godkjenning(artikkel, samling, oppforing, 'godkjent', felter.ekstraGodkjenning ? felter.hovedNavn : '')];
    if (felter.ekstraGodkjenning) deler.push(godkjenning(artikkel, samling, oppforing, 'eksempelGodkjent', 'Eksemplet'));
    deler.forEach((d) => artikkel.append(d.del));
    deler.forEach((d) => d.start());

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

    artikkel.append(etikett, tekstfelt, lagreKnapp);
    return artikkel;
}

function oppdaterFilter() {
    document.querySelectorAll('.kort').forEach((k) => {
        k.hidden = filter.checked && k.dataset.godkjent === 'true';
    });
}

async function start() {
    const { begreper, ordbok, kodeord } = await (await fetch('/data')).json();
    const utskriftTekst = (u) => (u === undefined ? undefined : typeof u === 'string' ? u : Object.entries(u).map(([s, t]) => `${s}: ${t}`).join('\n'));
    const eksempelRader = (x) => [
        ...(x.eksempel?.js ? [['Eksempel i JavaScript', { kode: x.eksempel.js }]] : []),
        ...(x.eksempel?.python ? [['Eksempel i Python', { kode: x.eksempel.python }]] : []),
        ...(x.utskrift !== undefined ? [['Utskrift', { kode: utskriftTekst(x.utskrift) }]] : []),
    ];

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
                    ...eksempelRader(b),
                ],
                ekstraGodkjenning: !!b.eksempel,
                hovedNavn: 'Definisjonen',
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
    const kodeordListe = document.getElementById('kodeord');
    for (const k of kodeord) {
        kodeordListe.append(
            kort('kodeord', k, {
                tittel: k.ord,
                rader: [
                    ['Forklaring', k.forklaring],
                    ['Språk', k.sprak.map((s) => (s === 'js' ? 'JavaScript' : 'Python')).join(', ')],
                    ['Finnes i teksten når koden inneholder', k.sok.join('   ')],
                    ...eksempelRader(k),
                ],
            }),
        );
    }
    filter.addEventListener('change', oppdaterFilter);
}

start();
