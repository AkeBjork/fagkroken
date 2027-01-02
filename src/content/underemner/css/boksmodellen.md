---
quiz:
    - type: flervalg
      tekst: Hva er forskjellen på `padding` og `margin`?
      valg: ['`padding` er luft inni boksen, `margin` er luft utenfor', '`padding` er luft utenfor, `margin` er luft inni', De gjør det samme, '`margin` er tykkelsen på kanten']
      riktig: 1
      hint: Hvor havner bakgrunnsfargen?
      forklaring: Bakgrunnen dekker innholdet og `padding`. `margin` er avstanden til de andre boksene.
    - type: skriv
      tekst: 'En boks har `width: 200px;`, `padding: 20px;` og `border: 5px solid;`, og `box-sizing` er ikke endret. Hvor mange piksler bred er den med kanten?'
      svar: ['250', 250px, 250 px]
      hint: Padding og kant finnes på begge sider.
      forklaring: 200 + 20 + 20 + 5 + 5 = 250.
    - type: flervalg
      tekst: 'Hva gjør `margin: 0 auto;` på en boks med bestemt bredde?'
      valg: [Midtstiller boksen vannrett, Midtstiller teksten i boksen, Fjerner kanten, Gjør boksen like bred som siden]
      riktig: 1
      hint: '`auto` fordeler plassen som er til overs.'
      forklaring: Plassen deles likt mellom venstre og høyre side. Teksten midtstilles med `text-align`.
    - type: flervalg
      tekst: 'Hva betyr `padding: 1rem 2rem;`?'
      valg: [1rem over og under og 2rem på sidene, 1rem på sidene og 2rem over og under, 1rem til venstre og 2rem til høyre, 3rem på alle sider]
      riktig: 1
      hint: Den første verdien gjelder loddrett.
      forklaring: Med to verdier er den første for topp og bunn, og den andre for venstre og høyre.
---

Alle elementer på en nettside er bokser. Boksmodellen beskriver delene i en boks, og den forklarer de fleste problemer med luft og bredde.

## Delene

<div class="diagram"><svg viewBox="0 0 340 250" width="340" height="250" role="img" aria-labelledby="boks-tittel boks-tekst"><title id="boks-tittel">Boksmodellen</title><desc id="boks-tekst">Fire bokser inni hverandre. Ytterst er margin, så border, så padding, og innerst er innholdet.</desc><rect x="1" y="1" width="338" height="248" fill="none" stroke="var(--strek-tydelig)" stroke-dasharray="6 5"/><rect x="39" y="39" width="262" height="172" fill="var(--flate)" stroke="var(--penn)" stroke-width="6"/><rect x="82" y="82" width="176" height="86" fill="var(--penn-svak)" stroke="var(--strek-tydelig)"/><g text-anchor="middle"><text x="170" y="25">margin (luft utenfor)</text><text x="170" y="66">padding (luft inni)</text><text x="170" y="131">innhold</text><text x="170" y="234">border er den tykke kanten</text></g></svg></div>

| Del | Hva den er |
|---|---|
| innhold | teksten eller bildet |
| `padding` | luft mellom innholdet og kanten |
| `border` | kanten rundt |
| `margin` | luft mellom denne boksen og andre |

Bakgrunnsfargen dekker innholdet og `padding`, men ikke `margin`.

```css
/* Et kort med luft, kant og runde hjørner */
.kort {
    padding: 1rem;
    border: 2px solid #23408e;
    border-radius: 0.5rem;
    margin: 1rem;
}
```

## En eller flere sider

| Kode | Gjelder |
|---|---|
| `margin: 1rem;` | alle fire sidene |
| `margin: 1rem 2rem;` | 1rem over og under, 2rem på sidene |
| `margin-top: 1rem;` | bare oversiden |

Det samme gjelder for `padding`. Har du fire verdier, går de med klokka: topp, høyre, bunn og venstre.

## Hvor bred blir boksen?

Vanligvis gjelder `width` bare innholdet. Padding og kant kommer i tillegg:

200 + 2 · 20 + 2 · 5 = 250 piksler.

Det er upraktisk, særlig med bredder i prosent. Derfor starter mange CSS-filer med dette:

```css
/* Bredden gjelder hele boksen, med padding og kant */
* {
    box-sizing: border-box;
}
```

Da blir en boks med `width: 200px;` nøyaktig 200 piksler bred.

## Midtstille en boks

```css
/* Høyst 40rem bred og midt på siden */
main {
    max-width: 40rem;
    margin: 0 auto;
}
```

Boksen må ha en bredde. Ellers fyller den hele linjen, og det er ingenting å midtstille. `text-align: center;` midtstiller teksten inni boksen, ikke selve boksen.

## To marger blir til én

Har to avsnitt under hverandre 20 piksler margin hver, blir avstanden 20 og ikke 40. Loddrette marger slås sammen, og den største gjelder.

## Se boksene

Høyreklikk på et element og velg «Inspiser». Der vises boksmodellen med alle målene. Du kan også vise alle boksene samtidig mens du leter etter feil:

```css
/* Bare mens du leter etter feil, fjernes etterpå */
* {
    outline: 1px solid red;
}
```

`outline` tar ikke plass, så siden flytter seg ikke.
