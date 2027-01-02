---
tittel: Prisen med rabatt
niva: grunnleggende
rekkefolge: 1
---

a) Lag en funksjon som får en pris og en rabatt i prosent, og som returnerer den nye prisen.

b) Skriv ut prisen for en jakke til 800 kr med 25 % rabatt.

c) Skriv ut hva det koster til sammen å kjøpe jakka og en lue til 200 kr med 10 % rabatt.

```text
600
780
```

## Hint

25 % rabatt betyr at du betaler 75 %. Funksjonen skal ikke skrive ut noe selv.

## Løsning

### JavaScript

```js
// Gir prisen etter rabatt
function getSalePrice(price, discount) {
    return price * (100 - discount) / 100;
}

console.log(getSalePrice(800, 25));
console.log(getSalePrice(800, 25) + getSalePrice(200, 10));
```

### Python

```python
# Gir prisen etter rabatt
def getSalePrice(price, discount):
    return price * (100 - discount) / 100

print(f"{getSalePrice(800, 25):.0f}")
print(f"{getSalePrice(800, 25) + getSalePrice(200, 10):.0f}")
```

### Utskrift

```text
600
780
```
