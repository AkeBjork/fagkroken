// Installeringshjelpen (B151): valg av maskin og søk i feilmeldingene.
import { expect, test } from '@playwright/test';

test('valget av maskin skjuler det andre systemet og huskes', async ({ page }) => {
    await page.goto('installering/');
    await page.getByLabel('Mac', { exact: true }).check();
    await expect(page.getByRole('heading', { name: 'Slik gjør du det på Windows' })).toHaveCount(0);
    await page.reload();
    await expect(page.getByLabel('Mac', { exact: true })).toBeChecked();
    await expect(page.getByRole('heading', { name: 'Slik gjør du det på Mac' }).first()).toBeVisible();
});

test('søket finner en feilmelding og åpner gruppen den står i', async ({ page }) => {
    await page.goto('installering/');
    await page.getByLabel('Vis begge').check();
    await page.getByLabel('Søk i feilmeldingene').fill('scripts is disabled');
    await expect(page.locator('[data-treff]')).toHaveText('1 treff');
    await expect(page.getByText('running scripts is disabled')).toBeVisible();
    await page.getByLabel('Søk i feilmeldingene').fill('finnes ikke i lista');
    await expect(page.locator('[data-treff]')).toContainText('Ingen treff');
});
