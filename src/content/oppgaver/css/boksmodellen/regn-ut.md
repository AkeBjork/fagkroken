---
tittel: Regn ut bredden
niva: grunnleggende
rekkefolge: 1
---

En boks har denne CSS-en:

```css
.boks {
    width: 300px;
    padding: 15px;
    border: 5px solid black;
    margin: 10px;
}
```

a) Hvor bred er boksen fra kant til kant?

b) Hvor mye plass tar den på siden med margen?

c) Hva blir svarene med `box-sizing: border-box;`?

## Hint

Hver verdi gjelder både venstre og høyre side.

## Løsning

a) 300 + 2 · 15 + 2 · 5 = 340 piksler.

b) 340 + 2 · 10 = 360 piksler.

c) Boksen blir 300 piksler fra kant til kant og tar 320 piksler med margen. Innholdet får 260 piksler.
