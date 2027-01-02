---
tittel: Regn med tekst
niva: middels
rekkefolge: 2
---

To priser er lagret som tekst: `"149"` og `"51"`.

a) Hva skrives ut hvis du bruker `+` på dem slik de er? Svar før du tester.

b) Gjør om prisene til tall, og skriv ut summen.

c) Skriv ut en setning med summen i: `Du skal betale 200 kr.`

```text
14951
200
Du skal betale 200 kr.
```

## Hint

Gjør om til tall før du legger sammen. I oppgave c kan tallet stå rett inne i teksten.

## Løsning

### JavaScript

```js
// Gjør om tekst til tall før prisene legges sammen
let firstPrice = "149";
let secondPrice = "51";
console.log(firstPrice + secondPrice);
let totalPrice = Number(firstPrice) + Number(secondPrice);
console.log(totalPrice);
console.log(`Du skal betale ${totalPrice} kr.`);
```

### Python

```python
# Gjør om tekst til tall før prisene legges sammen
firstPrice = "149"
secondPrice = "51"
print(firstPrice + secondPrice)
totalPrice = int(firstPrice) + int(secondPrice)
print(totalPrice)
print(f"Du skal betale {totalPrice} kr.")
```

### Utskrift

```text
14951
200
Du skal betale 200 kr.
```
