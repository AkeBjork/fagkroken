// Kjører HTML-, CSS- og JavaScript-eksemplene for nettsider i en ekte nettleser.
// Hvert eksempel lastes, knappene trykkes på og skjemaene sendes. Ingen av delene skal gi feil.
import { expect, test } from '@playwright/test';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { tekstVarianter } from '../src/lib/ordbok';

const innhold = join(process.cwd(), 'src', 'content');
const emner = ['html', 'css', 'universell-utforming', 'interaktive-nettsider', 'personvern'];

function alleFiler(mappe: string): string[] {
    if (!existsSync(mappe)) return [];
    return readdirSync(mappe).flatMap((n) => {
        const sti = join(mappe, n);
        return statSync(sti).isDirectory() ? alleFiler(sti) : sti.endsWith('.md') ? [sti] : [];
    });
}

const blokker = (del: string, sprak: string) => [...del.matchAll(new RegExp('```' + sprak + '\\n([\\s\\S]*?)```', 'g'))].map((m) => m[1]).join('\n');

/** Eksempler som har både HTML og JavaScript i samme del av teksten. */
const eksempler = emner.flatMap((emne) => ['underemner', 'oppgaver'].flatMap((slag) => alleFiler(join(innhold, slag, emne)))).flatMap((fil) =>
    readFileSync(fil, 'utf-8')
        .replace(/\r\n/g, '\n')
        .split(/^## /m)
        .filter((del) => del.includes('```html') && del.includes('```js'))
        .map((del) => ({
            navn: `${relative(innhold, fil).replace(/\\/g, '/')}: ${del.split('\n')[0]}`,
            html: blokker(del, 'html'),
            css: blokker(del, 'css'),
            js: blokker(del, 'js'),
        })),
);

test('det finnes eksempler å prøve', () => expect(eksempler.length).toBeGreaterThan(15));

for (const e of eksempler) {
    test(`virker i nettleseren: ${e.navn}`, async ({ page }) => {
        test.skip(test.info().project.name !== 'pc', 'Kjøres bare én gang');
        const feil: string[] = [];
        page.on('pageerror', (f) => feil.push(f.message));
        // En tom side med egen adresse, slik at localStorage virker. Bilder finnes ikke og svares med 204.
        let runde = 0; // Andre runde bruker norske navn, som i kodevelgeren.
        await page.route('**/*', (r) =>
            r.request().url() === 'http://eksempel.test/'
                ? r.fulfill({ contentType: 'text/html; charset=utf-8', body: `<!DOCTYPE html><html lang="no"><head><style>${e.css}</style></head><body>${e.html}<script>${runde === 0 ? e.js : tekstVarianter(e.js)['nb-snake']}</script></body></html>` })
                : r.fulfill({ status: 204 }),
        );
        for (; runde < 2; runde++) {
            await page.goto('http://eksempel.test/');
            await page.evaluate(() => {
                for (const felt of document.querySelectorAll<HTMLInputElement>('input, textarea')) {
                    if (felt.type === 'checkbox' || felt.type === 'radio') felt.click();
                    else felt.value = felt.type === 'number' ? '4' : felt.type === 'email' ? 'ugle@example.com' : 'Ugle';
                    felt.dispatchEvent(new Event('input', { bubbles: true }));
                    felt.dispatchEvent(new Event('change', { bubbles: true }));
                }
                for (const skjema of document.querySelectorAll('form')) skjema.requestSubmit();
                for (const knapp of document.querySelectorAll<HTMLButtonElement>('button:not([type="submit"])')) knapp.click();
                document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
            });
        }
        expect(feil).toEqual([]);
        // Siden er ikke lastet på nytt av et skjema som mangler preventDefault().
        expect(page.url()).toBe('http://eksempel.test/');
    });
}
