---
tittel: Nedtelling
niva: grunnleggende
rekkefolge: 1
---

Lag et program som teller ned fra 5 til 1 med en `while`-løkke. Etter løkka skal programmet skrive ut `Start!`.

## Hint

Start med `number = 5`. Løkka skal fortsette så lenge tallet er større enn 0. Husk å gjøre tallet mindre inne i løkka.

## Løsning

### JavaScript

```js
// Teller ned fra 5
let number = 5;
while (number > 0) {
    console.log(number);
    number -= 1;
}
console.log("Start!");
```

### Python

```python
# Teller ned fra 5
number = 5
while number > 0:
    print(number)
    number -= 1
print("Start!")
```

### Utskrift

```text
5
4
3
2
1
Start!
```

Glemmer du `number -= 1`, er betingelsen alltid sann, og løkka stopper aldri.
