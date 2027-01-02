// Quiz og flippkort på emnesidene og underemnene (B86, B88-B92).
import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { forsteUlikeLinje, rett } from '../src/lib/retting';
import { readdirSync } from 'node:fs';
import { godkjenteBegreper } from './hjelp';

const forSide = 'emner/lokker/for-lokker/';
const whileSide = 'emner/lokker/while-lokker/';
const emneSide = 'emner/lokker/';
// Steg-sidene i et underemne (B133).
const forOppgaver = `${forSide}oppgaver/`;
const forTest = `${forSide}test/`;
const whileOppgaver = `${whileSide}oppgaver/`;
const whileTest = `${whileSide}test/`;

test.describe('rettingen', () => {
    test('tilgivende godtar anførselstegn, store og små bokstaver og mellomrom, med merknad', () => {
        expect(rett('"10"', ['10'], 'tilgivende')).toEqual({ riktig: true, merknader: ['anforselstegn'], nesten: false });
        expect(rett('While', ['while'], 'tilgivende').merknader).toEqual(['store-sma']);
        expect(rett('Tallet  ble 27', ['Tallet ble 27'], 'tilgivende').merknader).toEqual(['mellomrom']);
        expect(rett('Runde 1 \r\nRunde 2\nRunde 3\n', ['Runde 1\nRunde 2\nRunde 3'], 'tilgivende').riktig).toBe(true);
    });

    test('nøyaktig krever like tegn, men sier fra når svaret nesten er riktig', () => {
        expect(rett('"10"', ['10'], 'noyaktig')).toEqual({ riktig: false, merknader: [], nesten: true });
        expect(rett('10', ['10'], 'noyaktig').riktig).toBe(true);
        expect(rett('11', ['10'], 'noyaktig').nesten).toBe(false);
    });

    test('x = x + 1 og x += 1 godtas begge, også med nøyaktig retting (B96)', () => {
        expect(rett('totalAmount = totalAmount + number', ['totalAmount += number'], 'noyaktig').riktig).toBe(true);
        expect(rett('number += 1', ['number = number + 1'], 'noyaktig').riktig).toBe(true);
        expect(rett('number -= 3;', ['number = number - 3;'], 'tilgivende').riktig).toBe(true);
        expect(rett('number = total + 1', ['number += 1'], 'tilgivende').riktig).toBe(false);
    });

    test('svar over flere linjer: den første linjen som ikke stemmer (F13)', () => {
        const fasit = ['Runde 1\nRunde 2\nRunde 3'];
        expect(forsteUlikeLinje('Runde 1\nRunde 3\nRunde 3', fasit, 'tilgivende')).toEqual({ linje: 2, antallISvaret: 3, antallIFasiten: 3 });
        expect(forsteUlikeLinje('runde 1\nRunde 2', fasit, 'tilgivende')).toEqual({ linje: 3, antallISvaret: 2, antallIFasiten: 3 });
        expect(forsteUlikeLinje('runde 1\nRunde 2\nRunde 3', fasit, 'noyaktig')?.linje).toBe(1);
        expect(forsteUlikeLinje('Runde 1\nRunde 2\nRunde 3', fasit, 'noyaktig')).toBeUndefined();
        expect(forsteUlikeLinje('10', ['11'], 'tilgivende')).toBeUndefined();
    });

    test('to svar er feil, selv om det ene er riktig', () => {
        expect(rett('10 (eller 11)', ['10'], 'tilgivende').riktig).toBe(false);
    });
});

test('feil svar gir hint og «Vis svaret», riktig svar gir forklaring', async ({ page }) => {
    await page.goto(forTest);
    const sporsmal = page.locator('form.quiz', { hasText: 'Når passer en for-løkke best?' });
    await sporsmal.getByRole('radio', { name: /velge mellom to/ }).check();
    await sporsmal.getByRole('button', { name: 'Sjekk svaret' }).click();
    await expect(sporsmal.locator('.quiz-svar')).toContainText('Ikke helt.');
    await expect(sporsmal.getByRole('button', { name: 'Vis svaret' })).toBeVisible();
    await sporsmal.getByRole('radio', { name: /vet hvor mange ganger/ }).check();
    await sporsmal.getByRole('button', { name: 'Sjekk svaret' }).click();
    await expect(sporsmal.locator('.quiz-svar')).toContainText('Riktig!');
    await expect(sporsmal.locator('.quiz-svar')).toContainText('antallet runder er kjent');
});

