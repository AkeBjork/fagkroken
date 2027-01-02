---
tittel: To bokser som ikke får plass
niva: utfordring
rekkefolge: 3
---

To bokser skal stå ved siden av hverandre og fylle hele bredden:

```css
.halv {
    float: left;
    width: 50%;
    padding: 1rem;
    border: 1px solid black;
}
```

Den andre boksen havner likevel under den første.

a) Forklar hvorfor.

b) Rett feilen med én regel.

c) Hva skjer hvis du i tillegg gir dem `margin: 1rem;`? Foreslå en bedre måte å få luft mellom dem på.

## Hint

Regn ut den samlede bredden. 50 % gjelder bare innholdet.

## Løsning

a) Hver boks er 50 % pluss padding og kant. Til sammen blir det mer enn 100 %, så den andre får ikke plass.

b) Med denne regelen er padding og kant med i de 50 prosentene:

```css
* {
    box-sizing: border-box;
}
```

c) Margen er aldri med i bredden, så boksene blir for brede igjen. Det er bedre å bruke flexbox på forelderen, med `gap` til luften:

```css
.rad {
    display: flex;
    gap: 1rem;
}

.halv {
    flex: 1;
}
```
