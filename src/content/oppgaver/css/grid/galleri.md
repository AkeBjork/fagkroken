---
tittel: Et galleri som tilpasser seg
niva: middels
rekkefolge: 2
---

a) Lag et galleri med seks bilder der antallet kolonner tilpasser seg bredden.

b) Alle bildene skal fylle ruten sin og være like høye, uten å bli strukket.

c) Gjør det første bildet dobbelt så bredt.

d) Hva skjer med det brede bildet når det bare er plass til én kolonne? Hvordan kan det løses?

## Hint

`object-fit: cover;` beskjærer bildet i stedet for å strekke det.

## Løsning

```css
.galleri {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
    gap: 1rem;
}

.galleri img {
    width: 100%;
    height: 12rem;
    object-fit: cover;
}

@media (orientation: landscape) {
    .galleri img:first-child {
        grid-column: span 2;
    }
}
```

Et bilde som skal gå over to kolonner, lager en ekstra kolonne når det bare er plass til én. Da kan siden bli for bred. Derfor gjelder regelen bare på liggende skjerm.
