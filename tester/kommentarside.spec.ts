// Den lokale siden med kommentarer ved avsnittene (B157). Kjøres mot en egen port og en egen mappe,
// så lærerens kommentarer og godkjenninger aldri røres. Ingenting godkjennes i testene.
import { expect, test } from '@playwright/test';
import { spawn, type ChildProcess } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const port = 4331;
const adresse = `http://127.0.0.1:${port}`;
let server: ChildProcess;
let mappe: string;

test.describe.configure({ mode: 'serial' });
test.skip(() => test.info().project.name !== 'pc', 'Verktøyet testes på PC');

test.beforeAll(async () => {
    if (test.info().project.name !== 'pc') return;
    mappe = mkdtempSync(join(tmpdir(), 'fagkroken-lokal-'));
    server = spawn(process.execPath, ['verktoy/godkjenn.mjs'], {
        env: { ...process.env, FAGKROKEN_PORT: String(port), FAGKROKEN_LOKAL: mappe, FAGKROKEN_SIDE: 'dist' },
    });
    await new Promise<void>((ok, feil) => {
        server.stdout!.on('data', (d) => String(d).includes('kjører på') && ok());
        server.on('exit', () => feil(new Error('Verktøyet startet ikke')));
    });
});

test.afterAll(() => {
    server?.kill();
    if (mappe) rmSync(mappe, { recursive: true, force: true });
});

test('en kommentar ved et avsnitt lagres og står der når siden lastes på nytt', async ({ page }) => {
    await page.goto(`${adresse}/fagkroken/emner/lokker/while-lokker/`);
    await page.getByRole('button', { name: /^Kommenter: En while-løkke gjentar/ }).click();
    await page.getByLabel('Kommentar (bare lokalt)').fill('Prøve på kommentar');
    await page.getByRole('button', { name: 'Lagre og lukk' }).click();
    await expect(page.getByRole('button', { name: /^Endre kommentaren: En while/ })).toBeVisible();

    const lagret = JSON.parse(readFileSync(join(mappe, 'avsnitt.json'), 'utf-8'));
    expect(lagret).toHaveLength(1);
    expect(lagret[0]).toMatchObject({ nokkel: 'tekst/lokker/while-lokker', kommentar: 'Prøve på kommentar' });

    await page.reload();
    await page.getByRole('button', { name: /^Endre kommentaren: En while/ }).click();
    await expect(page.getByLabel('Kommentar (bare lokalt)')).toHaveValue('Prøve på kommentar');
});

test('oppgaver, quiz og begreper får sin egen del å godkjenne', async ({ page }) => {
    for (const [sti, antall] of [['emner/lokker/while-lokker/oppgaver/', 3], ['emner/lokker/while-lokker/test/', 1]] as const) {
        await page.goto(`${adresse}/fagkroken/${sti}`);
        await page.locator('.ks-panel > summary').click();
        await expect(page.locator('.ks-del').getByRole('button', { name: 'Godkjent', exact: true })).toHaveCount(antall);
    }
});

test('godkjenning avvises når innholdet er endret, og fra andre nettsider', async ({ request }) => {
    const data = { nokkel: 'tekst/lokker/while-lokker', godkjent: true, sett: 'noe annet' };
    const for_ = readFileSync('src/data/godkjenninger.json', 'utf-8');
    expect((await request.post(`${adresse}/lagre`, { data, headers: { Origin: adresse } })).status()).toBe(400);
    expect((await request.post(`${adresse}/avsnitt`, { data, headers: { Origin: 'https://example.com' } })).status()).toBe(403);
    expect((await request.get(`${adresse}/fagkroken/..%2f..%2fpackage.json`)).status()).toBe(403);
    expect(readFileSync('src/data/godkjenninger.json', 'utf-8')).toBe(for_);
});

test('kommentarlaget er ikke med i siden som publiseres', () => {
    const html = readdirSync('dist', { recursive: true, encoding: 'utf-8' }).filter((f) => f.endsWith('.html'));
    expect(html.length).toBeGreaterThan(0);
    for (const f of html) expect(readFileSync(join('dist', f), 'utf-8')).not.toContain('paa-siden');
});
