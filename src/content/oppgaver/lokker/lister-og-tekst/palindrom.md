---
tittel: Likt begge veier
niva: utfordring
rekkefolge: 3
---

Et palindrom er et ord som er likt forlengs og baklengs, for eksempel «radar» og «redder».

a) Lag en løkke som bygger ordet baklengs, bokstav for bokstav.

b) Sammenlign det med ordet du startet med.

c) Test alle ordene i en liste: radar, python, redder og Anna. Store og små bokstaver skal regnes som like.

```text
radar: ja
python: nei
redder: ja
Anna: ja
```

## Hint

Legg hver nye bokstav foran det du har bygd så langt, ikke bak.

Gjør ordet om til små bokstaver før du snur det, men skriv ut ordet slik det var.

## Løsning

### JavaScript

```js
// Sjekker hvilke ord som er like begge veier
let words = ["radar", "python", "redder", "Anna"];
for (let i = 0; i < words.length; i++) {
    let word = words[i].toLowerCase();
    let reversedWord = "";
    for (let j = 0; j < word.length; j++) {
        reversedWord = word[j] + reversedWord;
    }
    if (word === reversedWord) {
        console.log(`${words[i]}: ja`);
    } else {
        console.log(`${words[i]}: nei`);
    }
}
```

### Python

```python
# Sjekker hvilke ord som er like begge veier
words = ["radar", "python", "redder", "Anna"]
for originalWord in words:
    word = originalWord.lower()
    reversedWord = ""
    for letter in word:
        reversedWord = letter + reversedWord
    if word == reversedWord:
        print(f"{originalWord}: ja")
    else:
        print(f"{originalWord}: nei")
```

### Utskrift

```text
radar: ja
python: nei
redder: ja
Anna: ja
```

Når bokstavene legges foran hverandre, havner den første bokstaven sist. «radar» blir bygd slik: r, ar, dar, adar, radar.
