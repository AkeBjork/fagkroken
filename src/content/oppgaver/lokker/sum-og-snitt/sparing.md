---
tittel: Spare litt mer hver uke
niva: middels
rekkefolge: 2
---

Du sparer 50 kr den første uka. Hver uke etter det sparer du 10 kr mer enn uka før.

a) Regn ut hvor mye du har spart etter 12 uker.

b) Regn ut hvor mye du har spart i snitt per uke.

c) Lagre antall uker i en variabel, så programmet også virker for 20 uker.

```text
Etter 12 uker har du spart 1260 kr.
Det er 105 kr i snitt per uke.
```

## Hint

To ting endrer seg hver uke: det du har spart til sammen, og beløpet du sparer neste uke. Hva må skje først i løkka?

## Løsning

### JavaScript

```js
// Sparing der beløpet øker hver uke
let weeks = 12;
let weeklyAmount = 50;
let total = 0;
for (let i = 1; i <= weeks; i++) {
    total += weeklyAmount;
    weeklyAmount += 10;
}
console.log(`Etter ${weeks} uker har du spart ${total} kr.`);
console.log(`Det er ${total / weeks} kr i snitt per uke.`);
```

### Python

```python
# Sparing der beløpet øker hver uke
weeks = 12
weeklyAmount = 50
total = 0
for i in range(weeks):
    total += weeklyAmount
    weeklyAmount += 10
print(f"Etter {weeks} uker har du spart {total} kr.")
print(f"Det er {total / weeks:.0f} kr i snitt per uke.")
```

### Utskrift

```text
Etter 12 uker har du spart 1260 kr.
Det er 105 kr i snitt per uke.
```

Bytter du om på de to linjene i løkka, øker beløpet før den første innbetalingen. Da blir svaret 1380 kr, som er 120 kr for mye.
