---
tittel: Fra titall til hex med kode
niva: utfordring
rekkefolge: 3
---

a) Lag en funksjon i JavaScript som får et tall fra 0 til 255 og returnerer det som to heksadesimale sifre. Ikke bruk `toString(16)`.

b) Bruk den til å lage en fargekode av rød 255, grønn 136 og blå 0.

```text
#FF8800
```

## Hint

Legg de 16 sifrene i en tekst. Verdien er da indeksen til riktig tegn.

Det første sifferet er hvor mange ganger 16 går opp i tallet. Det andre er resten.

## Løsning

```js
// Gir et tall fra 0 til 255 som to heksadesimale sifre
function toHex(number) {
    let digits = "0123456789ABCDEF";
    let first = Math.floor(number / 16);
    let second = number % 16;
    return digits[first] + digits[second];
}

console.log(`#${toHex(255)}${toHex(136)}${toHex(0)}`);
```

```text
#FF8800
```
