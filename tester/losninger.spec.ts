// Løsningsforslagene virker (B100): hver kodeblokk under «## Løsning» kjøres i Node eller Python,
// og utskriften må være lik utskriftsboksen (```text) som står etter koden.
// Kode i forklaringene som har en utskriftsboks, og quizspørsmål av typen «utskrift», sjekkes på samme måte.
// Krever ingen nettleser. Python kjøres med -I, så ingen filer fra prosjektet lastes inn ved en feil.
import { expect, test } from '@playwright/test';
import { execFile } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import { promisify } from 'node:util';
import { parse } from 'yaml';

// Kodeblokkene i samme fil kjøres samtidig, hver i sitt eget program, så testene ikke blir trege når innholdet vokser.
const kjorProgram = promisify(execFile);

const rot = join(process.cwd(), 'src', 'content', 'oppgaver');

function alleFiler(mappe: string): string[] {
    return readdirSync(mappe).flatMap((navn) => {
        const sti = join(mappe, navn);
        return statSync(sti).isDirectory() ? alleFiler(sti) : sti.endsWith('.md') ? [sti] : [];
    });
}

interface Kjoring {
    sprak: 'js' | 'python';
    kode: string;
    utskrift?: string;
}

/** Finner kodeblokkene i løsningsdelene, og utskriften som hører til hver av dem. */
function kjoringer(md: string, bareLosninger = true): Kjoring[] {
    const losninger = md.split(/^## /m).filter((del) => !bareLosninger || /^Løsning/.test(del));
    const ut: Kjoring[] = [];
    for (const del of losninger) {
        const blokker = [...del.matchAll(/```(\w+)\n([\s\S]*?)```/g)].map((m) => ({ sprak: m[1], tekst: m[2] }));
        // En utskriftsboks gjelder alle kodeblokkene foran den som ikke har fått utskrift ennå.
        let ventende: Kjoring[] = [];
        for (const b of blokker) {
            if (b.sprak === 'text') {
                ventende.forEach((k) => (k.utskrift = b.tekst));
                ventende = [];
            } else if (b.sprak === 'js' || b.sprak === 'python') {
                const k: Kjoring = { sprak: b.sprak, kode: b.tekst };
                ut.push(k);
                ventende.push(k);
            }
        }
    }
    return ut;
}

// Kode som trenger nettleser, Firebase, pygame eller matplotlib kan ikke kjøres her. Da sjekkes bare at den er gyldig kode.
const kanKjores = (k: Kjoring) =>
    k.sprak === 'js' ? !/\b(document|window|localStorage|import|db|alert|confirm)\b/.test(k.kode) : !/\b(pygame|matplotlib|open\(|read_text|write_text)/.test(k.kode);

async function sjekkSyntaks(sprak: 'js' | 'python', kode: string) {
    const mappe = mkdtempSync(join(tmpdir(), 'fagkroken-'));
    try {
        const fil = join(mappe, sprak === 'js' ? 'kode.mjs' : 'kode.py');
        writeFileSync(fil, kode);
        if (sprak === 'js') await kjorProgram('node', ['--check', fil]);
        else await kjorProgram(python, ['-I', '-X', 'utf8', '-c', 'import ast,sys; ast.parse(open(sys.argv[1], encoding="utf-8").read())', fil]);
    } finally {
        rmSync(mappe, { recursive: true, force: true });
    }
}

const python = process.platform === 'win32' ? 'python' : 'python3';

/** Kjører kode i Node eller Python og gir utskriften. */
// Svarene til input() og prompt(). input() viser spørsmålet og svaret i terminalen, slik eleven ser det.
const medInndata = {
    python: (svar: string[]) => `import builtins as _b\n_svar = iter(${JSON.stringify(svar)})\ndef _input(tekst=""):\n    s = next(_svar)\n    print(f"{tekst}{s}")\n    return s\n_b.input = _input\n`,
    js: (svar: string[]) => `{ const svar = ${JSON.stringify(svar)}; globalThis.prompt = () => svar.shift() ?? null; }\n`,
};

async function kjor(sprak: 'js' | 'python', kode: string, inndata: string[] = []): Promise<string> {
    const mappe = mkdtempSync(join(tmpdir(), 'fagkroken-'));
    try {
        const kodefil = join(mappe, `kode.${sprak === 'js' ? 'js' : 'py'}`);
        writeFileSync(kodefil, (inndata.length > 0 ? medInndata[sprak](inndata) : '') + kode);
        const { stdout } = await kjorProgram(sprak === 'js' ? 'node' : python, sprak === 'js' ? [kodefil] : ['-I', '-X', 'utf8', kodefil], {
            encoding: 'utf-8',
            timeout: 10_000,
            // -I gjør at Python ignorerer PYTHONIOENCODING, så -X utf8 sørger for æøå i utskriften.
            // Uten farger: Playwright setter FORCE_COLOR, og da farger Node tallene i utskriften.
            env: { ...process.env, PYTHONIOENCODING: 'utf-8', FORCE_COLOR: '0', NO_COLOR: '1' },
        });
        return stdout;
    } finally {
        rmSync(mappe, { recursive: true, force: true });
    }
}
const utenKode = new Set<string>(
    parse(readFileSync(join(process.cwd(), 'src', 'data', 'emner.yaml'), 'utf-8')).filter((e: { kode?: boolean }) => e.kode === false).map((e: { id: string }) => e.id),
);
// Emner der noen oppgaver bare har et skriftlig svar.
for (const id of ['html', 'css', 'universell-utforming', 'personvern']) utenKode.add(id);
const topp = (md: string) => parse(md.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '') ?? {};
const rydd = (t: string) => t.replace(/\r\n/g, '\n').replace(/\s+$/, '');

for (const fil of alleFiler(rot)) {
    const navn = relative(rot, fil).replace(/\\/g, '/');
    test(`løsningsforslaget i ${navn} kjører og gir utskriften som står på siden`, async () => {
        // Koden er den samme på mobil og PC, så det holder å kjøre den én gang.
        test.skip(test.info().project.name !== 'pc', 'Kjøres bare én gang');
        const md = readFileSync(fil, 'utf-8').replace(/\r\n/g, '\n');
        const inndata: string[] = topp(md).inndata ?? [];
        const liste = kjoringer(md);
        expect(md, 'Mangler «## Løsning»').toMatch(/^## Løsning/m);
        // I emner uten kode (kode: false) og i emner med skriftlige svar er det ikke alltid noe å kjøre.
        if (!utenKode.has(navn.split('/')[0]) && !/```(html|css)/.test(md)) {
            expect(liste.length, 'Fant ingen kode under «## Løsning»').toBeGreaterThan(0);
        }
        await Promise.all(liste.map(async (k, i) => {
            if (!kanKjores(k)) return sjekkSyntaks(k.sprak, k.kode);
            const resultat = await kjor(k.sprak, k.kode, inndata);
            if (k.utskrift !== undefined) {
                expect(rydd(resultat), `Løsning ${i + 1} (${k.sprak})`).toBe(rydd(k.utskrift));
            }
        }));
    });
}

// Forklaringene og quizen på underemnene.
const tekstRot = join(process.cwd(), 'src', 'content', 'underemner');
for (const fil of alleFiler(tekstRot)) {
    const navn = relative(tekstRot, fil).replace(/\\/g, '/');
    test(`koden i forklaringen og quizen i ${navn} gir utskriften som står der`, async () => {
        test.skip(test.info().project.name !== 'pc', 'Kjøres bare én gang');
        const md = readFileSync(fil, 'utf-8').replace(/\r\n/g, '\n');
        // Kode med input() eller prompt() hører til eksempler der brukeren svarer, og kjøres ikke her.
        const blokker = kjoringer(md.replace(/^---\n[\s\S]*?\n---/, ''), false);
        // Kode som kjøres, får syntaksen sjekket av selve kjøringen. Resten får en egen sjekk.
        const kjores = (k: Kjoring) => k.utskrift !== undefined && kanKjores(k) && !/\b(input|prompt)\(/.test(k.kode);
        await Promise.all([
            ...blokker.map(async (k) => {
                if (!kjores(k)) return sjekkSyntaks(k.sprak, k.kode);
                expect.soft(rydd(await kjor(k.sprak, k.kode)), k.kode).toBe(rydd(k.utskrift!));
            }),
            ...(topp(md).quiz ?? []).filter((s: { type: string }) => s.type === 'utskrift').map(async (s: { kode: { sprak: 'js' | 'python'; tekst: string }; svar: string[] }) => {
                expect.soft(rydd(await kjor(s.kode.sprak, s.kode.tekst)), s.kode.tekst).toBe(rydd(s.svar[0]));
            }),
        ]);
    });
}

// Eksemplene i boksene som åpnes når et ord trykkes på (B101), kjøres på samme måte.
type Utskrift = string | { js?: string; python?: string };
interface MedEksempel {
    id: string;
    eksempel?: { js?: string; python?: string };
    utskrift?: Utskrift;
}

for (const fil of ['kodeord.yaml', 'begreper.yaml']) {
    const liste: MedEksempel[] = parse(readFileSync(join(process.cwd(), 'src', 'data', fil), 'utf-8'));
    for (const o of liste.filter((x) => x.eksempel)) {
        test(`eksemplet på «${o.id}» i ${fil} kjører og gir utskriften som står der`, async () => {
            test.skip(test.info().project.name !== 'pc', 'Kjøres bare én gang');
            for (const sprak of ['js', 'python'] as const) {
                const kode = o.eksempel?.[sprak];
                if (!kode) continue;
                const forventet = typeof o.utskrift === 'string' ? o.utskrift : o.utskrift?.[sprak];
                const resultat = await kjor(sprak, kode);
                if (forventet !== undefined) expect(rydd(resultat), `${o.id} (${sprak})`).toBe(rydd(forventet));
            }
        });
    }
}

test('interne lenker i innholdet går til sider som finnes', () => {
    test.skip(test.info().project.name !== 'pc', 'Kjøres bare én gang');
    for (const fil of [...alleFiler(rot), ...alleFiler(tekstRot)]) {
        for (const [, sti] of readFileSync(fil, 'utf-8').matchAll(/\]\((?!https?:|#)([^)]+)\)/g)) {
            expect.soft(sti, relative(process.cwd(), fil)).toMatch(/^\.\.\/\.\.\/[a-z-]+\/[a-z-]+\/$/);
            expect.soft(alleFiler(tekstRot).map((f) => relative(tekstRot, f).replace(/\\/g, '/')), `${relative(process.cwd(), fil)}: ${sti}`).toContain(sti.replace(/^\.\.\/\.\.\//, '').replace(/\/$/, '.md'));
        }
    }
});

// Tagger uten slutt-tagg i HTML, og former i SVG som lukkes med />.
const utenSlutt = new Set(['area', 'base', 'br', 'col', 'hr', 'img', 'input', 'link', 'meta', 'source', 'wbr']);

/** Gir den første feilen i taggene, eller tom tekst når alle er lukket i riktig rekkefølge. */
function taggfeil(html: string): string {
    const apne: string[] = [];
    for (const [, slutt, navn, lukket] of html.replace(/<!--[\s\S]*?-->|<!DOCTYPE[^>]*>/gi, '').matchAll(/<(\/?)([a-zA-Z][\w-]*)(?:"[^"]*"|[^>"])*?(\/?)>/g)) {
        if (slutt) {
            const forrige = apne.pop();
            if (forrige !== navn) return `</${navn}> lukker <${forrige ?? 'ingenting'}>`;
        } else if (!lukket && !utenSlutt.has(navn)) apne.push(navn);
    }
    return apne.length > 0 ? `<${apne.at(-1)}> er ikke lukket` : '';
}

test('HTML- og CSS-koden i innholdet har riktige tagger og klammer', () => {
    test.skip(test.info().project.name !== 'pc', 'Kjøres bare én gang');
    for (const fil of [...alleFiler(rot), ...alleFiler(tekstRot)]) {
        const sti = relative(process.cwd(), fil);
        for (const [, sprak, kode] of readFileSync(fil, 'utf-8').replace(/\r\n/g, '\n').matchAll(/```(html|css)\n([\s\S]*?)```/g)) {
            if (sprak === 'html') expect.soft(taggfeil(kode), `${sti}\n${kode}`).toBe('');
            else expect.soft(kode.split('{').length, `${sti}\n${kode}`).toBe(kode.split('}').length);
            expect.soft(kode, sti).not.toMatch(/!important|<strong|<b>/);
        }
    }
});

test('kodevelgeren oversetter aldri faste ord i HTML og CSS', async ({ page }) => {
    test.skip(test.info().project.name !== 'pc', 'Kjøres bare én gang');
    await page.goto('emner/representasjon/bilder/');
    const kode = page.locator('pre[data-language="html"]').first();
    await expect(kode).toContainText('width="300"');
    await expect(kode.locator('.kodenavn')).toHaveCount(0);
});

test('flervalgsspørsmålene har fire svar', () => {
    test.skip(test.info().project.name !== 'pc', 'Kjøres bare én gang');
    // Et komma i et svar uten hermetegn deler svaret i to i YAML.
    for (const fil of alleFiler(tekstRot)) {
        for (const s of topp(readFileSync(fil, 'utf-8').replace(/\r\n/g, '\n')).quiz ?? []) {
            if (s.type === 'flervalg') expect.soft(s.valg, `${relative(tekstRot, fil)}: ${s.tekst}`).toHaveLength(4);
        }
    }
});
