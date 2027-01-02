---
tittel: Tegn et ansikt med SVG
niva: utfordring
rekkefolge: 3
---

a) Lag et ansikt med SVG i en HTML-fil: et rundt hode, to øyne og en munn.

b) Gi bildet en beskrivelse som skjermlesere kan lese.

c) Gjør ansiktet dobbelt så stort uten å endre tallene i formene.

d) Hva måtte du ha gjort hvis ansiktet var lagret som piksler?

## Hint

Munnen kan være en `line` med `x1`, `y1`, `x2` og `y2`.

`viewBox` bestemmer koordinatene inne i bildet. `width` og `height` bestemmer hvor stort det vises.

## Løsning

```html
<svg width="400" height="400" viewBox="0 0 200 200" role="img" aria-label="Gult ansikt med to øyne og en rett munn">
    <circle cx="100" cy="100" r="90" fill="gold" stroke="black" />
    <circle cx="70" cy="80" r="10" fill="black" />
    <circle cx="130" cy="80" r="10" fill="black" />
    <line x1="65" y1="135" x2="135" y2="135" stroke="black" stroke-width="6" />
</svg>
```

Koordinatene går fra 0 til 200, men bildet vises i 400 × 400 piksler. Som punktgrafikk måtte bildet ha vært lagret på nytt med fire ganger så mange piksler for å være like skarpt.
