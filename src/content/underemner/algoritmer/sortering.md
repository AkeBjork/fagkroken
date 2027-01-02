---
quiz:
    - type: flervalg
      tekst: Hva gjør boblesortering i hvert steg?
      valg:
          - Sammenligner to naboer og bytter hvis de står feil
          - Finner midten av lista
          - Deler lista i to
          - Trekker to tilfeldige tall
      riktig: 1
      hint: Store tall «bobler» bakover ett hakk om gangen.
      forklaring: To naboer sammenlignes, og de bytter plass når det største står først.
    - type: flervalg
      tekst: Tallene er 5, 2, 8, 1. Hvordan ser lista ut etter én hel runde med boblesortering?
      valg: ['2, 5, 1, 8', '1, 2, 5, 8', '5, 2, 1, 8', '2, 5, 8, 1']
      riktig: 1
      hint: Gå gjennom parene fra venstre, og bytt med en gang når et par står feil.
      forklaring: 5 og 2 bytter, 5 og 8 står riktig, 8 og 1 bytter. Det største tallet er nå bakerst.
    - type: flervalg
      tekst: Hva er sikkert etter den første runden med boblesortering?
      valg: [Det største tallet står bakerst, Det minste tallet står først, Hele lista er sortert, Ingenting er sikkert]
      riktig: 1
      hint: Hva skjer med det største tallet når det først er funnet?
      forklaring: Det største tallet vinner alle sammenligningene og flyttes helt til slutten.
    - type: flervalg
      tekst: Når bør du lage din egen sortering i stedet for å bruke den innebygde?
      valg: [Når du skal lære eller vise hvordan sortering virker, Alltid, Når lista er svært lang, Når tallene er negative]
      riktig: 1
      hint: Den innebygde er laget av eksperter og er svært rask.
      forklaring: I vanlige programmer er den innebygde både raskere og sikrere.
---

Sortering betyr å sette elementene i rekkefølge. Det finnes mange algoritmer for det, og her er to som er lette å forstå.

## Boblesortering

Gå gjennom lista, og sammenlign to naboer om gangen. Står de feil, bytter de plass. Etter første runde ligger det største tallet bakerst. Gjenta til alt er på plass.

Slik går den første runden med tallene 5, 2, 8 og 1:

| Steg | Sammenligner | Resultat |
|---|---|---|
| 1 | 5 og 2 | 2, 5, 8, 1 |
| 2 | 5 og 8 | 2, 5, 8, 1 |
| 3 | 8 og 1 | 2, 5, 1, 8 |

Som pseudokode:

```text
FOR hver runde fra 1 til antall elementer minus 1
    FOR hver indeks i fram til den sorterte delen
        IF element i GREATER THAN element i + 1
            bytt plass på elementene
        ENDIF
    ENDFOR
ENDFOR
```

### JavaScript

```js
// Sorterer tallene fra minst til størst med boblesortering
function bubbleSort(numbers) {
    for (let roundNumber = 1; roundNumber < numbers.length; roundNumber++) {
        for (let i = 0; i < numbers.length - roundNumber; i++) {
            if (numbers[i] > numbers[i + 1]) {
                let temporary = numbers[i];
                numbers[i] = numbers[i + 1];
                numbers[i + 1] = temporary;
            }
        }
    }
}

let values = [5, 2, 8, 1];
bubbleSort(values);
console.log(values.join(", "));
```

### Python

```python
# Sorterer tallene fra minst til størst med boblesortering
def bubbleSort(numbers):
    for roundNumber in range(1, len(numbers)):
        for i in range(len(numbers) - roundNumber):
            if numbers[i] > numbers[i + 1]:
                numbers[i], numbers[i + 1] = numbers[i + 1], numbers[i]

values = [5, 2, 8, 1]
bubbleSort(values)
print(*values, sep=", ")
```

### Utskrift

```text
1, 2, 5, 8
```

Den indre løkka blir kortere for hver runde, fordi tallene bakerst allerede er riktig plassert.

## Utvalgssortering

Finn det minste tallet, og bytt det til første plass. Finn så det minste av resten, og bytt det til andre plass. Fortsett til slutten.

### JavaScript

```js
// Sorterer ved å finne det minste av det som er igjen
function selectionSort(numbers) {
    for (let i = 0; i < numbers.length - 1; i++) {
        let lowestIndex = i;
        for (let j = i + 1; j < numbers.length; j++) {
            if (numbers[j] < numbers[lowestIndex]) {
                lowestIndex = j;
            }
        }
        let temporary = numbers[i];
        numbers[i] = numbers[lowestIndex];
        numbers[lowestIndex] = temporary;
    }
}

let values = [5, 2, 8, 1];
selectionSort(values);
console.log(values.join(", "));
```

### Python

```python
# Sorterer ved å finne det minste av det som er igjen
def selectionSort(numbers):
    for i in range(len(numbers) - 1):
        lowestIndex = i
        for j in range(i + 1, len(numbers)):
            if numbers[j] < numbers[lowestIndex]:
                lowestIndex = j
        numbers[i], numbers[lowestIndex] = numbers[lowestIndex], numbers[i]

values = [5, 2, 8, 1]
selectionSort(values)
print(*values, sep=", ")
```

### Utskrift

```text
1, 2, 5, 8
```

Husk indeksen til det minste tallet, ikke bare verdien. Ellers vet du ikke hvor du skal bytte.

## Hva brukes i virkeligheten?

Begge algoritmene har en løkke i en løkke, og de blir trege på lange lister. De innebygde sorteringene er mye raskere, så bruk dem i vanlige programmer. De er forklart i [Gå gjennom en liste](../../lister/gaa-gjennom-lister/).
