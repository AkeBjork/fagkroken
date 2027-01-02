---
tittel: Finnes navnet?
niva: grunnleggende
rekkefolge: 1
---

a) Lag en funksjon som får en liste med navn og et navn å lete etter. Den skal returnere sant eller usant.

b) Bruk en løkke, ikke en innebygd metode.

c) Test med et navn som finnes, og et som ikke finnes.

## Hint

Når kan du være sikker på at navnet ikke finnes? Ikke før alle er sjekket.

## Løsning

### JavaScript

```js
// Sjekker om et navn finnes i arrayen
function hasName(names, target) {
    for (let i = 0; i < names.length; i++) {
        if (names[i] === target) {
            return true;
        }
    }
    return false;
}

let names = ["Sara", "Emil", "Zain"];
console.log(hasName(names, "Zain"));
console.log(hasName(names, "Olav"));
```

```text
true
false
```

### Python

```python
# Sjekker om et navn finnes i lista
def hasName(names, target):
    for name in names:
        if name == target:
            return True
    return False

names = ["Sara", "Emil", "Zain"]
print(hasName(names, "Zain"))
print(hasName(names, "Olav"))
```

```text
True
False
```
