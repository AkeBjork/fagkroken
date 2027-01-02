---
tittel: Hvor mye minne trengs?
niva: utfordring
rekkefolge: 3
---

Et bilde på skjermen er satt sammen av piksler. Hver piksel trenger 3 byte i minnet, én for hver av fargene rødt, grønt og blått.

a) Regn ut hvor mange byte et bilde på 1920 × 1080 piksler trenger.

b) Gjør om svaret til megabyte (MB) med én desimal. Bruk 1 MB = 1 000 000 byte.

c) Et spill tegner 60 bilder i sekundet. Hvor mange MB må skrives til minnet hvert sekund?

```text
6220800 byte
6.2 MB
373.2 MB per sekund
```

## Hint

Antall piksler er bredden ganget med høyden. Lag én variabel for hvert steg, så blir utregningen lett å lese.

### JavaScript

`toFixed(1)` viser et tall med én desimal.

### Python

`:.1f` i en f-streng viser et tall med én desimal.

## Løsning

### JavaScript

```js
// Regner ut minnet et skjermbilde trenger
let width = 1920;
let height = 1080;
let byteCount = width * height * 3;
let megabytes = byteCount / 1000000;
console.log(`${byteCount} byte`);
console.log(`${megabytes.toFixed(1)} MB`);
console.log(`${(megabytes * 60).toFixed(1)} MB per sekund`);
```

### Python

```python
# Regner ut minnet et skjermbilde trenger
width = 1920
height = 1080
byteCount = width * height * 3
megabytes = byteCount / 1000000
print(f"{byteCount} byte")
print(f"{megabytes:.1f} MB")
print(f"{megabytes * 60:.1f} MB per sekund")
```

### Utskrift

```text
6220800 byte
6.2 MB
373.2 MB per sekund
```

Så mye data er en grunn til at skjermkort har sitt eget, raske minne.
