---
tittel: Pakk sammen og pakk ut
niva: utfordring
rekkefolge: 3
---

a) Lag en funksjon i JavaScript som komprimerer en tekst til antall og bokstav.

b) Lag en funksjon som pakker ut igjen. Hvert antall er fra 1 til 9.

c) Vis at du får tilbake den samme teksten.

```text
6H3S8H
HHHHHHSSSHHHHHHHH
true
```

## Hint

Tell så lenge det neste tegnet er likt. Når det er ulikt, legger du til antallet og tegnet og starter tellingen på nytt.

Når du pakker ut, går du to tegn fram om gangen: ett for antallet og ett for bokstaven.

## Løsning

```js
// Skriver like tegn på rad som antall og tegn
function compress(text) {
    let result = "";
    let count = 1;
    for (let i = 0; i < text.length; i++) {
        if (text[i] === text[i + 1]) {
            count++;
        } else {
            result += count + text[i];
            count = 1;
        }
    }
    return result;
}

// Gjør antall og tegn om til den opprinnelige teksten
function decompress(text) {
    let result = "";
    for (let i = 0; i < text.length; i += 2) {
        result += text[i + 1].repeat(Number(text[i]));
    }
    return result;
}

let original = "HHHHHHSSSHHHHHHHH";
let packed = compress(original);
console.log(packed);
console.log(decompress(packed));
console.log(decompress(packed) === original);
```

```text
6H3S8H
HHHHHHSSSHHHHHHHH
true
```

Er det mer enn 9 like tegn på rad, får antallet to sifre, og utpakkingen blir feil. Da må programmet lese alle sifrene før bokstaven, eller dele opp rekken i deler på høyst 9.
