// Lekeplassen (B62b–d): quiz, flippkort, varianter og lyd. Siden er ikke i menyen.
import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.beforeEach(async ({ page }) => {
    await page.goto('lekeplass/');
});

test('lekeplassen er ikke i menyen', async ({ page }) => {
    await page.getByRole('button', { name: 'Meny' }).click();
    await expect(page.getByRole('navigation', { name: 'Hovedmeny' }).getByRole('link', { name: /Lekeplass/ })).toHaveCount(0);
});

test('quizen sier fra om riktig og feil svar med tekst', async ({ page }) => {
    const forste = page.locator('form.quiz').first();
    await forste.getByRole('radio', { name: '8' }).check();
    await forste.getByRole('button', { name: 'Sjekk svaret' }).click();
    await expect(forste.locator('.quiz-svar')).toContainText('Ikke helt.');
    await forste.getByRole('button', { name: 'Prøv igjen' }).click();
    await forste.getByRole('radio', { name: '16' }).check();
    await forste.getByRole('button', { name: 'Sjekk svaret' }).click();
    await expect(forste.locator('.quiz-svar')).toContainText('Riktig!');
});

test('quizen ber om et svar før den sjekker', async ({ page }) => {
    const forste = page.locator('form.quiz').first();
    await forste.getByRole('button', { name: 'Sjekk svaret' }).click();
    await expect(forste.locator('.quiz-svar')).toContainText('Velg et svar først.');
});

test('flippkortet snus og går videre til neste kort', async ({ page }) => {
    // Antallet kort avhenger av hvor mange begreper læreren har godkjent (B91, B105).
    const kort = page.locator('.flippkort');
    const teller = kort.locator('.flippkort-teller');
    await expect(teller).toHaveText(/^Kort 1 av \d+$/);
    const antall = Number((await teller.textContent())!.match(/av (\d+)/)![1]);
    await kort.locator('.flippkort-kort').click();
    await expect(kort.locator('.flippkort-bakside')).not.toHaveAttribute('aria-hidden');
    await kort.getByRole('button', { name: 'Kunne det' }).click();
    for (let i = 1; i < antall; i++) {
        await expect(teller).toHaveText(`Kort ${i + 1} av ${antall}`);
        await kort.locator('.flippkort-kort').click();
        await kort.getByRole('button', { name: 'Må øve mer' }).click();
    }
    await expect(kort.locator('.flippkort-ferdig')).toContainText(`Du kunne 1 av ${antall}`);
});

test('variantvalget på lekeplassen gjelder hele siden, og lyden er av til eleven slår den på', async ({ page }) => {
    const lyd = page.getByRole('checkbox', { name: 'Lyd ved riktig og feil svar' }).first();
    await expect(lyd).not.toBeChecked();
    await page.getByRole('radio', { name: /C: Livlig/ }).check();
    await expect(page.locator('html')).toHaveAttribute('data-bevegelse', 'c');
    await page.goto('emner/lokker/while-lokker/');
    await expect(page.locator('html')).toHaveAttribute('data-bevegelse', 'c');
    await page.getByRole('button', { name: 'Meny' }).click();
    await expect(page.getByRole('radio', { name: 'Livlig' })).toBeChecked();
});

for (const tema of ['light', 'dark'] as const) {
    test(`riktig og feil svar og snudd kort har ingen brudd på WCAG (${tema})`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: tema });
        await page.goto('lekeplass/');
        const q = page.locator('form.quiz');
        await q.nth(0).getByRole('radio', { name: '8' }).check();
        await q.nth(0).getByRole('button', { name: 'Sjekk svaret' }).click();
        await q.nth(1).getByRole('radio', { name: '-1' }).check();
        await q.nth(1).getByRole('button', { name: 'Sjekk svaret' }).click();
        await page.locator('.flippkort-kort').click();
        const resultat = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
            .analyze();
        expect(resultat.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.length})`)).toEqual([]);
    });
}
