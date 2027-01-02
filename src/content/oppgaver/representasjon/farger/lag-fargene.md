---
tittel: Lag fargekodene selv
niva: middels
rekkefolge: 2
---

Regn for hånd.

a) Skriv `rgb(255, 165, 0)` som en hex-kode.

b) Skriv `#4B0082` som RGB-verdier.

c) Lag en gråtone som er midt mellom svart og hvit.

d) Gjør fargen i b lysere uten å endre fargetonen for mye. Hva må skje med tallene?

## Hint

165 : 16 gir 10 og en rest. Husk at 10 skrives som A.

## Løsning

a) 255 er FF. 165 er 10 · 16 + 5, altså A5. 0 er 00. Koden er `#FFA500`.

b) 4B er 75, 00 er 0, og 82 er 130. Det blir `rgb(75, 0, 130)`.

c) `#808080`, altså 128 av hver.

d) Alle tre tallene må nærmere 255, for eksempel `#9466B4`. Øker bare ett av dem, endres fargetonen.
