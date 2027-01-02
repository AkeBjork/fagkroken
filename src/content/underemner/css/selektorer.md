---
quiz:
    - type: flervalg
      tekst: 'Hva velger selektoren `.kort`?'
      valg: [Alle elementer med `class="kort"`, Elementet med `id="kort"`, Alle `<kort>`-tagger, Det første elementet på siden]
      riktig: 1
      hint: Punktum foran navnet betyr noe annet enn emneknagg.
      forklaring: Punktum er for `class`, og `#` er for `id`.
    - type: flervalg
      tekst: 'Hva velger `#meny a`?'
      valg: ['Alle lenker inni elementet med `id="meny"`', Alle lenker på siden, 'Elementet med `id="meny"` og alle lenker', 'Lenker med `id="meny"`']
      riktig: 1
      hint: Mellomrommet betyr «inni».
      forklaring: Selektoren leses fra venstre. Den velger `a` som ligger et sted inni `#meny`.
    - type: flervalg
      tekst: 'Et avsnitt har `id="info"` og `class="tekst"`. Reglene `p`, `.tekst` og `#info` gir hver sin farge. Hvilken vinner?'
      valg: ['`#info`', '`.tekst`', '`p`', Den som står øverst i filen]
      riktig: 1
      hint: Den mest presise selektoren vinner.
      forklaring: En `id` er sterkere enn en `class`, og en `class` er sterkere enn en tagg.
    - type: flervalg
      tekst: To regler med like sterke selektorer gir samme element hver sin farge. Hvilken brukes?
      valg: [Den som står sist, Den som står først, Ingen av dem, En blanding av fargene]
      riktig: 1
      hint: CSS leses ovenfra og ned.
      forklaring: Den siste regelen overstyrer den første når de er like sterke.
---

CSS bestemmer utseendet. En selektor velger hvilke elementer regelen gjelder for.

## En regel

```css
/* Alle overskrifter på nivå 1 blir blå */
h1 {
    color: #23408e;
    font-size: 2.5rem;
}
```

- `h1` er selektoren.
- `color` og `font-size` er egenskaper.
- `#23408e` og `2.5rem` er verdier.

Hver linje slutter med semikolon. CSS-en ligger i `css/style.css`, som kobles til i `<head>` på alle sidene. Da holder det å endre ett sted.

## De vanligste selektorene

| Selektor | Velger |
|---|---|
| `p` | alle avsnitt |
| `.kort` | alle med `class="kort"` |
| `#meny` | elementet med `id="meny"` |
| `h1, h2` | både `h1` og `h2` |
| `#meny a` | alle lenker inni menyen |
| `.kort > p` | avsnitt som ligger rett inni et kort |
| `*` | alle elementer |

```html
<nav id="meny">
    <a href="index.html">Hjem</a>
</nav>
<p class="kort">Neste tur går på søndag.</p>
```

```css
#meny a {
    color: #23408e;
}

.kort {
    background-color: #eef3fa;
}
```

Mellomrommet betyr mye. `p.kort` er et avsnitt med klassen `kort`. `p .kort` er noe med klassen `kort` inni et avsnitt.

## Tilstand og plass

Pseudoklasser velger elementer i en bestemt tilstand eller på en bestemt plass.

| Selektor | Velger |
|---|---|
| `a:hover` | en lenke når musen er over |
| `a:focus-visible` | en lenke som er valgt med tastaturet |
| `li:first-child` | det første punktet |
| `tr:nth-child(even)` | annenhver rad |

Gi alltid fokus et tydelig utseende. Den som bruker tastatur, må se hvor på siden hen er.

## Når to regler krasjer

1. Den mest presise selektoren vinner: `id` slår `class`, og `class` slår tagg.
2. Er de like presise, vinner den som står sist.

Noen egenskaper arves. Setter du `color` og `font-family` på `body`, gjelder de for all teksten inni. En regel som treffer elementet direkte, vinner alltid over en som er arvet.

Virker ikke regelen din? Lag en mer presis selektor, eller flytt regelen. Høyreklikk på elementet og velg «Inspiser», så ser du hvilke regler som er overstyrt.
