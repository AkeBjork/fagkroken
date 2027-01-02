---
tittel: Fargeoverganger med kode
niva: utfordring
rekkefolge: 3
---

Lag et program i JavaScript som skriver ut fem fargekoder i en jevn overgang fra svart til rød.

a) Regn ut hvor mye rødt hver av de fem fargene skal ha.

b) Skriv ut kodene.

c) Hva må endres for å gå fra svart til hvit?

```text
#000000
#400000
#800000
#bf0000
#ff0000
```

## Hint

Den første skal ha 0 rødt og den siste 255. Det er fire steg mellom dem.

`toString(16)` gir hex, men små tall får bare ett siffer. `padStart(2, "0")` fyller på med null foran.

## Løsning

```js
// Skriver ut en overgang fra svart til rød
for (let i = 0; i < 5; i++) {
    let red = Math.round(i * 255 / 4);
    let hex = red.toString(16).padStart(2, "0");
    console.log(`#${hex}0000`);
}
```

```text
#000000
#400000
#800000
#bf0000
#ff0000
```

For å gå fra svart til hvit brukes den samme verdien tre ganger: `#${hex}${hex}${hex}`.
