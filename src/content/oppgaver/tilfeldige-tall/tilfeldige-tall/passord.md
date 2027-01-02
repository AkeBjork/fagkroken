---
tittel: Lag en tilfeldig kode
niva: middels
rekkefolge: 2
---

Lag et program som lager en tilfeldig kode på 8 tegn.

a) Lag en tekst med alle tegnene som kan brukes, for eksempel små bokstaver og siffer.

b) Trekk 8 tilfeldige tegn, og sett dem sammen til én tekst.

c) Hvor mange ulike koder finnes det når du bruker 26 bokstaver og 10 siffer?

Et eksempel på utskrift:

```text
k3v9xw0a
```

## Hint

En tekst har indekser, akkurat som en liste. Start med en tom tekst, og legg til ett tegn i hver runde.

## Løsning

### JavaScript

```js
// Lager en tilfeldig kode på 8 tegn
let characters = "abcdefghijklmnopqrstuvwxyz0123456789";
let code = "";
for (let i = 0; i < 8; i++) {
    let index = Math.floor(Math.random() * characters.length);
    code += characters[index];
}
console.log(code);
```

### Python

```python
# Lager en tilfeldig kode på 8 tegn
import random as rd

characters = "abcdefghijklmnopqrstuvwxyz0123456789"
code = ""
for i in range(8):
    code += rd.choice(characters)
print(code)
```

### Til slutt

Det finnes 36 muligheter for hvert tegn, altså 36 opphøyd i 8, eller nesten 3 billioner koder.

Koden er fin i et spill, men ikke bruk den som ekte passord. Vanlige tilfeldige tall kan i noen tilfeller forutsies. Bruk en passordbehandler til ekte passord.
