---
tittel: Fakta om et navn
niva: grunnleggende
rekkefolge: 1
---

Lag en variabel med navnet `Solveig`.

a) Skriv ut den første bokstaven.

b) Skriv ut hvor mange bokstaver navnet har.

c) Skriv ut navnet med store bokstaver.

```text
Første bokstav: S
Antall bokstaver: 7
SOLVEIG
```

## Hint

Den første bokstaven har indeks 0.

## Løsning

### JavaScript

```js
// Skriver ut fakta om et navn
let name = "Solveig";
console.log(`Første bokstav: ${name[0]}`);
console.log(`Antall bokstaver: ${name.length}`);
console.log(name.toUpperCase());
```

### Python

```python
# Skriver ut fakta om et navn
name = "Solveig"
print(f"Første bokstav: {name[0]}")
print(f"Antall bokstaver: {len(name)}")
print(name.upper())
```

### Utskrift

```text
Første bokstav: S
Antall bokstaver: 7
SOLVEIG
```