test('tilgivende retting godtar anførselstegn med en merknad (B92)', async ({ page }) => {
    await page.goto(forTest);
    const sporsmal = page.locator('form.quiz').first();
    await sporsmal.getByLabel('Ditt svar').fill('"10"');
    await sporsmal.getByRole('button', { name: 'Sjekk svaret' }).click();
    await expect(sporsmal.locator('.quiz-svar')).toContainText('Riktig!');
    await expect(sporsmal.locator('.quiz-svar')).toContainText('uten anførselstegn');
});

test('nøyaktig retting huskes på andre sider og sier «Nesten» (B89)', async ({ page }) => {
    await page.goto(forTest);
    const sporsmal = page.locator('form.quiz').first();
    // Valget er en liten linje ved første svarfelt (B136).
    const linje = sporsmal.locator('.quiz-retting summary');
    await expect(linje).toContainText('Rettes romslig');
    await linje.click();
    await sporsmal.getByRole('radio', { name: /Nøyaktig som datamaskinen/ }).check();
    await expect(linje).toContainText('Rettes nøyaktig');
    await sporsmal.getByLabel('Ditt svar').fill('"10"');
    await sporsmal.getByRole('button', { name: 'Sjekk svaret' }).click();
    await expect(sporsmal.locator('.quiz-svar')).toContainText('Nesten!');
    await page.goto(whileTest);
    await expect(page.locator('.quiz-retting summary')).toContainText('Rettes nøyaktig');
    // Samme valg i menyen.
    await page.getByRole('button', { name: 'Meny' }).click();
    await expect(page.locator('#meny').getByRole('radio', { name: 'Nøyaktig som datamaskinen' })).toBeChecked();
    await page.locator('#meny').getByRole('radio', { name: 'Romslig' }).check();
    await expect(page.locator('.quiz-retting summary')).toContainText('Rettes romslig');
});

test('utskrift over flere linjer rettes riktig', async ({ page }) => {
    await page.goto(forTest);
    const sporsmal = page.locator('form.quiz').nth(1);
    // Feil på linje 2: svaret sier hvilken linje (F13).
    await sporsmal.getByLabel('Ditt svar').fill('Runde 1\nRunde 3\nRunde 3');
    await sporsmal.getByRole('button', { name: 'Sjekk svaret' }).click();
    await expect(sporsmal.locator('.quiz-ulik-linje')).toHaveText('Linje 2 stemmer ikke.');
    await sporsmal.getByLabel('Ditt svar').fill('Runde 1\nRunde 2\nRunde 3');
    await sporsmal.getByRole('button', { name: 'Sjekk svaret' }).click();
    await expect(sporsmal.locator('.quiz-svar')).toContainText('Riktig!');
});

test('«Vis svaret» viser fasiten, og resultatet teller bare riktige på første forsøk', async ({ page }) => {
    await page.goto(whileTest);
    const quiz = page.locator('[data-quiz]');
    const sporsmal = quiz.locator('form.quiz');
    // 1: feil, så «Vis svaret»
    await sporsmal.nth(0).getByLabel('Ditt svar').fill('4');
    await sporsmal.nth(0).getByRole('button', { name: 'Sjekk svaret' }).click();
    await sporsmal.nth(0).getByRole('button', { name: 'Vis svaret' }).click();
    await expect(sporsmal.nth(0).locator('.quiz-fasit')).toBeVisible();
    await expect(sporsmal.nth(0).locator('.quiz-fasit')).toContainText('1');
    // 2-4: riktig på første forsøk
    await sporsmal.nth(1).getByLabel('Ditt svar').fill('Tallet ble 27');
    await sporsmal.nth(1).getByRole('button', { name: 'Sjekk svaret' }).click();
    await sporsmal.nth(2).getByRole('radio', { name: 'Løkka stopper aldri' }).check();
    await sporsmal.nth(2).getByRole('button', { name: 'Sjekk svaret' }).click();
    await expect(quiz.locator('.quiz-slutt')).toBeHidden();
    await sporsmal.nth(3).getByLabel('Ditt svar').fill('while');
    await sporsmal.nth(3).getByRole('button', { name: 'Sjekk svaret' }).click();
    await expect(quiz.locator('.quiz-resultat')).toHaveText('Du hadde 3 av 4 riktig på første forsøk.');
    await quiz.getByRole('button', { name: 'Ta quizen på nytt' }).click();
    await expect(quiz.locator('.quiz-slutt')).toBeHidden();
    await expect(sporsmal.nth(0).getByLabel('Ditt svar')).toHaveValue('');
});

