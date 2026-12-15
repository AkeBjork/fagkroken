// Kodevelgeren (B20, B24, B27), kopiering (B26), fagvelgeren (B23) og menyen.
import { expect, test } from '@playwright/test';

const whileSide = 'emner/lokker/while-lokker/';

test('kodevelgeren viser norsk camelCase som standard (B138)', async ({ page }) => {
    await page.goto(whileSide);
    await expect(page.locator('pre').first()).toContainText('let teller = 0;', { useInnerText: true });
    await expect(page.locator('.kodestil').first()).toContainText('Norske navn · camelCase', { useInnerText: true });
});

test('kodevelgeren bytter navn i koden og i teksten, og husker valget', async ({ page }) => {
    await page.goto(whileSide);
    await page.locator('.kodestil-endre').first().click();
    await page.getByRole('radio', { name: 'Norske navn' }).first().check();
    await page.getByRole('radio', { name: 'snake_case' }).first().check();

    await expect(page.locator('pre').first()).toContainText('let teller = 0;', { useInnerText: true });
    await expect(page.locator('pre').nth(1)).toContainText('teller = 0', { useInnerText: true });
    await expect(page.locator('main p code').filter({ hasText: 'teller' })).toHaveCount(1);
    await expect(page.locator('.kodestil').nth(1)).toContainText('Norske navn · snake_case', { useInnerText: true });

    // Valget huskes på neste side. Koden i quizen brukes, fordi forklaringen ikke har navn som byttes.
    await page.goto('emner/lokker/for-lokker/test/');
    await expect(page.locator('.quiz-boks pre').first()).toContainText('let totalt_belop = 0;', { useInnerText: true });
});

test('kopier tar med valgt variant uten linjenummer', async ({ page, context, browserName }) => {
    test.skip(browserName !== 'chromium', 'Utklippstavlen testes bare i Chromium');
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto(whileSide);
    await page.getByRole('button', { name: 'Kopier' }).nth(1).click();
    await expect(page.getByRole('button', { name: 'Kopiert' })).toBeVisible();
    // Windows gjør linjeskift om til \r\n på utklippstavlen. Det er normalt.
    const kopiert = (await page.evaluate(() => navigator.clipboard.readText())).replace(/\r\n/g, '\n');
    expect(kopiert).toBe(
        '# Teller fra 0 til 2\n' +
            'teller = 0\n' +
            'while teller < 3:\n' +
            '    print(f"Runde {teller}")\n' +
            '    teller += 1',
    );
});

test('utskrift har ikke linjenummer eller kopieringsknapp', async ({ page }) => {
    await page.goto(whileSide);
    // Bare selve teksten: oppgavene og quizen har egne kodeblokker.
    const iTeksten = page.locator(':not(.oppgaver *):not(.quiz-boks *)');
    const utskrift = page.locator('pre[data-language="text"]').and(iTeksten);
    await expect(utskrift).toHaveCount(2);
    await expect(utskrift.locator('.linjenummer')).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Kopier' }).and(iTeksten)).toHaveCount(6);
});

test('menyen åpnes, lukkes med Escape og gir fokus tilbake', async ({ page }) => {
    await page.goto('emner/');
    const knapp = page.getByRole('button', { name: 'Meny' });
    await expect(page.locator('#meny')).toBeHidden();
    await knapp.click();
    await expect(knapp).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#meny')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#meny')).toBeHidden();
    await expect(knapp).toBeFocused();
});

test('fagvelgeren skjuler IT2, låser siste fag og husker valget', async ({ page }) => {
    await page.goto('emner/lokker/for-lokker/');
    await page.getByRole('button', { name: 'Meny' }).click();
    await page.getByRole('checkbox', { name: /IT2/ }).uncheck();

    await expect(page.getByRole('checkbox', { name: /IT1/ })).toBeDisabled();
    // Den første forekomsten er i selve teksten. Oppgavene har sine egne lenger ned.
    await expect(page.getByRole('heading', { name: 'Python' }).first()).toBeHidden();
    await expect(page.locator('.kodeblokk[data-fag="it2"]').first()).toBeHidden();
    await expect(page.locator('.kodeblokk[data-fag="it1"]').first()).toBeVisible();

    await page.goto('emner/');
    await expect(page.getByRole('heading', { name: 'Bare IT2' })).toBeHidden();
    await expect(page.getByRole('heading', { name: 'Bare IT1' })).toBeVisible();
});

test('uten JavaScript vises alt, med engelsk camelCase', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(whileSide);
    await expect(page.locator('pre').first()).toContainText('let counter = 0;', { useInnerText: true });
    await expect(page.getByRole('heading', { name: 'Python' }).first()).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Hovedmeny' }).getByRole('link', { name: 'Emner' })).toBeVisible();
    await context.close();
});

test('velkomsten spør om fag første gang, og kommer ikke igjen etter et valg (B137)', async ({ page }) => {
    await page.goto(whileSide);
    const velkomst = page.getByRole('region', { name: 'Velkommen! Hvilket fag har du?' });
    await expect(velkomst).toBeVisible();
    await velkomst.getByRole('button', { name: /IT1/ }).first().click();
    await expect(page.getByRole('status').filter({ hasText: 'Nå vises bare IT1' })).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('data-skjul-it2', '');
    await page.reload();
    await expect(page.locator('.velkomst')).toBeHidden();
    await expect(page.locator('html')).toHaveAttribute('data-skjul-it2', '');
});

test('«Ikke nå» lukker velkomsten uten å endre fagene (B137)', async ({ page }) => {
    await page.goto(whileSide);
    await page.getByRole('button', { name: 'Ikke nå' }).click();
    await expect(page.locator('.velkomst')).toBeHidden();
    await expect(page.locator('html')).not.toHaveAttribute('data-skjul-it1', '');
    await expect(page.locator('html')).not.toHaveAttribute('data-skjul-it2', '');
    await page.reload();
    await expect(page.locator('.velkomst')).toBeHidden();
});

test('uten JavaScript vises ingen velkomst (B137)', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(whileSide);
    await expect(page.locator('.velkomst')).toBeHidden();
    await context.close();
});
