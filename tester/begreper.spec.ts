// Begrepslisten (B13, B109-B112).
import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.beforeEach(async ({ page }) => {
    await page.goto('begreper/');
});

test('begrepslisten finnes i hovedmenyen', async ({ page }) => {
    await page.goto('emner/');
    await page.getByRole('button', { name: 'Meny' }).click();
    await page.getByRole('navigation', { name: 'Hovedmeny' }).getByRole('link', { name: 'Fagbegreper' }).click();
    await expect(page).toHaveURL(/\/begreper\/$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Fagbegreper' })).toBeVisible();
});

test('fagbegrepene står alfabetisk, med engelsk term i parentes', async ({ page }) => {
    const navn = await page.locator('#fagbegreper-tittel ~ .bokstavgruppe article h4').allTextContents();
    expect(navn.length).toBeGreaterThan(3);
    expect(navn).toEqual([...navn].sort((a, b) => a.localeCompare(b, 'nb')));
    expect(navn).toContain('løkke (loop)');
});

test('hvert begrep har kilde og lenke til emnet', async ({ page }) => {
    const lokke = page.locator('#begrep-lokke');
    await expect(lokke).toContainText('Kilde: Læreren');
    await expect(lokke.getByRole('link', { name: 'Løkker' })).toHaveAttribute('href', /emner\/lokker\/$/);
});

test('eksemplet er skjult til eleven åpner det', async ({ page }) => {
    const steg = page.locator('#begrep-steg');
    await expect(steg.locator('.begrep-eksempel-innhold')).toBeHidden();
    await steg.getByText('Vis eksempel').click();
    await expect(steg.locator('.begrep-eksempel-innhold')).toBeVisible();
    await expect(steg.locator('.begrep-eksempel-innhold')).toContainText('range(0, 10, 3)');
});

test('søket filtrerer mens eleven skriver, også på engelsk', async ({ page }) => {
    const sok = page.getByLabel('Søk i begrepene');
    await sok.fill('nested');
    await expect(page.locator('#begrep-nostet-lokke')).toBeVisible();
    await expect(page.locator('#begrep-lokke')).toBeHidden();
    await expect(page.locator('.begrep-treff')).toHaveText('1 treff');
    await sok.fill('finnesikke');
    await expect(page.getByText('Ingen begreper passer med søket.')).toBeVisible();
    await sok.fill('');
    await expect(page.locator('#begrep-lokke')).toBeVisible();
});

test('bokstavlenkene går til riktig bokstav', async ({ page }) => {
    await page.getByRole('navigation', { name: 'Bokstaver' }).getByRole('link', { name: 'U', exact: true }).click();
    await expect(page).toHaveURL(/#bokstav-U$/);
    await expect(page.locator('#bokstav-U')).toBeInViewport();
});

test('kodeordene står i en egen del, merket med språk', async ({ page }) => {
    const del = page.locator('.kodeordliste');
    await expect(del.getByRole('heading', { name: 'Kodeord', level: 2 })).toBeVisible();
    await expect(del.locator('#kodeord-range')).toContainText('Språk: Python');
});

test('fagvelgeren skjuler kodeord som bare gjelder det andre faget', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('fagkroken-skjulte-fag', '["it2"]'));
    await page.goto('begreper/');
    await expect(page.locator('#kodeord-range')).toBeHidden();
    await expect(page.locator('#kodeord-repeat')).toBeVisible();
});

for (const tema of ['light', 'dark'] as const) {
    test(`begrepslisten med åpent eksempel har ingen brudd på WCAG (${tema})`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: tema });
        await page.goto('begreper/');
        await page.locator('#begrep-steg').getByText('Vis eksempel').click();
        await page.getByLabel('Søk i begrepene').fill('løkke');
        const resultat = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
        expect(resultat.violations).toEqual([]);
    });
}

test('språkdelen av en definisjon følger fagvelgeren (B108)', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('fagkroken-skjulte-fag', '["it2"]'));
    await page.goto('begreper/');
    const kropp = page.locator('#begrep-lokkekropp .begrep-definisjon');
    await expect(kropp).toContainText('mellom { og }', { useInnerText: true });
    await expect(kropp).not.toContainText('rykket inn', { useInnerText: true });
});

test('nivåfilteret følger faget og viser begreper uten nivå (B141)', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('fagkroken-skjulte-fag', '["it2"]'));
    await page.goto('begreper/');
    await page.getByRole('radio', { name: 'Pensum' }).check();
    await expect(page.locator('#begrep-phishing')).toBeVisible();
    // Datasett er pensum bare i IT2, som er skjult her.
    await expect(page.locator('#begrep-datasett')).toBeHidden();
    await expect(page.locator('#begrep-lokke')).toBeVisible();
    await page.getByRole('radio', { name: 'Bra å vite' }).check();
    await expect(page.locator('#begrep-datasett')).toBeVisible();
    await expect(page.locator('#begrep-phishing')).toBeHidden();
});

test('begrepene kan sorteres etter emne og tilbake (B141)', async ({ page }) => {
    await page.getByRole('radio', { name: 'Etter emne' }).check();
    await expect(page.getByRole('navigation', { name: 'Bokstaver' })).toBeHidden();
    const gruppe = page.getByRole('region', { name: 'Informasjonssikkerhet' });
    await expect(gruppe.locator('#begrep-injection')).toBeVisible();
    await page.getByRole('radio', { name: 'Alfabetisk' }).check();
    await expect(page.getByRole('region', { name: 'I', exact: true }).locator('#begrep-injection')).toBeVisible();
    await expect(gruppe).toBeHidden();
});

test('søket finner det engelske ordet selv om det ikke vises', async ({ page }) => {
    await page.getByLabel('Søk i begrepene').fill('surveillance');
    await expect(page.locator('#begrep-overvakning')).toBeVisible();
    await expect(page.locator('.begrep-treff')).toHaveText('1 treff');
});
