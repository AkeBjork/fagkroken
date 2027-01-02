// Universell utforming (B31): axe-core sjekker WCAG 2.2 AA på et utvalg sider.
// Sjekker også at sidene ikke er søkbare med vilje (B04c, B04d) og at de ikke ruller sidelengs.
import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const sider = ['', 'emner/', 'emner/lokker/', 'emner/lokker/while-lokker/', 'emner/lokker/while-lokker/oppgaver/', 'emner/lokker/while-lokker/test/', 'begreper/', 'ki-hjelp/', 'installering/', 'lekeplass/', 'om/', 'emner/informasjonssikkerhet/injection-og-eval/'];

for (const side of sider) {
    test.describe(`/${side}`, () => {
        test('har ingen brudd på WCAG 2.2 AA', async ({ page }) => {
            await page.goto(side);
            const resultat = await new AxeBuilder({ page })
                .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
                .analyze();
            expect(resultat.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.length})`)).toEqual([]);
        });

        test('har ingen brudd med menyen åpen', async ({ page }) => {
            await page.goto(side);
            await page.getByRole('button', { name: 'Meny' }).click();
            const resultat = await new AxeBuilder({ page })
                .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
                .analyze();
            expect(resultat.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.length})`)).toEqual([]);
        });

        test('har ingen brudd i mørk modus', async ({ page }) => {
            await page.emulateMedia({ colorScheme: 'dark' });
            await page.goto(side);
            const resultat = await new AxeBuilder({ page })
                .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
                .analyze();
            expect(resultat.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.length})`)).toEqual([]);
        });

        test('er ikke søkbar, er på norsk og ruller ikke sidelengs', async ({ page }) => {
            await page.goto(side);
            await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
            await expect(page.locator('meta[name="description"]')).toHaveCount(0);
            await expect(page.locator('html')).toHaveAttribute('lang', 'nb');
            const ruller = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
            expect(ruller).toBe(false);
        });
    });
}
