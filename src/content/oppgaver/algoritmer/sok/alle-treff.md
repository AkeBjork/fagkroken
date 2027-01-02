---
tittel: Alle treffene
niva: middels
rekkefolge: 2
---

Et vanlig søk stopper på det første treffet. Nå skal du finne alle.

a) Lag en funksjon som får en liste med tall og en verdi, og som returnerer en liste med indeksene til alle treffene.

b) Hva returnerer funksjonen når verdien ikke finnes? Hvorfor er det et godt svar?

Med tallene 4, 7, 4, 1, 4 og verdien 4:

```text
0, 2, 4
```

## Hint

Start med en tom liste. Funksjonen skal ikke returnere før hele løkka er ferdig.

## Løsning

### JavaScript

```js
// Gir indeksene til alle treffene
function findAll(numbers, target) {
    let matches = [];
    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] === target) {
            matches.push(i);
        }
    }
    return matches;
}

console.log(findAll([4, 7, 4, 1, 4], 4).join(", "));
```

### Python

```python
# Gir indeksene til alle treffene
def findAll(numbers, target):
    matches = []
    for i in range(len(numbers)):
        if numbers[i] == target:
            matches.append(i)
    return matches

print(*findAll([4, 7, 4, 1, 4], 4), sep=", ")
```

### Utskrift

```text
0, 2, 4
```

Uten treff returneres en tom liste. Da kan resten av programmet behandle svaret likt, uansett hvor mange treff det er.
