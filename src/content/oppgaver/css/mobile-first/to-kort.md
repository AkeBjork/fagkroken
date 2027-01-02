---
tittel: Fra kolonne til rad
niva: grunnleggende
rekkefolge: 1
---

a) Lag tre kort med navnet på hver sin sport.

b) På stående mobil skal kortene ligge under hverandre.

c) På liggende skjerm skal de ligge ved siden av hverandre og være like brede.

d) Test ved å snu en telefon i mobilvisningen.

## Hint

Forelderen skal ha `display: flex;`. Bare retningen skal endres i media queryen.

## Løsning

```html
<div class="sporter">
    <div class="kort">Håndball</div>
    <div class="kort">Svømming</div>
    <div class="kort">Klatring</div>
</div>
```

```css
/* Stående mobil */
.sporter {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.kort {
    padding: 1rem;
    background-color: #eef3fa;
}

/* Liggende skjerm */
@media (orientation: landscape) {
    .sporter {
        flex-direction: row;
    }

    .kort {
        flex: 1;
    }
}
```
