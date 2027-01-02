---
tittel: En tittel som vokser med skjermen
niva: utfordring
rekkefolge: 3
---

En tittel skal være stor på PC og mindre på mobil, uten brå hopp.

a) Prøv `font-size: 6vw;`. Hva er problemet på svært smale og svært brede skjermer?

b) Bruk `clamp()` til å sette en minste og en største størrelse.

c) Hvorfor bør den midterste verdien også ha med litt `rem`?

## Hint

`clamp(minst, ønsket, størst)` velger den ønskede verdien, men holder seg mellom de to andre.

## Løsning

a) På en mobil blir den bare omtrent 23 piksler, og på en bred skjerm kan den bli over 100. Den følger heller ikke brukerens skriftstørrelse.

```css
h1 {
    font-size: clamp(2rem, 1.5rem + 3vw, 4rem);
}
```

c) `vw` endres ikke når brukeren velger større skrift. Med litt `rem` i regnestykket vokser tittelen når teksten ellers gjør det, også ved zoom.
