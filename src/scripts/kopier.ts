// Kopieringsknapp over hver kodeblokk. Kopierer bare koden, uten linjenummer.
// Knappen har synlig tekst, og en skjult statuslinje forteller skjermlesere at koden er kopiert.
// Utskrift fra et program (uten linjenummer) får ingen knapp.

function hentKode(pre: HTMLPreElement): string {
    const linjer = [...pre.querySelectorAll<HTMLElement>('.line')];
    return linjer
        .map((linje) => {
            const kopi = linje.cloneNode(true) as HTMLElement;
            kopi.querySelector('.linjenummer')?.remove();
            return kopi.textContent ?? '';
        })
        .join('\n');
}

function leggTilKnapp(pre: HTMLPreElement) {
    const ramme = document.createElement('div');
    ramme.className = 'kodeblokk';
    pre.replaceWith(ramme);

    const verktoylinje = document.createElement('div');
    verktoylinje.className = 'kodeblokk-verktoy';

    const knapp = document.createElement('button');
    knapp.type = 'button';
    knapp.className = 'kopier-knapp';
    knapp.textContent = 'Kopier';

    const status = document.createElement('span');
    status.className = 'skjult-for-oyet';
    status.setAttribute('role', 'status');

    let tidtaker: number | undefined;
    knapp.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(hentKode(pre));
            knapp.textContent = 'Kopiert ✓';
            status.textContent = 'Koden er kopiert';
        } catch {
            knapp.textContent = 'Kunne ikke kopiere';
            status.textContent = 'Kunne ikke kopiere koden';
        }
        window.clearTimeout(tidtaker);
        tidtaker = window.setTimeout(() => {
            knapp.textContent = 'Kopier';
            status.textContent = '';
        }, 2000);
    });

    verktoylinje.append(knapp, status);
    ramme.append(verktoylinje, pre);
}

if (navigator.clipboard) {
    document.querySelectorAll<HTMLPreElement>('pre.med-linjenummer').forEach(leggTilKnapp);
}
