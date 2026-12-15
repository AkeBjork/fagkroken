// Løsningsforslagene virker (B100): hver kodeblokk under «## Løsning» kjøres i Node eller Python,
// og utskriften må være lik utskriftsboksen (```text) som står etter koden.
// Krever ingen nettleser. Python kjøres med -I, så ingen filer fra prosjektet lastes inn ved en feil.
import { expect, test } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import { parse } from 'yaml';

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
function kjoringer(md: string): Kjoring[] {
    const losninger = md.split(/^## /m).filter((del) => /^Løsning/.test(del));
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

const python = process.platform === 'win32' ? 'python' : 'python3';

/** Kjører kode i Node eller Python og gir utskriften. */
function kjor(sprak: 'js' | 'python', kode: string): string {
    const mappe = mkdtempSync(join(tmpdir(), 'fagkroken-'));
    try {
        const kodefil = join(mappe, `kode.${sprak === 'js' ? 'js' : 'py'}`);
        writeFileSync(kodefil, kode);
        return execFileSync(sprak === 'js' ? 'node' : python, sprak === 'js' ? [kodefil] : ['-I', '-X', 'utf8', kodefil], {
            encoding: 'utf-8',
            timeout: 10_000,
            // -I gjør at Python ignorerer PYTHONIOENCODING, så -X utf8 sørger for æøå i utskriften.
            // Uten farger: Playwright setter FORCE_COLOR, og da farger Node tallene i utskriften.
            env: { ...process.env, PYTHONIOENCODING: 'utf-8', FORCE_COLOR: '0', NO_COLOR: '1' },
        });
    } finally {
        rmSync(mappe, { recursive: true, force: true });
    }
}
const rydd = (t: string) => t.replace(/\r\n/g, '\n').replace(/\s+$/, '');

for (const fil of alleFiler(rot)) {
    const navn = relative(rot, fil).replace(/\\/g, '/');
    test(`løsningsforslaget i ${navn} kjører og gir utskriften som står på siden`, () => {
        // Koden er den samme på mobil og PC, så det holder å kjøre den én gang.
        test.skip(test.info().project.name !== 'pc', 'Kjøres bare én gang');
        const liste = kjoringer(readFileSync(fil, 'utf-8'));
        expect(liste.length, 'Fant ingen kode under «## Løsning»').toBeGreaterThan(0);
        liste.forEach((k, i) => {
            const resultat = kjor(k.sprak, k.kode);
            if (k.utskrift !== undefined) {
                expect(rydd(resultat), `Løsning ${i + 1} (${k.sprak})`).toBe(rydd(k.utskrift));
            }
        });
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
        test(`eksemplet på «${o.id}» i ${fil} kjører og gir utskriften som står der`, () => {
            test.skip(test.info().project.name !== 'pc', 'Kjøres bare én gang');
            for (const sprak of ['js', 'python'] as const) {
                const kode = o.eksempel?.[sprak];
                if (!kode) continue;
                const forventet = typeof o.utskrift === 'string' ? o.utskrift : o.utskrift?.[sprak];
                const resultat = kjor(sprak, kode);
                if (forventet !== undefined) expect(rydd(resultat), `${o.id} (${sprak})`).toBe(rydd(forventet));
            }
        });
    }
}
