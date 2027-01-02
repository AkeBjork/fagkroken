// Verktøy for å godkjenne innhold (B14, B14c, B14d, B29b, B103, B105).
// Start: npm run godkjenn. Åpne adressen som skrives ut. Stopp med Ctrl+C.
//
// - Tekster, quiz, øvingsoppgaver, begreper, eksempler, kodeord og navn i ordboka.
// - En godkjenning lagrer innholdet slik det er nå, i src/data/godkjenninger.json (i repoet).
//   Endres innholdet senere, faller godkjenningen bort, og verktøyet viser hva som er endret.
// - Kommentarene lagres bare lokalt i .lokal/kommentarer.json, som git ignorerer og som aldri lastes opp.
//
// - Siden slik elevene ser den, med kommentarer ved hvert avsnitt (B157), ligger på /fagkroken/.
//   Verktøyet bygger en egen kopi i .lokal/side og legger til paa-siden.js når sidene vises.
//   Kommentarlaget finnes derfor aldri i siden som publiseres. Avsnittskommentarene ligger i .lokal/avsnitt.json.
//
// Sikkerhet: serveren svarer bare på denne maskinen (127.0.0.1), godtar bare forespørsler fra sin egen side,
// og kan bare skrive godkjenninger.json og kommentarene. Innholdet som lagres, leses alltid fra filene her,
// aldri fra det nettleseren sender.
import { execFile } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { extname, join, resolve, sep } from 'node:path';
import { GODKJENNINGSFIL, alleTing, forskjell, lesGodkjenninger, status } from '../src/lib/godkjenning.mjs';

// Testene bruker egen port, egen mappe og den ferdig bygde siden, så lærerens filer aldri røres.
const PORT = Number(process.env.FAGKROKEN_PORT ?? 4330);
const VERT = '127.0.0.1';
const rot = process.cwd();
const kommentarMappe = resolve(rot, process.env.FAGKROKEN_LOKAL ?? '.lokal');
const avsnittFil = join(kommentarMappe, 'avsnitt.json');
const ferdigSide = process.env.FAGKROKEN_SIDE;
const sideMappe = ferdigSide ? resolve(rot, ferdigSide) : join(kommentarMappe, 'side');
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

/** Kommentarer på enkeltavsnitt. Utdraget lagres, så kommentaren kan finnes igjen også etter at teksten er endret. */
const lesAvsnitt = () => (existsSync(avsnittFil) ? JSON.parse(readFileSync(avsnittFil, 'utf-8')) : []);

function lagreAvsnitt({ sti, nokkel, utdrag, nr, kommentar }) {
    if (![sti, nokkel, utdrag, kommentar].every((v) => typeof v === 'string') || !Number.isInteger(nr)) throw new Error('Ugyldig');
    const alle = lesAvsnitt().filter((a) => !(a.sti === sti && a.utdrag === utdrag && a.nr === nr));
    if (kommentar.trim() !== '') {
        alle.push({ sti: sti.slice(0, 200), nokkel: nokkel.slice(0, 200), utdrag: utdrag.slice(0, 300), nr, kommentar: kommentar.slice(0, 5000), dato: iDag() });
    }
    mkdirSync(kommentarMappe, { recursive: true });
    writeFileSync(avsnittFil, JSON.stringify(alle, null, 4) + '\n', 'utf-8');
}

const sistEndret = (mappe) =>
    Math.max(0, ...readdirSync(mappe, { recursive: true, withFileTypes: true }).filter((f) => f.isFile() && f.name !== 'godkjenninger.json').map((f) => statSync(join(f.parentPath, f.name)).mtimeMs));

let bygdTid = 0;
let bygging;
/** Bygger siden på nytt når innholdet er endret siden sist, så læreren alltid ser det som godkjennes. */
async function sorgForSiden() {
    if (ferdigSide) return;
    while (sistEndret(join(rot, 'src')) > bygdTid) {
        bygging ??= new Promise((ok, feil) => {
            const start = Date.now();
            console.log('Bygger siden …');
            execFile(process.execPath, [join(rot, 'node_modules', 'astro', 'bin', 'astro.mjs'), 'build', '--outDir', sideMappe], { cwd: rot, maxBuffer: 50_000_000 }, (e, ut, err) => {
                bygging = undefined;
                if (e) return feil(new Error(`Siden kunne ikke bygges:\n${err || ut}`));
                bygdTid = start;
                ok();
            });
        });
        await bygging;
    }
}

