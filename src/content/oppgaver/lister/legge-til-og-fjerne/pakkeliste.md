---
tittel: Pakkeliste
niva: grunnleggende
rekkefolge: 1
---

Du skal på tur og har pakket «sovepose», «kniv» og «kart».

a) Legg til «matpakke» bakerst.

b) Fjern det første elementet.

c) Skriv ut lista og hvor mange ting den har.

```text
kniv, kart, matpakke
3 ting
```

## Hint

Du trenger én metode for å legge til og én for å fjerne. Se i tabellene i forklaringen.

## Løsning

### JavaScript

```js
// Endrer pakkelisten
let items = ["sovepose", "kniv", "kart"];
items.push("matpakke");
items.splice(0, 1);
console.log(items.join(", "));
console.log(`${items.length} ting`);
```

### Python

```python
# Endrer pakkelisten
items = ["sovepose", "kniv", "kart"]
items.append("matpakke")
items.pop(0)
print(*items, sep=", ")
print(f"{len(items)} ting")
```

### Utskrift

```text
kniv, kart, matpakke
3 ting
```
