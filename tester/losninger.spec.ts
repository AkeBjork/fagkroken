// Løsningsforslagene virker (B100): hver kodeblokk under «## Løsning» kjøres i Node eller Python,
// og utskriften må være lik utskriftsboksen (```text) som står etter koden.
// Krever ingen nettleser. Python kjøres med -I, så ingen filer fra prosjektet lastes inn ved en feil.
import { expect, test } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';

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
const rydd = (t: string) => t.replace(/\r\n/g, '\n').replace(/\s+$/, '');

for (const fil of alleFiler(rot)) {
    const navn = relative(rot, fil).replace(/\\/g, '/');
    test(`løsningsforslaget i ${navn} kjører og gir utskriften som står på siden`, () => {
        // Koden er den samme på mobil og PC, så det holder å kjøre den én gang.
        test.skip(test.info().project.name !== 'pc', 'Kjøres bare én gang');
        const liste = kjoringer(readFileSync(fil, 'utf-8'));
        expect(liste.length, 'Fant ingen kode under «## Løsning»').toBeGreaterThan(0);
        const mappe = mkdtempSync(join(tmpdir(), 'fagkroken-'));
        try {
            liste.forEach((k, i) => {
                const kodefil = join(mappe, `losning${i}.${k.sprak === 'js' ? 'js' : 'py'}`);
                writeFileSync(kodefil, k.kode);
                const resultat = execFileSync(k.sprak === 'js' ? 'node' : python, k.sprak === 'js' ? [kodefil] : ['-I', kodefil], {
                    encoding: 'utf-8',
                    timeout: 10_000,
                    // Uten farger: Playwright setter FORCE_COLOR, og da farger Node tallene i utskriften.
                    env: { ...process.env, PYTHONIOENCODING: 'utf-8', FORCE_COLOR: '0', NO_COLOR: '1' },
                });
                if (k.utskrift !== undefined) {
                    expect(rydd(resultat), `Løsning ${i + 1} (${k.sprak})`).toBe(rydd(k.utskrift));
                }
            });
        } finally {
            rmSync(mappe, { recursive: true, force: true });
        }
    });
}
