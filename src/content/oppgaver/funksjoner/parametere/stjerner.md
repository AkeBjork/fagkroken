---
tittel: Så mange stjerner du vil
niva: grunnleggende
rekkefolge: 1
---

a) Lag en funksjon med én parameter, antallet stjerner, som skriver ut en linje med så mange stjerner.

b) Kall den med 3, 5 og 1.

```text
***
*****
*
```

## Hint

### JavaScript

`"*".repeat(3)` gir tre stjerner.

### Python

`"*" * 3` gir tre stjerner.

## Løsning

### JavaScript

```js
// Skriver ut en linje med valgfritt antall stjerner
function showStars(count) {
    console.log("*".repeat(count));
}

showStars(3);
showStars(5);
showStars(1);
```

### Python

```python
# Skriver ut en linje med valgfritt antall stjerner
def showStars(count):
    print("*" * count)

showStars(3)
showStars(5)
showStars(1)
```

### Utskrift

```text
***
*****
*
```