test('fagvelgeren skjuler spørsmål for faget som er valgt bort, og nummereringen følger etter', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('fagkroken-skjulte-fag', '["it2"]'));
    await page.goto(forTest);
    const synlige = page.locator('.quiz-liste > li:visible');
    await expect(synlige).toHaveCount(3);
    await expect(page.getByText('Hvilket tall må stå i')).toBeHidden();
});

test('emnesiden har flippkort og en samlet quiz fra alle underemnene', async ({ page }) => {
    await page.goto(emneSide);
    // Flippkortene vises bare når læreren har godkjent begreper i emnet (B91, B105).
    if (godkjenteBegreper('lokker').length > 0) {
        await expect(page.getByRole('heading', { name: 'Øv på begrepene' })).toBeVisible();
        await expect(page.locator('.flippkort-forside')).not.toBeEmpty();
    } else {
        await expect(page.getByRole('heading', { name: 'Øv på begrepene' })).toHaveCount(0);
    }
    await expect(page.getByRole('heading', { name: 'Test deg selv på hele emnet' })).toBeVisible();
});

test('emnesiden viser en blandet repetisjon: 8 tilfeldige spørsmål fra alle underemnene (F12)', async ({ page }) => {
    await page.goto(emneSide);
    const quiz = page.locator('[data-quiz]');
    const synlige = quiz.locator('.quiz-liste > li:visible');
    await expect(synlige).toHaveCount(8);
    const grupper = await synlige.evaluateAll((li) => [...new Set(li.map((x) => (x as HTMLElement).dataset.gruppe))]);
    // Utvalget er spredt: så mange underemner som mulig, høyst ett per spørsmål.
    const alle = await quiz.locator('.quiz-liste > li').evaluateAll((li) => new Set(li.map((x) => (x as HTMLElement).dataset.gruppe)).size);
    expect(alle).toBeGreaterThan(1);
    expect(grupper.length).toBe(Math.min(8, alle));
    await expect(quiz.locator('.quiz-fremdrift-tekst')).toHaveText('0 av 8 spørsmål ferdig');

    // Samme utvalg etter ny innlasting, og et svar huskes.
    const forste = synlige.first();
    const tekst = await forste.locator('form > fieldset > legend').textContent();
    await page.reload();
    await expect(synlige.first().locator('form > fieldset > legend')).toHaveText(tekst!);

    // «Nye spørsmål» tømmer svarene og trekker på nytt.
    await synlige.first().locator('button', { hasText: 'Sjekk svaret' }).click();
    await quiz.getByRole('button', { name: 'Nye spørsmål' }).click();
    await expect(synlige).toHaveCount(8);
    await expect(quiz.locator('.quiz-svar').filter({ hasText: /.+/ })).toHaveCount(0);
});

test('øvingsoppgavene står på sin egen steg-side, med nivå som tekst (B97, B133)', async ({ page }) => {
    await page.goto(forOppgaver);
    const oppgaver = page.locator('section.oppgaver');
    await expect(oppgaver.getByRole('heading', { name: 'Øvingsoppgaver' })).toBeVisible();
    await expect(oppgaver.locator('article.oppgave')).toHaveCount(3);
    await expect(oppgaver.locator('article.oppgave').first()).toContainText('Grunnleggende');
    await expect(page.locator('#oppgave-summen-fra-start-til-slutt')).toContainText('Utfordring');
    // Forklaringen og quizen står på hver sin side.
    await expect(page.locator('[data-quiz]')).toHaveCount(0);
    await page.goto(forSide);
    await expect(page.locator('section.oppgaver')).toHaveCount(0);
    await expect(page.locator('[data-quiz]')).toHaveCount(0);
});

test('hint og løsningsforslag er skjult til eleven åpner dem (B99)', async ({ page }) => {
    await page.goto(forOppgaver);
    const oppgave = page.locator('#oppgave-summen-fra-start-til-slutt');
    await expect(oppgave.locator('.oppgave-hint')).toBeHidden();
    await expect(oppgave.locator('.oppgave-losning')).toBeHidden();
    await oppgave.getByText('Vis hint').click();
    await expect(oppgave.locator('.oppgave-hint')).toBeVisible();
    await expect(oppgave.getByText('Skjul hint')).toBeVisible();
    await oppgave.getByText('Vis løsningsforslag').click();
    await expect(oppgave.getByRole('heading', { name: 'Løsning 1' })).toBeVisible();
    await expect(oppgave.getByRole('heading', { name: 'Løsning 2' })).toBeVisible();
    await expect(oppgave.locator('.oppgave-losning')).toContainText('Andre løsninger kan også være riktige');
});

