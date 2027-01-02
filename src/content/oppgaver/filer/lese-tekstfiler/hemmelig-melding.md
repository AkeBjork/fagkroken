---
tittel: En hemmelig melding
niva: utfordring
rekkefolge: 3
---

Filen `melding.txt` inneholder en melding der hver bokstav er flyttet tre plasser fram i alfabetet (a blir d):

```text
prw phj yhg iorghq
```

a) Lag en funksjon som flytter en bokstav tre plasser tilbake. Mellomrom skal stå uendret.

b) Les filen, og skriv ut den ekte meldingen.

c) Hvorfor er dette en dårlig måte å beskytte en hemmelighet på?

## Hint

`"abc".index("c")` gir plassen til en bokstav i alfabetet. `% 26` gjør at a går rundt til x.

## Løsning

```python
# Leser en fil og flytter bokstavene tilbake
from pathlib import Path

FILE = Path(__file__).resolve().parent / "melding.txt"
ALPHABET = "abcdefghijklmnopqrstuvwxyz"

def decodeLetter(letter):
    if letter not in ALPHABET:
        return letter
    return ALPHABET[(ALPHABET.index(letter) - 3) % 26]

with open(FILE, encoding="utf-8") as file:
    secretText = file.read().strip()

plainText = ""
for letter in secretText:
    plainText += decodeLetter(letter)
print(plainText)
```

```text
mot meg ved floden
```

Det finnes bare 25 måter å flytte alfabetet på. Et program prøver alle på et øyeblikk.
