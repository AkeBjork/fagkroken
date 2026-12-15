// Utseende og navigasjon (iterasjon 3): lys og mørk modus (B69), skrift (B73),
// brødsmulesti og forrige/neste (B68), merket for innhold som ikke er kvalitetssikret (B15).
import { expect, test } from '@playwright/test';
import { godkjenteBegreper } from './hjelp';

const underemne = 'emner/lokker/while-lokker/';

test('lys eller mørk følger maskinen, og valget i menyen huskes', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto(underemne);
    const bakgrunn = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(await bakgrunn()).not.toBe('rgb(255, 255, 255)');

    await page.getByRole('button', { name: 'Meny' }).click();
    await page.getByRole('radio', { name: 'Lys', exact: true }).check();
    expect(await bakgrunn()).toBe('rgb(255, 255, 255)');

    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-tema', 'lys');
    expect(await bakgrunn()).toBe('rgb(255, 255, 255)');

    await page.getByRole('button', { name: 'Meny' }).click();
    await page.getByRole('group', { name: 'Lys eller mørk' }).getByRole('radio', { name: 'Som på maskinen' }).check();
    await expect(page.locator('html')).not.toHaveAttribute('data-tema');
});

test('skriften kan byttes i menyen og huskes', async ({ page }) => {
    await page.goto(underemne);
    const skrift = () => page.evaluate(() => getComputedStyle(document.body).fontFamily);
    expect(await skrift()).toContain('Atkinson');
    await page.getByRole('button', { name: 'Meny' }).click();
    await page.getByRole('radio', { name: 'Lexend' }).check();
    expect(await skrift()).toContain('Lexend');
    await page.reload();
    expect(await skrift()).toContain('Lexend');
});

test('skriften i koden kan byttes i menyen og huskes', async ({ page }) => {
    await page.goto(underemne);
    const skrift = () => page.evaluate(() => getComputedStyle(document.querySelector('pre')!).fontFamily);
    expect(await skrift()).toContain('JetBrains Mono');
    await page.getByRole('button', { name: 'Meny' }).click();
    await page.getByRole('radio', { name: 'Cascadia Mono' }).check();
    expect(await skrift()).toContain('Cascadia Mono');
    await page.reload();
    expect(await skrift()).toContain('Cascadia Mono');
});

test('bevegelse er middels som standard, og rolig når maskinen ber om mindre bevegelse', async ({ page }) => {
    await page.goto(underemne);
    await expect(page.locator('html')).toHaveAttribute('data-bevegelse', 'b');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-bevegelse', 'a');
});

test('eget valg av bevegelse gjelder foran maskinen og huskes', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(underemne);
    await page.getByRole('button', { name: 'Meny' }).click();
    await page.getByRole('radio', { name: 'Livlig' }).check();
    await expect(page.locator('html')).toHaveAttribute('data-bevegelse', 'c');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-bevegelse', 'c');
    await page.getByRole('button', { name: 'Meny' }).click();
    await page.getByRole('group', { name: 'Bevegelse og respons' }).getByRole('radio', { name: 'Som på maskinen' }).check();
    await expect(page.locator('html')).toHaveAttribute('data-bevegelse', 'a');
});

test('lyd kan slås på i menyen og huskes', async ({ page }) => {
    await page.goto(underemne);
    await page.getByRole('button', { name: 'Meny' }).click();
    const lyd = page.getByRole('checkbox', { name: 'Lyd ved riktig og feil svar' });
    await expect(lyd).not.toBeChecked();
    await lyd.check();
    await page.reload();
    await page.getByRole('button', { name: 'Meny' }).click();
    await expect(page.getByRole('checkbox', { name: 'Lyd ved riktig og feil svar' })).toBeChecked();
});

