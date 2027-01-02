---
tittel: Tell vokalene
niva: middels
rekkefolge: 2
---

a) Lag en funksjon som returnerer hvor mange vokaler en tekst har. Vokalene er a, e, i, o, u, y, æ, ø og å.

b) Store bokstaver skal også telles.

c) Bruk funksjonen til å finne hvilket av ordene «Ås», «Øyeblikk» og «Skrivebord» som har flest vokaler.

```text
Øyeblikk har flest vokaler: 4
```

## Hint

Lag en tekst med alle vokalene. For hver bokstav sjekker du om den finnes i denne teksten.

## Løsning

### JavaScript

```js
// Gir antallet vokaler i en tekst
function countVowels(text) {
    let vowels = "aeiouyæøå";
    let count = 0;
    for (let i = 0; i < text.length; i++) {
        if (vowels.includes(text[i].toLowerCase())) {
            count++;
        }
    }
    return count;
}

let words = ["Ås", "Øyeblikk", "Skrivebord"];
let bestWord = words[0];
for (let i = 1; i < words.length; i++) {
    if (countVowels(words[i]) > countVowels(bestWord)) {
        bestWord = words[i];
    }
}
console.log(`${bestWord} har flest vokaler: ${countVowels(bestWord)}`);
```

### Python

```python
# Gir antallet vokaler i en tekst
def countVowels(text):
    vowels = "aeiouyæøå"
    count = 0
    for letter in text.lower():
        if letter in vowels:
            count += 1
    return count

words = ["Ås", "Øyeblikk", "Skrivebord"]
bestWord = words[0]
for word in words:
    if countVowels(word) > countVowels(bestWord):
        bestWord = word
print(f"{bestWord} har flest vokaler: {countVowels(bestWord)}")
```

### Utskrift

```text
Øyeblikk har flest vokaler: 4
```
