---
tittel: Norske desimaltall
niva: utfordring
rekkefolge: 3
---

En temperatur er lagret som teksten `"21,7 grader"`.

a) Finn ut hvorfor den ikke kan gjøres om til et tall med en gang.

b) Gjør den om til tallet 21.7.

c) Regn om til fahrenheit: gang med 1,8 og legg til 32. Vis svaret med én desimal og komma som desimaltegn.

```text
71,1 grader fahrenheit
```

## Hint

To ting må endres i teksten: kommaet og ordet bak tallet. `replace` bytter ut en del av en tekst med noe annet, også med ingenting.

Resultatet med én desimal kan gjøres om til tekst igjen. Da virker `replace` på nytt.

## Løsning

### JavaScript

```js
// Regner om fra celsius til fahrenheit
let text = "21,7 grader";
let celsius = Number(text.replace(" grader", "").replace(",", "."));
let fahrenheit = celsius * 1.8 + 32;
let answer = fahrenheit.toFixed(1).replace(".", ",");
console.log(`${answer} grader fahrenheit`);
```

### Python

```python
# Regner om fra celsius til fahrenheit
text = "21,7 grader"
celsius = float(text.replace(" grader", "").replace(",", "."))
fahrenheit = celsius * 1.8 + 32
answer = f"{fahrenheit:.1f}".replace(".", ",")
print(f"{answer} grader fahrenheit")
```

### Utskrift

```text
71,1 grader fahrenheit
```

Komma er norsk desimaltegn, men i koden er det alltid punktum. Kommaet bør først settes inn når svaret skal vises.
