---
tittel: Et galleri med kilder
niva: utfordring
rekkefolge: 3
---

Lag et lite bildegalleri med tre bilder.

a) Hvert bilde skal ha en synlig bildetekst som er knyttet til bildet.

b) Bildeteksten skal fortelle hvem som har laget bildet, og hvilken lisens det har.

c) Klikk på et bilde skal åpne det i full størrelse.

d) Forklar forskjellen på alt-tekst og bildetekst.

## Hint

`<figure>` samler et bilde og en `<figcaption>`.

## Løsning

Ett av bildene:

```html
<figure>
    <a href="src/foss_stor.jpg">
        <img src="src/foss.jpg" alt="Høy foss mellom to fjellsider, åpne i full størrelse">
    </a>
    <figcaption>Fossen om våren. Foto: eget bilde.</figcaption>
</figure>
```

Alt-teksten erstatter bildet for dem som ikke ser det. Bildeteksten er for alle og gir ekstra informasjon, for eksempel sted og fotograf. De bør derfor ikke være like.