test('løsningsforslaget kan åpnes med tastaturet', async ({ page }) => {
    await page.goto(whileOppgaver);
    const knapp = page.locator('#oppgave-doble-til-over-100 summary', { hasText: 'Vis løsningsforslag' });
    await knapp.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#oppgave-doble-til-over-100 .oppgave-losning')).toBeVisible();
});

test('emnesiden lister oppgavene med lenke og nivå', async ({ page }) => {
    await page.goto(emneSide);
    const liste = page.locator('.oppgaveliste li');
    const filer = readdirSync('src/content/oppgaver/lokker', { recursive: true, encoding: 'utf-8' }).filter((f) => f.endsWith('.md'));
    await expect(liste).toHaveCount(filer.length);
    await page.getByRole('link', { name: 'Trill to terninger' }).click();
    await expect(page).toHaveURL(/while-lokker\/oppgaver\/#oppgave-trill-terningene$/);
});

test('et begrep i teksten kan trykkes på og viser forklaring og eksempel (B101)', async ({ page }) => {
    await page.goto(forSide);
    const forste = page.getByRole('button', { name: 'løkke', exact: true }).first();
    await forste.click();
    const boks = page.locator('.ordboble:popover-open');
    await expect(boks).toBeVisible();
    await expect(boks).toContainText('Kode som gjentas');
    // Om boksen har merket «Ikke kvalitetssikret», avhenger av hva læreren har godkjent (B103, B105).
    // Det testes i godkjenning.spec.ts, ikke her.
    await page.keyboard.press('Escape');
    await expect(page.locator('.ordboble:popover-open')).toHaveCount(0);
    await expect(forste).toBeFocused();
});

test('et kodeord i en oppgave kan trykkes på, og boksen lukkes med Lukk-knappen', async ({ page }) => {
    await page.goto(forOppgaver);
    const oppgave = page.locator('#oppgave-summen-fra-start-til-slutt');
    await oppgave.getByText('Vis hint').click();
    await oppgave.locator('.oppgave-hint').getByRole('button', { name: /\+=/ }).click();
    const boks = page.locator('.ordboble:popover-open');
    await expect(boks).toContainText('Legger til en verdi');
    await boks.getByRole('button', { name: 'Lukk' }).click();
    await expect(page.locator('.ordboble:popover-open')).toHaveCount(0);
});

test('et ord blir knapp bare første gang i hver del (B102)', async ({ page }) => {
    await page.goto(whileSide);
    // I selve teksten (før oppgavene) er «løkke» knapp bare én gang.
    const iTeksten = page.locator('.ordforklaring:not(.oppgaver *)', { hasText: /^løkk/i });
    await expect(iTeksten).toHaveCount(1);
});

test('valget «Forklaring av ord» gir knapp første gang, hver gang eller aldri, og huskes (B104)', async ({ page }) => {
    await page.goto(whileSide);
    const knapper = page.locator('button.ordforklaring');
    const alle = page.locator('[data-ord]');
    const forste = await page.locator('[data-ord][data-forste]').count();
    const totalt = await alle.count();
    expect(totalt).toBeGreaterThan(forste);
    await expect(knapper).toHaveCount(forste);

    await page.getByRole('button', { name: 'Meny' }).click();
    await page.getByRole('radio', { name: 'Hver gang' }).check();
    await expect(knapper).toHaveCount(totalt);

    await page.getByRole('radio', { name: 'Av', exact: true }).check();
    await expect(knapper).toHaveCount(0);
    await expect(page.locator('.ord-tekst')).toHaveCount(totalt);

    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-ordforklaring', 'av');
    await expect(knapper).toHaveCount(0);

    await page.getByRole('button', { name: 'Meny' }).click();
    await page.getByRole('radio', { name: 'Første gang' }).check();
    await expect(knapper).toHaveCount(forste);
});

test('med «Hver gang» åpner også en senere forekomst den samme boksen', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('fagkroken-ordforklaring', 'alle'));
    await page.goto(whileSide);
    const senere = page.locator('button.ordforklaring:not([data-forste])').first();
    await senere.click();
    await expect(page.locator('.ordboble:popover-open')).toHaveCount(1);
});

