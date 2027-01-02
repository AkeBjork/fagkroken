---
tittel: En personlig hilsen
niva: grunnleggende
rekkefolge: 1
inndata: [Nora, sjakk]
---

a) Spør brukeren om navn og hobby.

b) Skriv ut en setning som bruker begge svarene.

Skriver brukeren `Nora` og `sjakk`, kan setningen bli slik:

```text
Hei, Nora! Så gøy at du liker sjakk.
```

## Hint

Lagre hvert svar i sin egen variabel, og sett begge inn i den samme teksten.

## Løsning

### JavaScript

```js
// Hilser med navn og hobby
let name = prompt("Hva heter du?");
let hobby = prompt("Hva liker du å gjøre?");
console.log(`Hei, ${name}! Så gøy at du liker ${hobby}.`);
```

### Python

```python
# Hilser med navn og hobby
name = input("Hva heter du? ")
hobby = input("Hva liker du å gjøre? ")
print(f"Hei, {name}! Så gøy at du liker {hobby}.")
```
