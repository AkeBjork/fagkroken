// Går gjennom alle forklaringene og øvingsoppgavene, på mobil og PC:
// ingen sidelengs rulling, ingen ødelagte tegninger og ingen feil i axe-core.
import { AxeBuilder } from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

const rot = join(process.cwd(), 'src', 'content', 'underemner');

const undersider = readdirSync(rot).flatMap((emne) => readdirSync(join(rot, emne)).map((fil) => `emner/${emne}/${fil.replace('.md', '')}/`));

test.describe.configure({ mode: 'parallel' });

for (const underside of undersider) {
    for (const steg of ['', 'oppgaver/']) {
        const sti = underside + steg;
        test(`${sti} er hel og tilgjengelig`, async ({ page }) => {
            // 360 piksler er den smaleste vanlige mobilen. Skriften er litt bredere på GitHub (Linux) enn på Windows,
            // så her kreves 12 piksler ekstra plass. Da oppdages feilen før opplasting.
            if (test.info().project.name === 'mobil') await page.setViewportSize({ width: process.env.CI ? 360 : 348, height: 800 });
            const svar = await page.goto(sti);
            expect(svar?.status()).toBe(200);
            // Løsningene er lukket til vanlig, men skal også få plass.
            await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)));
            const funn = await page.evaluate(() => ({
                bredde: document.documentElement.scrollWidth - document.documentElement.clientWidth,
                // Flere elementer enn <svg> betyr at nettleseren har måttet avslutte tegningen for tidlig.
                diagrammer: [...document.querySelectorAll('.diagram')].filter((d) => d.children.length !== 1).length,
            }));
            expect.soft(funn.bredde, 'Siden ruller sidelengs').toBeLessThanOrEqual(0);
            expect.soft(funn.diagrammer, 'Ødelagt tegning').toBe(0);
            const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
            expect.soft(axe.violations.map((v) => `${v.id}: ${v.nodes[0].html.slice(0, 150)}`)).toEqual([]);
        });
    }
}