test('hint og løsningsforslag følger fagvelgeren, men utskriften vises for begge språk', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('fagkroken-skjulte-fag', '["it2"]'));
    await page.goto(forOppgaver);
    const oppgave = page.locator('#oppgave-gangetabellen');
    await oppgave.getByText('Vis hint').click();
    await expect(oppgave.locator('.oppgave-hint')).toContainText('i--');
    await expect(oppgave.locator('.oppgave-hint')).not.toContainText('range(limit', { useInnerText: true });
    await oppgave.getByText('Vis løsningsforslag').click();
    const losning = oppgave.locator('.oppgave-losning');
    await expect(losning.locator('pre[data-language="python"]')).toBeHidden();
    await expect(losning.locator('pre[data-language="js"]')).toBeVisible();
    await expect(losning.getByRole('heading', { name: 'Utskrift' }).first()).toBeVisible();
    await expect(losning.locator('pre[data-language="text"]').first()).toBeVisible();
});

test('teksten på underemnet følger fagvelgeren, og utskriften vises for begge språk', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('fagkroken-skjulte-fag', '["it2"]'));
    await page.goto(whileSide);
    const tekst = page.locator('main .sprakdel[data-fag="it2"]').first();
    await expect(tekst).toBeHidden();
    await expect(page.locator('main .sprakdel[data-fag="it1"]').first()).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Utskrift', exact: true }).first()).toBeVisible();
});

test('stegraden og margen viser stegene, og forrige og neste går mellom dem (B133)', async ({ page }, info) => {
    await page.goto(whileSide);
    await expect(page.locator('.undertittel')).toHaveText('Steg 1 av 3: Forklaring');
    const stegrad = page.getByRole('navigation', { name: 'Steg i underemnet' });
    await expect(stegrad.getByRole('link')).toHaveText([/Forklaring/, /Øvingsoppgaver/, /Test deg selv/]);
    await expect(stegrad.locator('[aria-current="page"]')).toContainText('Forklaring');
    // Stien i margen vises bare på PC. På mobil gjentar den stegraden (F7).
    const margen = page.getByRole('list', { name: 'Steg i underemnet' });
    if (info.project.name === 'mobil') await expect(margen).toBeHidden();
    else await expect(margen.getByRole('link')).toHaveText(['Forklaring', 'Øvingsoppgaver', 'Test deg selv']);

    const bla = () => page.getByRole('navigation', { name: 'Forrige og neste' });
    await bla().getByRole('link', { name: /Neste steg/ }).click();
    await expect(page).toHaveURL(/while-lokker\/oppgaver\/$/);
    await expect(page).toHaveTitle('Øvingsoppgaver - while-løkker - Løkker - Fagkroken');
    await expect(page.getByRole('navigation', { name: 'Steg i underemnet' }).locator('[aria-current="page"]')).toContainText('Øvingsoppgaver');
    await bla().getByRole('link', { name: /Neste steg/ }).click();
    await expect(page).toHaveURL(/while-lokker\/test\/$/);
    await expect(page.locator('[data-quiz]')).toHaveCount(1);
    await bla().getByRole('link', { name: /Forrige steg/ }).click();
    await expect(page).toHaveURL(/while-lokker\/oppgaver\/$/);
});

test('fanetittelen bruker vanlig bindestrek (B95)', async ({ page }) => {
    await page.goto(whileSide);
    await expect(page).toHaveTitle('while-løkker - Løkker - Fagkroken');
});

for (const tema of ['light', 'dark'] as const) {
    test(`quiz med svar og flippkort har ingen brudd på WCAG (${tema})`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: tema });
        await page.goto(forTest);
        const sporsmal = page.locator('form.quiz');
        await sporsmal.nth(0).getByLabel('Ditt svar').fill('"10"');
        await sporsmal.nth(0).getByRole('button', { name: 'Sjekk svaret' }).click();
        await sporsmal.nth(1).getByLabel('Ditt svar').fill('feil');
        await sporsmal.nth(1).getByRole('button', { name: 'Sjekk svaret' }).click();
        await sporsmal.nth(1).getByRole('button', { name: 'Vis svaret' }).click();
        const resultat = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
        expect(resultat.violations).toEqual([]);

        // Oppgavesiden med hint og løsningsforslag åpne i alle oppgavene.
        await page.goto(forOppgaver);
        for (const del of await page.locator('details.oppgave-mer').all()) await del.evaluate((d) => ((d as HTMLDetailsElement).open = true));
        const oppgaveside = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
        expect(oppgaveside.violations).toEqual([]);

        // Forklaringen med en åpen boks for et begrep.
        await page.goto(forSide);
        await page.getByRole('button', { name: 'løkke', exact: true }).first().click();
        const medBoks = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
        expect(medBoks.violations).toEqual([]);

        await page.goto(emneSide);
        if (godkjenteBegreper('lokker').length > 0) await page.locator('.flippkort-kort').click();
        const emne = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
        expect(emne.violations).toEqual([]);
    });
}

