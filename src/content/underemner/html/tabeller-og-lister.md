---
quiz:
    - type: flervalg
      tekst: Når bør du bruke `<table>`?
      valg: [Når du har data i rader og kolonner, Når to bilder skal stå ved siden av hverandre, Når siden trenger en meny, Når teksten skal midtstilles]
      riktig: 1
      hint: Tenk på et regneark.
      forklaring: Tabeller er for data. Plassering på siden gjør du med flexbox eller grid.
    - type: flervalg
      tekst: Hva er forskjellen på `<th>` og `<td>`?
      valg: ['`<th>` er en overskriftscelle, `<td>` er en vanlig celle', '`<th>` er en rad, `<td>` er en kolonne', '`<th>` er fet, ellers er de like', '`<td>` brukes bare til tall']
      riktig: 1
      hint: H-en står for det engelske ordet «header».
      forklaring: Med `<th>` vet skjermleseren hvilken overskrift en celle hører til.
    - type: flervalg
      tekst: Du skal vise stegene i en oppskrift. Hvilken liste passer?
      valg: ['`<ol>`', '`<ul>`', '`<table>`', '`<br>`']
      riktig: 1
      hint: Betyr rekkefølgen noe?
      forklaring: '`<ol>` er en nummerert liste og passer når rekkefølgen er viktig.'
    - type: skriv
      tekst: Hvilken tagg brukes til ett punkt i en liste?
      svar: ['<li>', 'li', '<li></li>']
      hint: Det er en forkortelse for «list item».
      forklaring: Både `<ul>` og `<ol>` har punkter som er laget med `<li>`.
---

Lister samler punkter som hører sammen. Tabeller viser data i rader og kolonner.

## Lister

```html
<h2>Pakk dette</h2>
<ul>
    <li>drikke</li>
    <li>varmt tøy</li>
</ul>

<h2>Slik melder du deg på</h2>
<ol>
    <li>Velg en tur.</li>
    <li>Fyll ut skjemaet.</li>
</ol>
```

- `<ul>` er en punktliste. Rekkefølgen betyr ikke noe.
- `<ol>` er en nummerert liste. Rekkefølgen betyr noe.
- `<li>` er ett punkt.

En liste kan ligge inni et punkt i en annen liste. Da må den stå før `</li>`.

## Tabeller

```html
<table>
    <caption>Turer i mai</caption>
    <thead>
        <tr>
            <th scope="col">Dato</th>
            <th scope="col">Tur</th>
            <th scope="col">Lengde</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>8. mai</td>
            <td>Blåfjell</td>
            <td>12 km</td>
        </tr>
        <tr>
            <td>22. mai</td>
            <td colspan="2">Felles dugnad, ingen tur</td>
        </tr>
    </tbody>
</table>
```

| Tagg | Betyr |
|---|---|
| `<caption>` | tittelen på tabellen |
| `<thead>`, `<tbody>` | overskriftsraden og innholdet |
| `<tr>` | en rad |
| `<th>` | en overskriftscelle |
| `<td>` | en vanlig celle |

`colspan="2"` lar en celle gå over to kolonner. `rowspan` gjør det samme nedover.

## Hvorfor th er viktig

En skjermleser kan si «Lengde: 12 km» i stedet for bare «12 km». Det virker bare når overskriftene er laget med `<th>`. `scope="col"` sier at overskriften gjelder kolonnen, og `scope="row"` at den gjelder raden.

Bruk aldri en tabell til å plassere ting på siden. Da leses innholdet opp som data.

## Gjør tabellen lett å lese med CSS

```css
/* Tabell med én strek mellom cellene og farge på annenhver rad */
table {
    border-collapse: collapse;
}

th, td {
    border: 1px solid #8a94a6;
    padding: 0.5rem;
    text-align: left;
}

tbody tr:nth-child(even) {
    background-color: #eef3fa;
}
```

- `border-collapse: collapse;` slår sammen strekene, så det blir én mellom cellene.
- `padding` gir luft inne i cellene.
- `nth-child(even)` velger annenhver rad.

Tall er lettest å sammenligne når de er høyrejustert med `text-align: right;`.
