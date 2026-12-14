// Godkjenning av innhold (B105): noe er godkjent bare så lenge innholdet er det samme som da læreren godkjente det.
// Krever ingen nettleser.
import { expect, test } from '@playwright/test';
import { alleTing, forskjell, lesGodkjenninger, status } from '../src/lib/godkjenning.mjs';

test.beforeEach(() => {
    test.skip(test.info().project.name !== 'pc', 'Kjøres bare én gang');
});

test('en godkjenning faller bort når innholdet endres', () => {
    const ting = { nokkel: 'begrep/test', type: 'begrep' as const, tittel: 'test', innhold: 'definisjon: A' };
    expect(status(ting, {})).toBe('ny');
    expect(status(ting, { 'begrep/test': { innhold: 'definisjon: A' } })).toBe('godkjent');
    expect(status(ting, { 'begrep/test': { innhold: 'definisjon: A\r\n' } })).toBe('godkjent');
    expect(status(ting, { 'begrep/test': { innhold: 'definisjon: B' } })).toBe('endret');
});

test('forskjellen viser linjer som er tatt bort og lagt til', () => {
    expect(forskjell('a\nb\nc', 'a\nx\nc')).toEqual([
        { type: 'lik', linje: 'a' },
        { type: 'borte', linje: 'b' },
        { type: 'ny', linje: 'x' },
        { type: 'lik', linje: 'c' },
    ]);
});

test('alle godkjenningene peker på noe som finnes', () => {
    const nokler = new Set(alleTing().map((t) => t.nokkel));
    const ukjente = Object.keys(lesGodkjenninger()).filter((n) => !nokler.has(n));
    expect(ukjente, 'Godkjenninger for innhold som ikke finnes lenger').toEqual([]);
});

test('alt som kan godkjennes, har en unik nøkkel', () => {
    const nokler = alleTing().map((t) => t.nokkel);
    expect(new Set(nokler).size).toBe(nokler.length);
});