test('quizen viser fremdrift og husker svarene ved ny innlasting i samme fane (F9)', async ({ page }) => {
    await page.goto(whileTest);
    const quiz = page.locator('[data-quiz]');
    const sporsmal = quiz.locator('form.quiz');
    const fremdrift = quiz.locator('.quiz-fremdrift-tekst');
    await expect(fremdrift).toHaveText('0 av 4 spørsmål ferdig');
    // 1: feil, så «Vis svaret». 2: riktig. 3: feil, ikke ferdig.
    await sporsmal.nth(0).getByLabel('Ditt svar').fill('4');
    await sporsmal.nth(0).getByRole('button', { name: 'Sjekk svaret' }).click();
    await sporsmal.nth(0).getByRole('button', { name: 'Vis svaret' }).click();
    await sporsmal.nth(1).getByLabel('Ditt svar').fill('Tallet ble 27');
    await sporsmal.nth(1).getByRole('button', { name: 'Sjekk svaret' }).click();
    await sporsmal.nth(2).getByRole('radio', { name: 'Løkka hoppes over' }).check();
    await sporsmal.nth(2).getByRole('button', { name: 'Sjekk svaret' }).click();
    await expect(fremdrift).toHaveText('2 av 4 spørsmål ferdig');

    await page.reload();
    await expect(fremdrift).toHaveText('2 av 4 spørsmål ferdig');
    await expect(sporsmal.nth(0).locator('.quiz-fasit')).toBeVisible();
    await expect(sporsmal.nth(1).getByLabel('Ditt svar')).toHaveValue('Tallet ble 27');
    await expect(sporsmal.nth(1).locator('.quiz-svar')).toContainText('Riktig!');
    await expect(sporsmal.nth(2).getByRole('button', { name: 'Vis svaret' })).toBeVisible();

    // Resten riktig: resultatet teller 1 av 4 på første forsøk (bare spørsmål 2), også etter ny innlasting.
    await sporsmal.nth(2).getByRole('radio', { name: 'Løkka stopper aldri' }).check();
    await sporsmal.nth(2).getByRole('button', { name: 'Sjekk svaret' }).click();
    await sporsmal.nth(3).getByLabel('Ditt svar').fill('while');
    await sporsmal.nth(3).getByRole('button', { name: 'Sjekk svaret' }).click();
    await expect(quiz.locator('.quiz-resultat')).toHaveText('Du hadde 2 av 4 riktig på første forsøk.');
    await page.reload();
    await expect(quiz.locator('.quiz-resultat')).toHaveText('Du hadde 2 av 4 riktig på første forsøk.');

    await quiz.getByRole('button', { name: 'Ta quizen på nytt' }).click();
    await page.reload();
    await expect(fremdrift).toHaveText('0 av 4 spørsmål ferdig');
    await expect(sporsmal.nth(1).getByLabel('Ditt svar')).toHaveValue('');
});

test('quizen merker språket på spørsmål som gjelder ett fag, og avslutter testen (F1, F19)', async ({ page }) => {
    await page.goto(whileTest);
    const sporsmal = page.locator('.quiz-liste > li');
    await expect(sporsmal.nth(0).locator('.quiz-sprak')).toHaveText('Python');
    await expect(sporsmal.nth(1).locator('.quiz-sprak')).toHaveText('JavaScript');
    const skjema = page.locator('form.quiz');
    for (let i = 0; i < 4; i++) {
        const vis = skjema.nth(i).getByRole('button', { name: 'Sjekk svaret' });
        const radio = skjema.nth(i).getByRole('radio').first();
        if (await radio.count()) await radio.check();
        else await skjema.nth(i).getByLabel('Ditt svar').fill('x');
        await vis.click();
        await skjema.nth(i).getByRole('button', { name: 'Vis svaret' }).click();
    }
    await expect(page.locator('.quiz-avslutning')).toHaveText('Du har gått gjennom alle stegene i while-løkker.');
});
