---
tittel: De lange ordene
niva: grunnleggende
rekkefolge: 1
---

Du har denne lista med ord: «katt», «elefant», «mus», «krokodille», «hest».

a) Lag en ny liste med ordene som har mer enn fire bokstaver.

b) Skriv ut den nye lista og hvor mange ord den har.

```text
elefant, krokodille
2 ord
```

## Hint

Lag en tom liste før løkka. Lengden på et ord finner du på samme måte som lengden på en liste.

## Løsning

### JavaScript

```js
// Velger ut ordene med mer enn fire bokstaver
let words = ["katt", "elefant", "mus", "krokodille", "hest"];
let longWords = [];
for (let i = 0; i < words.length; i++) {
    if (words[i].length > 4) {
        longWords.push(words[i]);
    }
}
console.log(longWords.join(", "));
console.log(`${longWords.length} ord`);
```

### Python

```python
# Velger ut ordene med mer enn fire bokstaver
words = ["katt", "elefant", "mus", "krokodille", "hest"]
longWords = []
for word in words:
    if len(word) > 4:
        longWords.append(word)
print(*longWords, sep=", ")
print(f"{len(longWords)} ord")
```

### Utskrift

```text
elefant, krokodille
2 ord
```
