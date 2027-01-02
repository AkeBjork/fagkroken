---
tittel: Summen av partallene
niva: grunnleggende
rekkefolge: 1
---

a) Lag en løkke som går gjennom partallene fra 2 til 20.

b) Regn ut summen av dem, og skriv den ut.

c) Regn også ut gjennomsnittet.

```text
Sum: 110
Snitt: 11
```

## Hint

La løkka telle med 2 om gangen. Da trenger du ikke å sjekke om tallet er et partall.

Du trenger én variabel for summen og én for antallet. Begge starter på 0.

## Løsning

### JavaScript

```js
// Sum og snitt av partallene fra 2 til 20
let total = 0;
let count = 0;
for (let i = 2; i <= 20; i += 2) {
    total += i;
    count++;
}
console.log(`Sum: ${total}`);
console.log(`Snitt: ${total / count}`);
```

### Python

```python
# Sum og snitt av partallene fra 2 til 20
total = 0
count = 0
for i in range(2, 21, 2):
    total += i
    count += 1
print(f"Sum: {total}")
print(f"Snitt: {total / count:.0f}")
```

`/` gir alltid et desimaltall. `:.0f` viser tallet uten desimaler.

### Utskrift

```text
Sum: 110
Snitt: 11
```
