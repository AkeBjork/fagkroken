// Verktøy for å godkjenne begreper, eksempler, kodeord og navn i ordboka (B14, B14c, B14d, B29b, B103).
// Start: npm run godkjenn. Åpne adressen som skrives ut. Stopp med Ctrl+C.
//
// - Godkjent eller ikke godkjent lagres i src/data/begreper.yaml, kodeord.yaml og ordbok.yaml (i repoet).
// - Kommentarene lagres bare lokalt i .lokal/kommentarer.json, som git ignorerer og som aldri lastes opp.
//
// Sikkerhet: serveren svarer bare på denne maskinen (127.0.0.1), godtar bare forespørsler fra sin egen side,
// og kan bare endre feltene «godkjent» og «eksempelGodkjent» og kommentarene. Ingen andre filer kan leses eller skrives.
import { createServer } from 'node:http';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { parseDocument } from 'yaml';

const PORT = 4330;
const VERT = '127.0.0.1';
const rot = process.cwd();
const filer = {
    begreper: join(rot, 'src', 'data', 'begreper.yaml'),
    ordbok: join(rot, 'src', 'data', 'ordbok.yaml'),
    kodeord: join(rot, 'src', 'data', 'kodeord.yaml'),
};
// Feltene som kan endres. Eksemplet på et begrep godkjennes for seg (B103).
const tillatteFelt = new Set(['godkjent', 'eksempelGodkjent']);
const kommentarMappe = join(rot, '.lokal');
const kommentarFil = join(kommentarMappe, 'kommentarer.json');
const tillatteVerter = new Set([`${VERT}:${PORT}`, `localhost:${PORT}`]);

function lesKommentarer() {
    if (!existsSync(kommentarFil)) return {};
    return JSON.parse(readFileSync(kommentarFil, 'utf-8'));
}

function lagreKommentar(nokkel, tekst) {
    mkdirSync(kommentarMappe, { recursive: true });
    const alle = lesKommentarer();
    if (tekst.trim() === '') delete alle[nokkel];
    else alle[nokkel] = tekst;
    writeFileSync(kommentarFil, JSON.stringify(alle, null, 4) + '\n', 'utf-8');
}

function lesListe(samling) {
    return parseDocument(readFileSync(filer[samling], 'utf-8')).toJS() ?? [];
}

function settGodkjent(samling, id, godkjent, felt = 'godkjent') {
    const fil = filer[samling];
    const dok = parseDocument(readFileSync(fil, 'utf-8'));
    const oppforing = dok.contents?.items?.find((x) => x.get('id') === id);
    if (!oppforing) return false;
    oppforing.set(felt, godkjent);
    // lineWidth 0: lange definisjoner brytes ikke over flere linjer.
    writeFileSync(fil, dok.toString({ lineWidth: 0, indent: 2, flowCollectionPadding: false }), 'utf-8');
    return true;
}

function storForbokstav(o) {
    return o.charAt(0).toUpperCase() + o.slice(1);
}

function varianter(o) {
    const camel = (d) => d[0] + d.slice(1).map(storForbokstav).join('');
    return { camel: camel(o.nb), snake: o.nb.join('_') };
}

function data() {
    const kommentarer = lesKommentarer();
    return {
        begreper: lesListe('begreper').map((b) => ({ ...b, kommentar: kommentarer[`begreper/${b.id}`] ?? '' })),
        ordbok: lesListe('ordbok').map((o) => ({ ...o, norsk: varianter(o), kommentar: kommentarer[`ordbok/${o.id}`] ?? '' })),
        kodeord: lesListe('kodeord').map((k) => ({ ...k, kommentar: kommentarer[`kodeord/${k.id}`] ?? '' })),
    };
}

function svar(res, status, type, innhold) {
    res.writeHead(status, {
        'Content-Type': type,
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
        'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self'",
    });
    res.end(innhold);
}

function lesKropp(req) {
    return new Promise((ok, feil) => {
        let kropp = '';
        req.on('data', (bit) => {
            kropp += bit;
            if (kropp.length > 100_000) feil(new Error('For stor forespørsel'));
        });
        req.on('end', () => ok(kropp));
    });
}

const server = createServer(async (req, res) => {
    // Bare forespørsler til denne maskinen, ikke via et annet domenenavn (DNS-rebinding).
    if (!tillatteVerter.has(req.headers.host ?? '')) return svar(res, 403, 'text/plain; charset=utf-8', 'Ikke tillatt');

    if (req.method === 'GET' && req.url === '/') {
        return svar(res, 200, 'text/html; charset=utf-8', readFileSync(join(rot, 'verktoy', 'godkjenn.html')));
    }
    if (req.method === 'GET' && req.url === '/godkjenn.js') {
        return svar(res, 200, 'text/javascript; charset=utf-8', readFileSync(join(rot, 'verktoy', 'godkjenn-side.js')));
    }
    if (req.method === 'GET' && req.url === '/godkjenn.css') {
        return svar(res, 200, 'text/css; charset=utf-8', readFileSync(join(rot, 'verktoy', 'godkjenn.css')));
    }
    if (req.method === 'GET' && req.url === '/data') {
        return svar(res, 200, 'application/json; charset=utf-8', JSON.stringify(data()));
    }

    if (req.method === 'POST' && req.url === '/lagre') {
        // Bare fra verktøyets egen side (hindrer at en annen nettside sender forespørsler hit).
        const opphav = req.headers.origin ?? '';
        if (![...tillatteVerter].some((v) => opphav === `http://${v}`)) return svar(res, 403, 'text/plain; charset=utf-8', 'Ikke tillatt');
        if (!(req.headers['content-type'] ?? '').startsWith('application/json')) return svar(res, 415, 'text/plain; charset=utf-8', 'Feil type');
        try {
            const { samling, id, godkjent, felt = 'godkjent', kommentar } = JSON.parse(await lesKropp(req));
            if (!(samling in filer) || typeof id !== 'string' || !tillatteFelt.has(felt)) throw new Error('Ugyldig');
            if (felt === 'eksempelGodkjent' && samling !== 'begreper') throw new Error('Ugyldig');
            if (typeof godkjent === 'boolean' && !settGodkjent(samling, id, godkjent, felt)) throw new Error('Fant ikke');
            if (typeof kommentar === 'string') lagreKommentar(`${samling}/${id}`, kommentar.slice(0, 5000));
            return svar(res, 200, 'application/json; charset=utf-8', JSON.stringify({ ok: true }));
        } catch (e) {
            return svar(res, 400, 'application/json; charset=utf-8', JSON.stringify({ ok: false, feil: String(e.message) }));
        }
    }

    svar(res, 404, 'text/plain; charset=utf-8', 'Finnes ikke');
});

server.on('error', (feil) => {
    if (feil.code === 'EADDRINUSE') {
        console.error(`Verktøyet kjører allerede, eller noe annet bruker port ${PORT}.`);
        console.error(`Åpne http://${VERT}:${PORT}/ i nettleseren, eller lukk det andre vinduet og prøv igjen.`);
        process.exit(1);
    }
    throw feil;
});

server.listen(PORT, VERT, () => {
    console.log(`Godkjenning kjører på http://${VERT}:${PORT}/`);
    console.log('Kommentarene lagres bare lokalt i .lokal/kommentarer.json. Stopp med Ctrl+C.');
});
