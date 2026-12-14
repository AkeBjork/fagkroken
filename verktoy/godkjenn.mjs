// Verktøy for å godkjenne innhold (B14, B14c, B14d, B29b, B103, B105).
// Start: npm run godkjenn. Åpne adressen som skrives ut. Stopp med Ctrl+C.
//
// - Tekster, quiz, øvingsoppgaver, begreper, eksempler, kodeord og navn i ordboka.
// - En godkjenning lagrer innholdet slik det er nå, i src/data/godkjenninger.json (i repoet).
//   Endres innholdet senere, faller godkjenningen bort, og verktøyet viser hva som er endret.
// - Kommentarene lagres bare lokalt i .lokal/kommentarer.json, som git ignorerer og som aldri lastes opp.
//
// Sikkerhet: serveren svarer bare på denne maskinen (127.0.0.1), godtar bare forespørsler fra sin egen side,
// og kan bare skrive godkjenninger.json og kommentarene. Innholdet som lagres, leses alltid fra filene her,
// aldri fra det nettleseren sender.
import { createServer } from 'node:http';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { GODKJENNINGSFIL, alleTing, forskjell, lesGodkjenninger, status } from '../src/lib/godkjenning.mjs';

const PORT = 4330;
const VERT = '127.0.0.1';
const rot = process.cwd();
const kommentarMappe = join(rot, '.lokal');
const kommentarFil = join(kommentarMappe, 'kommentarer.json');
const tillatteVerter = new Set([`${VERT}:${PORT}`, `localhost:${PORT}`]);

function lesKommentarer() {
    if (!existsSync(kommentarFil)) return {};
    const alle = JSON.parse(readFileSync(kommentarFil, 'utf-8'));
    // Eldre kommentarer på begreper ble lagret som «begreper/<id>». Nå heter nøkkelen «begrep/<id>».
    for (const nokkel of Object.keys(alle)) {
        const ny = nokkel.replace(/^begreper\//, 'begrep/');
        if (ny !== nokkel && !(ny in alle)) {
            alle[ny] = alle[nokkel];
            delete alle[nokkel];
        }
    }
    return alle;
}

function lagreKommentar(nokkel, tekst) {
    mkdirSync(kommentarMappe, { recursive: true });
    const alle = lesKommentarer();
    if (tekst.trim() === '') delete alle[nokkel];
    else alle[nokkel] = tekst;
    writeFileSync(kommentarFil, JSON.stringify(alle, null, 4) + '\n', 'utf-8');
}

const iDag = () => new Date().toISOString().slice(0, 10);

function settGodkjent(nokkel, godkjent) {
    const ting = alleTing(rot).find((t) => t.nokkel === nokkel);
    if (!ting) return false;
    const alle = lesGodkjenninger(rot);
    if (godkjent) alle[nokkel] = { innhold: ting.innhold, dato: iDag() };
    else delete alle[nokkel];
    // Sortert, så endringene blir lette å lese i git.
    const sortert = Object.fromEntries(Object.keys(alle).sort().map((k) => [k, alle[k]]));
    writeFileSync(join(rot, GODKJENNINGSFIL), JSON.stringify(sortert, null, 4) + '\n', 'utf-8');
    return true;
}

function data() {
    const kommentarer = lesKommentarer();
    const godkjenninger = lesGodkjenninger(rot);
    return alleTing(rot).map((t) => {
        const s = status(t, godkjenninger);
        return {
            ...t,
            status: s,
            dato: godkjenninger[t.nokkel]?.dato,
            forskjell: s === 'endret' ? forskjell(godkjenninger[t.nokkel].innhold, t.innhold) : undefined,
            kommentar: kommentarer[t.nokkel] ?? '',
        };
    });
}

function svar(res, statuskode, type, innhold) {
    res.writeHead(statuskode, {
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
            const { nokkel, godkjent, kommentar } = JSON.parse(await lesKropp(req));
            if (typeof nokkel !== 'string' || !/^[a-z-]+\/[A-Za-z0-9/_-]+$/.test(nokkel)) throw new Error('Ugyldig');
            if (typeof godkjent === 'boolean' && !settGodkjent(nokkel, godkjent)) throw new Error('Fant ikke');
            if (typeof kommentar === 'string') lagreKommentar(nokkel, kommentar.slice(0, 5000));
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
