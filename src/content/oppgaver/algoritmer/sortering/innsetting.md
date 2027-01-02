---
tittel: Sorter som en kortstokk
niva: utfordring
rekkefolge: 3
---

Når du får kort på hånden, setter du hvert nye kort inn på riktig plass blant dem du allerede har. Algoritmen heter innsettingssortering.

a) Skriv pseudokode for idéen.

b) Lag en funksjon som får en liste og returnerer en ny, sortert liste. Den første lista skal ikke endres.

c) Test med 6, 2, 9, 2, 4.

```text
2, 2, 4, 6, 9
```

## Hint

Start med en tom liste. For hvert tall leter du etter den første plassen der det som ligger der, er større. Sett tallet inn der.

## Løsning

```text
SET sortert TO en tom liste
FOR hvert tall i listen
    SET plass TO 0
    WHILE plass er innenfor sortert AND NOT sortert[plass] GREATER THAN tall
        INCREMENT plass
    ENDWHILE
    sett inn tall på plass i sortert
ENDFOR
RETURN sortert
```

### JavaScript

```js
// Gir en ny array der hvert tall er satt inn på riktig plass
function insertionSort(numbers) {
    let result = [];
    for (let i = 0; i < numbers.length; i++) {
        let position = 0;
        while (position < result.length && result[position] <= numbers[i]) {
            position++;
        }
        result.splice(position, 0, numbers[i]);
    }
    return result;
}

console.log(insertionSort([6, 2, 9, 2, 4]).join(", "));
```

### Python

```python
# Gir en ny liste der hvert tall er satt inn på riktig plass
def insertionSort(numbers):
    result = []
    for number in numbers:
        position = 0
        while position < len(result) and result[position] <= number:
            position += 1
        result.insert(position, number)
    return result

print(*insertionSort([6, 2, 9, 2, 4]), sep=", ")
```

### Utskrift

```text
2, 2, 4, 6, 9
```