test('brødsmulestien viser veien tilbake', async ({ page }) => {
    await page.goto(underemne);
    const sti = page.getByRole('navigation', { name: 'Brødsmulesti' });
    await expect(sti.getByRole('link', { name: 'Emner' })).toBeVisible();
    await expect(sti.getByRole('link', { name: 'Løkker' })).toBeVisible();
    await expect(sti.locator('[aria-current="page"]')).toHaveText('while-løkker');
    await sti.getByRole('link', { name: 'Løkker' }).click();
    await expect(page).toHaveURL(/emner\/lokker\/$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Løkker');
});

test('forrige og neste går mellom underemnene fra første og siste steg (B133)', async ({ page }) => {
    await page.goto(underemne);
    const bla = () => page.getByRole('navigation', { name: 'Forrige og neste' });
    await bla().getByRole('link', { name: /Forrige underemne.*for-løkker/ }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('for-løkker');
    await page.goto('emner/lokker/for-lokker/test/');
    await bla().getByRole('link', { name: /Neste underemne.*while-løkker/ }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('while-løkker');
});

test('margen viser bare stien dit du er: emnene, emnet, underemnet og stegene (B139)', async ({ page }, info) => {
    test.skip(info.project.name === 'mobil', 'Stien i margen vises bare på PC (F7).');
    await page.goto(underemne);
    const marg = page.getByRole('navigation', { name: 'Du er her' });
    await expect(marg.getByRole('link')).toHaveText(['Emner', 'Løkker', 'while-løkker', 'Forklaring', 'Øvingsoppgaver', 'Test deg selv']);
    await expect(marg.locator('[aria-current="true"]')).toHaveText('while-løkker');
    await expect(marg.locator('[aria-current="page"]')).toHaveText('Forklaring');
});

test('begrepene står i en lukket boks under stegene, og bare godkjente begreper fra teksten er med (B134)', async ({ page }) => {
    await page.goto(underemne);
    const notater = page.getByRole('region', { name: /Begreper/ });
    if ((await notater.count()) === 0) return; // Ingen godkjente begreper i teksten ennå.
    const liste = notater.locator('dl');
    await expect(liste).toBeHidden();
    await notater.locator('summary').click();
    await expect(liste).toBeVisible();
    const iMargen = await notater.locator('dt').allTextContents();
    await expect(notater.locator('summary')).toContainText(`(${iMargen.length})`);
    for (const b of iMargen) expect(godkjenteBegreper()).toContain(b);
});

test('innhold som ikke er kvalitetssikret, er merket med tekst', async ({ page }) => {
    // Lekeplassen er alltid merket. Underemnene er merket bare så lenge læreren ikke har godkjent dem (B105).
    await page.goto('lekeplass/');
    await expect(page.locator('.utkast').first()).toContainText('Ikke kvalitetssikret');
});

test('hopp til innholdet er første lenke og flytter fokus', async ({ page, browserName }) => {
    test.skip(test.info().project.name === 'mobil', 'Tastatur testes på PC');
    await page.goto(underemne);
    await page.keyboard.press('Tab');
    const hopp = page.getByRole('link', { name: 'Hopp til innholdet' });
    await expect(hopp).toBeFocused();
    await hopp.press('Enter');
    await expect(page.locator('main')).toBeFocused();
});

test('JavaScript og Python står side om side på PC når begge fag vises, uten at koden kuttes (B135)', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('emner/lokker/for-lokker/');
    const [js, py] = await page.locator('main .sprakpar').first().locator(':scope > .sprakdel').all();
    const [a, b] = [await js.boundingBox(), await py.boundingBox()];
    expect(Math.abs(a!.y - b!.y)).toBeLessThan(2);
    expect(b!.x).toBeGreaterThan(a!.x + a!.width);
    for (const sti of ['emner/lokker/for-lokker/', 'emner/lokker/for-lokker/oppgaver/', 'emner/lokker/while-lokker/oppgaver/']) {
        await page.goto(sti);
        await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)));
        const kuttet = await page.locator('main .sprakpar pre').evaluateAll((pre) => pre.filter((e) => e.scrollWidth > e.clientWidth + 1).length);
        expect(kuttet, sti).toBe(0);
    }
});

test('på mobil står JavaScript og Python under hverandre (B135)', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('emner/lokker/for-lokker/');
    const [js, py] = await page.locator('main .sprakpar').first().locator(':scope > .sprakdel').all();
    expect((await py.boundingBox())!.y).toBeGreaterThan((await js.boundingBox())!.y + 50);
});

test('begrepsboksen står under stegene på alle tre stegene', async ({ page }) => {
    for (const sti of ['emner/lokker/for-lokker/', 'emner/lokker/for-lokker/oppgaver/', 'emner/lokker/for-lokker/test/']) {
        await page.goto(sti);
        const boks = page.getByRole('region', { name: /Begreper/ });
        await expect(boks).toHaveCount(1);
        // Boksen står etter stegraden.
        expect(await boks.evaluate((e) => e.previousElementSibling?.classList.contains('stegrad'))).toBe(true);
    }
});
