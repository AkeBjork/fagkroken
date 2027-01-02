---
quiz:
    - type: flervalg
      tekst: 'Hva gir `grid-template-columns: repeat(3, 1fr);`?'
      valg: [Tre like brede kolonner, Tre rader, Én kolonne som er tre ganger så bred, Tre kolonner på én piksel]
      riktig: 1
      hint: '`fr` er en del av den ledige plassen.'
      forklaring: Plassen deles i tre like deler, og hver kolonne får én av dem.
    - type: flervalg
      tekst: 'Hvor bred er den midterste kolonnen med `1fr 2fr 1fr`?'
      valg: [Halvparten av bredden, En tredel av bredden, To piksler, En fjerdedel av bredden]
      riktig: 1
      hint: Hvor mange deler er det til sammen?
      forklaring: Det er 4 deler, og den midterste får 2 av dem.
    - type: flervalg
      tekst: Når passer grid bedre enn flexbox?
      valg: [Når du skal styre både rader og kolonner, Når tre lenker skal ligge på rad, Når teksten skal være fet, Når siden ikke har bilder]
      riktig: 1
      hint: Flexbox ordner i én retning.
      forklaring: Grid ordner i to retninger samtidig og passer til rutenett og hele sider.
    - type: flervalg
      tekst: 'Hva gjør `grid-column: span 2;` på en rute?'
      valg: [Ruten går over to kolonner, Ruten flyttes til kolonne 2, Det blir to like ruter, Ruten blir to rader høy]
      riktig: 1
      hint: «Span» betyr å strekke seg over.
      forklaring: Ruten blir to kolonner bred, og de andre flytter seg rundt.
---

Grid deler en flate i rader og kolonner. Det passer til bildegallerier, spillbrett og hele sider.

## Lage et rutenett

```html
<div id="rutenett">
    <div class="rute">1</div>
    <div class="rute">2</div>
    <div class="rute">3</div>
    <div class="rute">4</div>
    <div class="rute">5</div>
    <div class="rute">6</div>
</div>
```

```css
/* Tre like brede kolonner med luft mellom */
#rutenett {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
}
```

Rutene fylles fra venstre mot høyre, og nye rader lages når det trengs.

<div class="diagram"><svg viewBox="0 0 340 150" width="340" height="150" role="img" aria-labelledby="grid-tittel grid-tekst"><title id="grid-tittel">Rutenett med tre kolonner</title><desc id="grid-tekst">Rute 1, 2 og 3 ligger på første rad, og rute 4, 5 og 6 på andre rad. Alle er like brede.</desc><g class="form"><rect x="1" y="1" width="104" height="66"/><rect x="118" y="1" width="104" height="66"/><rect x="235" y="1" width="104" height="66"/><rect x="1" y="80" width="104" height="66"/><rect x="118" y="80" width="104" height="66"/><rect x="235" y="80" width="104" height="66"/></g><g text-anchor="middle"><text x="53" y="40">1</text><text x="170" y="40">2</text><text x="287" y="40">3</text><text x="53" y="119">4</text><text x="170" y="119">5</text><text x="287" y="119">6</text></g></svg></div>

## Bredden på kolonnene

`fr` er en del av plassen som er ledig.

| `grid-template-columns` | Gir |
|---|---|
| `repeat(3, 1fr)` | tre like kolonner |
| `1fr 2fr 1fr` | den midterste er dobbelt så bred |
| `12rem 1fr` | fast bredde til venstre, resten til høyre |

## Så mange kolonner som får plass

```css
/* Hver kolonne er minst 12rem. Antallet tilpasser seg bredden. */
.galleri {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
    gap: 1rem;
}
```

På mobil blir det én eller to kolonner, og på en bred skjerm blir det flere. Du trenger ingen media query.

## Ruter over flere kolonner

```css
/* Dobbelt så bred og dobbelt så høy */
.stor {
    grid-column: span 2;
    grid-row: span 2;
}
```

## En hel side med navn

Med `grid-template-areas` tegner du siden med ord. Hvert ord er et område.

```css
/* Liggende skjerm: meny til venstre, innhold til høyre */
@media (orientation: landscape) {
    body {
        display: grid;
        grid-template-columns: 12rem 1fr;
        grid-template-rows: auto 1fr auto;
        grid-template-areas:
            "topp topp"
            "meny innhold"
            "bunn bunn";
        min-height: 100vh;
    }

    header {
        grid-area: topp;
    }

    nav {
        grid-area: meny;
    }

    main {
        grid-area: innhold;
    }

    footer {
        grid-area: bunn;
    }
}
```

`auto` gjør raden så høy som innholdet. `1fr` gir midten resten, så bunnen alltid er nederst.

## Flexbox eller grid?

| Du skal lage | Bruk |
|---|---|
| en meny eller en rad med knapper | flexbox |
| et galleri eller et spillbrett | grid |
| oppsettet til hele siden | grid |
| innholdet inne i et kort | flexbox |

De kan brukes sammen: grid til siden og flexbox inne i en del av den.
