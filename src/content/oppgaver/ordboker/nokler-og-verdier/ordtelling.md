---
tittel: Tell ordene
niva: middels
rekkefolge: 2
---

Teksten er `"det regner og det blåser og det er kaldt"`.

a) Tell hvor mange ganger hvert ord er med.

b) Skriv bare ut ordene som er med mer enn én gang.

c) Hva må du gjøre for at «Det» og «det» skal telle som samme ord?

## Hint

`split()` deler teksten i en liste med ord.

## Løsning

```python
# Teller ord i en tekst
text = "det regner og det blåser og det er kaldt"
counts = {}
for word in text.split():
    counts[word] = counts.get(word, 0) + 1
for word, count in counts.items():
    if count > 1:
        print(f"{word}: {count}")
```

```text
det: 3
og: 2
```

Gjør hele teksten om til små bokstaver først: `text.lower().split()`.
