---
tittel: Det lengste ordet
niva: middels
rekkefolge: 2
---

Lag et program som finner det lengste ordet i en liste. Bruk ordene sol, regnbue, sky og tåke.

a) Gå gjennom lista og skriv ut hvert ord sammen med antall bokstaver.

b) Finn det lengste ordet, og skriv det ut til slutt.

```text
sol: 3
regnbue: 7
sky: 3
tåke: 4
Lengst: regnbue
```

## Hint

Lag en variabel for det lengste ordet så langt, og la den starte på det første ordet i lista. Bytt den ut hver gang du finner et ord som er lengre.

## Løsning 1

### JavaScript

```js
// Finner det lengste ordet i en liste
let words = ["sol", "regnbue", "sky", "tåke"];
let longestWord = words[0];
for (let i = 0; i < words.length; i++) {
    console.log(`${words[i]}: ${words[i].length}`);
    if (words[i].length > longestWord.length) {
        longestWord = words[i];
    }
}
console.log(`Lengst: ${longestWord}`);
```

### Python

```python
# Finner det lengste ordet i en liste
words = ["sol", "regnbue", "sky", "tåke"]
longestWord = words[0]
for word in words:
    print(f"{word}: {len(word)}")
    if len(word) > len(longestWord):
        longestWord = word
print(f"Lengst: {longestWord}")
```

### Utskrift

```text
sol: 3
regnbue: 7
sky: 3
tåke: 4
Lengst: regnbue
```

## Løsning 2

Her lagres plassen til det lengste ordet i stedet for selve ordet. Det er nyttig hvis du også skal vite hvor i lista det står.

### JavaScript

```js
// Finner plassen til det lengste ordet
let words = ["sol", "regnbue", "sky", "tåke"];
let longestIndex = 0;
for (let i = 1; i < words.length; i++) {
    if (words[i].length > words[longestIndex].length) {
        longestIndex = i;
    }
}
console.log(`Lengst: ${words[longestIndex]} (plass ${longestIndex})`);
```

### Python

```python
# Finner plassen til det lengste ordet
words = ["sol", "regnbue", "sky", "tåke"]
longestIndex = 0
for i in range(1, len(words)):
    if len(words[i]) > len(words[longestIndex]):
        longestIndex = i
print(f"Lengst: {words[longestIndex]} (plass {longestIndex})")
```

### Utskrift

```text
Lengst: regnbue (plass 1)
```
