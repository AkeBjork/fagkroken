// Promptbyggeren (B81, B113-B116).
import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const prompt = (page: import('@playwright/test').Page) => page.getByLabel('Prompten din');

test('promptbyggeren finnes i hovedmenyen', async ({ page }) => {
    await page.goto('emner/');
    await page.getByRole('button', { name: 'Meny' }).click();
    await page.getByRole('navigation', { name: 'Hovedmeny' }).getByRole('link', { name: 'KI-hjelp' }).click();
    await expect(page).toHaveURL(/\/ki-hjelp\/$/);
});

test('prompten bygges av valgene, med klassereglene for faget', async ({ page }) => {
    await page.goto('ki-hjelp/');
    await expect(prompt(page)).toHaveValue(/faget Informasjonsteknologi 1/);
    await expect(prompt(page)).toHaveValue(/Jeg øver til prøve/);
    await expect(prompt(page)).toHaveValue(/Ikke gi meg svaret eller ferdig kode/);
    await expect(prompt(page)).toHaveValue(/let eller const/);
    await expect(prompt(page)).toHaveValue(/Her er oppgaven:$/);

    await page.getByRole('radio', { name: /Informasjonsteknologi 2/ }).check();
    await expect(prompt(page)).toHaveValue(/Programmeringsspråket er Python/);
    await expect(prompt(page)).toHaveValue(/Type hints/);
    await expect(prompt(page)).not.toHaveValue(/let eller const/);

    await page.getByLabel('Emne', { exact: true }).selectOption({ label: 'Løkker' });
    await page.getByLabel('Underemne').selectOption({ label: 'while-løkker' });
    await expect(prompt(page)).toHaveValue(/Emnet er: Løkker, while-løkker\./);

    await page.getByRole('radio', { name: /Utfordring/ }).check();
    await expect(prompt(page)).toHaveValue(/Jeg vil strekke meg/);
});

test('ved tilbakemelding på egen kode slutter prompten med «Her er koden min:» (B115)', async ({ page }) => {
    await page.goto('ki-hjelp/');
    await page.getByRole('radio', { name: /Tilbakemelding på egen kode/ }).check();
    await expect(prompt(page)).toHaveValue(/Her er koden min:$/);
    await expect(page.locator('#ki-elev')).toContainText('Fagkroken ser aldri koden din');
});

test('snarveien fra underemnet velger emne og underemne (B113)', async ({ page }) => {
    await page.goto('emner/lokker/for-lokker/oppgaver/');
    await page.getByRole('link', { name: 'Få hjelp av KI med dette underemnet' }).click();
    await expect(page.getByLabel('Emne', { exact: true })).toHaveValue('lokker');
    await expect(page.getByLabel('Underemne')).toHaveValue('for-lokker');
    await expect(prompt(page)).toHaveValue(/Emnet er: Løkker, for-løkker\./);
});

test('kodevelgeren og fagvelgeren styrer prompten', async ({ page }) => {
    await page.addInitScript(() => {
        localStorage.setItem('fagkroken-kodestil', 'nb-snake');
        localStorage.setItem('fagkroken-skjulte-fag', '["it1"]');
    });
    await page.goto('ki-hjelp/');
    await expect(page.getByRole('radio', { name: /Informasjonsteknologi 2/ })).toBeChecked();
    await expect(prompt(page)).toHaveValue(/norske navn og snake_case/);
});

test('prompten kan kopieres', async ({ page, context, browserName }) => {
    test.skip(browserName !== 'chromium', 'Utklippstavlen testes i Chromium');
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('ki-hjelp/');
    await page.getByRole('button', { name: 'Kopier prompten' }).click();
    await expect(page.locator('.ki-status')).toHaveText('Prompten er kopiert');
    const kopiert = await page.evaluate(() => navigator.clipboard.readText());
    expect(kopiert.replace(/\r\n/g, '\n')).toBe(await prompt(page).inputValue());
});

test('teoriemner uten kode får verken programmeringsspråk eller klasseregler (B117)', async ({ page }) => {
    await page.goto('ki-hjelp/');
    await page.getByLabel('Emne', { exact: true }).selectOption({ label: 'Datamaskiner og nettverk' });
    await expect(prompt(page)).toHaveValue(/Emnet er teori, uten programmering/);
    await expect(prompt(page)).not.toHaveValue(/Programmeringsspråket/);
    await expect(prompt(page)).not.toHaveValue(/Klasseregler/);
    await page.getByLabel('Emne', { exact: true }).selectOption({ label: 'Løkker' });
    await expect(prompt(page)).toHaveValue(/Klasseregler for koden/);
});

test('prompten ber om vennlig tone og små oppgaver når eleven øver til prøve', async ({ page }) => {
    await page.goto('ki-hjelp/');
    await page.getByRole('radio', { name: /Øve til prøve/ }).check();
    await expect(prompt(page)).toHaveValue(/Ikke trekk for småfeil/);
    await expect(prompt(page)).toHaveValue(/høyst to deloppgaver/);
    await expect(prompt(page)).toHaveValue(/gi meg en ny sjanse uten å trekke/);
});

test('siden sier hva eleven kan forvente av KI', async ({ page }) => {
    await page.goto('ki-hjelp/');
    const forvent = page.getByRole('region', { name: 'Dette kan du forvente' });
    await expect(forvent).toContainText('KI-en kan ta feil');
    await expect(forvent).toContainText('kommer på en prøve');
});

test('siden minner om personvern og eksamen', async ({ page }) => {
    await page.goto('ki-hjelp/');
    await expect(page.locator('.ki-info')).toContainText('personopplysninger');
    await expect(page.locator('.ki-info')).toContainText('KI er ikke lov på eksamen');
});

for (const tema of ['light', 'dark'] as const) {
    test(`promptbyggeren har ingen brudd på WCAG (${tema})`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: tema });
        await page.goto('ki-hjelp/');
        await page.getByLabel('Emne', { exact: true }).selectOption({ label: 'Løkker' });
        await page.getByRole('radio', { name: /Tilbakemelding på egen kode/ }).check();
        const resultat = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
        expect(resultat.violations).toEqual([]);
    });
}