const TYPER = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.webp': 'image/webp', '.txt': 'text/plain; charset=utf-8' };

async function visSiden(url, res) {
    const sti = decodeURIComponent(new URL(url, 'http://lokal').pathname).slice('/fagkroken/'.length);
    let fil = resolve(sideMappe, sti);
    if (fil !== sideMappe && !fil.startsWith(sideMappe + sep)) return svar(res, 403, 'text/plain; charset=utf-8', 'Ikke tillatt');
    if (sti === '' || sti.endsWith('/')) fil = join(fil, 'index.html');
    if (extname(fil) === '.html') await sorgForSiden();
    if (!existsSync(fil) || !statSync(fil).isFile()) return svar(res, 404, 'text/plain; charset=utf-8', 'Finnes ikke');
    const innhold = readFileSync(fil);
    if (extname(fil) !== '.html') return svar(res, 200, TYPER[extname(fil)] ?? 'application/octet-stream', innhold, SIDE_CSP);
    const lag = '<link rel="stylesheet" href="/paa-siden.css"><script src="/paa-siden.js" defer></script></body>';
    svar(res, 200, TYPER['.html'], innhold.toString('utf-8').replace('</body>', () => lag), SIDE_CSP);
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

const SIDE_CSP = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'none'";

function svar(res, statuskode, type, innhold, csp = "default-src 'self'; script-src 'self'; style-src 'self'") {
    res.writeHead(statuskode, {
        'Content-Type': type,
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
        'Content-Security-Policy': csp,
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
    if (req.method === 'GET' && (req.url === '/paa-siden.js' || req.url === '/paa-siden.css')) {
        return svar(res, 200, TYPER[extname(req.url)], readFileSync(join(rot, 'verktoy', req.url.slice(1))));
    }
    if (req.method === 'GET' && req.url.startsWith('/fagkroken/')) {
        try {
            return await visSiden(req.url, res);
        } catch (e) {
            return svar(res, 500, 'text/plain; charset=utf-8', String(e.message));
        }
    }
    if (req.method === 'GET' && req.url === '/avsnitt') {
        return svar(res, 200, 'application/json; charset=utf-8', JSON.stringify(lesAvsnitt()));
    }
    if (req.method === 'GET' && req.url === '/data') {
        return svar(res, 200, 'application/json; charset=utf-8', JSON.stringify(data()));
    }

    if (req.method === 'POST' && (req.url === '/lagre' || req.url === '/avsnitt')) {
        // Bare fra verktøyets egen side (hindrer at en annen nettside sender forespørsler hit).
        const opphav = req.headers.origin ?? '';
        if (![...tillatteVerter].some((v) => opphav === `http://${v}`)) return svar(res, 403, 'text/plain; charset=utf-8', 'Ikke tillatt');
        if (!(req.headers['content-type'] ?? '').startsWith('application/json')) return svar(res, 415, 'text/plain; charset=utf-8', 'Feil type');
        try {
            const kropp = JSON.parse(await lesKropp(req));
            if (req.url === '/avsnitt') {
                lagreAvsnitt(kropp);
                return svar(res, 200, 'application/json; charset=utf-8', JSON.stringify({ ok: true }));
            }
            const { nokkel, godkjent, kommentar, sett } = kropp;
            if (typeof nokkel !== 'string' || !/^[a-z-]+\/[A-Za-z0-9/_-]+$/.test(nokkel)) throw new Error('Ugyldig');
            // Fra siden sendes innholdet læreren så. Er det endret i mellomtiden, godkjennes ingenting.
            if (godkjent === true && typeof sett === 'string' && alleTing(rot).find((t) => t.nokkel === nokkel)?.innhold !== sett) {
                throw new Error('Innholdet er endret. Last siden på nytt.');
            }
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
    console.log(`Siden med kommentarer ved avsnittene: http://${VERT}:${PORT}/fagkroken/`);
    console.log('Kommentarene lagres bare lokalt i .lokal/kommentarer.json. Stopp med Ctrl+C.');
});
