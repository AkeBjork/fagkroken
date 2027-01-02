---
quiz:
    - type: utskrift
      kode:
          sprak: js
          tekst: |
              let numbers = [4, 11, 7, 15];
              let result = [];
              for (let i = 0; i < numbers.length; i++) {
                  if (numbers[i] > 10) {
                      result.push(numbers[i]);
                  }
              }
              console.log(result.length);
      svar: ['2']
      hint: Hvor mange av tallene er større enn 10?
      forklaring: 11 og 15 er større enn 10, så den nye arrayen får to elementer.
    - type: utskrift
      kode:
          sprak: python
          tekst: |
              numbers = [4, 11, 7, 15]
              result = []
              for number in numbers:
                  if number > 10:
                      result.append(number)
              print(len(result))
      svar: ['2']
      hint: Hvor mange av tallene er større enn 10?
      forklaring: 11 og 15 er større enn 10, så den nye lista får to elementer.
    - type: flervalg
      tekst: Du skal finne det største tallet i en liste med bare negative tall. Hva bør variabelen `highest` starte som?
      valg: [Det første elementet, '0', '1', Det høyeste tallet du kommer på]
      riktig: 1
      hint: Hva skjer hvis ingen av tallene er større enn startverdien?
      forklaring: Starter den på 0, blir svaret 0, selv om 0 ikke finnes i lista.
    - type: flervalg
      tekst: 'Linjen `second = first` kjøres når `first` er en liste. Hva skjer?'
      valg:
          - Begge navnene peker på den samme lista
          - Det lages en kopi av lista
          - '`first` blir tom'
          - Programmet stopper
      riktig: 1
      hint: Tenk på to navnelapper på den samme boksen.
      forklaring: Det finnes fortsatt bare én liste. Endrer du den med det ene navnet, ser du endringen med det andre også.
---

Når du går gjennom en liste, kan du lete, telle, velge ut og regne. Selve løkkene er forklart i [Gå gjennom lister og tekst](../../lokker/lister-og-tekst/). Her er mønstrene du får bruk for.

## Lage en ny liste med noen av elementene

Start med en tom liste, og legg til det som passer. Den opprinnelige lista er uendret.

### JavaScript

```js
// Velger ut prisene som er under 100 kr
let prices = [250, 80, 45, 120, 99];
let cheapPrices = [];
for (let i = 0; i < prices.length; i++) {
    if (prices[i] < 100) {
        cheapPrices.push(prices[i]);
    }
}
console.log(cheapPrices.join(", "));
```

### Python

```python
# Velger ut prisene som er under 100 kr
prices = [250, 80, 45, 120, 99]
cheapPrices = []
for price in prices:
    if price < 100:
        cheapPrices.append(price)
print(*cheapPrices, sep=", ")
```

### Utskrift

```text
80, 45, 99
```

Slik kan du også «fjerne» elementer på en trygg måte: behold resten.

## Finne det største og det minste

La det første elementet være det største så langt. Bytt det ut hver gang du finner et som er større.

### JavaScript

```js
// Finner den høyeste temperaturen
let temperatures = [-4, -7, -2, -9];
let highest = temperatures[0];
for (let i = 1; i < temperatures.length; i++) {
    if (temperatures[i] > highest) {
        highest = temperatures[i];
    }
}
console.log(highest);
```

### Python

```python
# Finner den høyeste temperaturen
temperatures = [-4, -7, -2, -9]
highest = temperatures[0]
for temperature in temperatures:
    if temperature > highest:
        highest = temperature
print(highest)
```

### Utskrift

```text
-2
```

For det minste bytter du `>` med `<`.

### JavaScript

`Math.max(...temperatures)` gir samme svar. De tre prikkene pakker ut arrayen.

### Python

`max(temperatures)` og `min(temperatures)` gir samme svar.

### Hvorfor lage det selv?

Du kan bli bedt om å vise hvordan det gjøres uten den innebygde funksjonen.

## Sortere

### JavaScript

`sort()` sorterer som tekst. Det går galt med tall, for «10» kommer før «9» i alfabetet. Gi den en funksjon som sammenligner to tall.

```js
// Sorterer tall fra minst til størst og omvendt
let numbers = [10, 9, 1, 25];
numbers.sort((a, b) => a - b);
console.log(numbers.join(", "));
numbers.sort((a, b) => b - a);
console.log(numbers.join(", "));
```

```text
1, 9, 10, 25
25, 10, 9, 1
```

`sort()` endrer selve arrayen.

### Python

`sort()` endrer selve lista, mens `sorted()` gir en ny.

```python
# Sorterer uten og med å endre lista
numbers = [10, 9, 1, 25]
print(sorted(numbers))
print(numbers)
numbers.sort(reverse=True)
print(numbers)
```

```text
[1, 9, 10, 25]
[10, 9, 1, 25]
[25, 10, 9, 1]
```

Vanlig feil: `numbers = numbers.sort()`. Da blir `numbers` til `None`.

## Kopiere en liste

Likhetstegnet lager ikke en kopi. Det gir lista ett navn til.

### JavaScript

```js
// Viser forskjellen på et nytt navn og en kopi
let points = [3, 5];
let sameList = points;
let copy = points.slice();
points.push(8);
console.log(sameList.length);
console.log(copy.length);
```

### Python

```python
# Viser forskjellen på et nytt navn og en kopi
points = [3, 5]
sameList = points
copy = points[:]
points.append(8)
print(len(sameList))
print(len(copy))
```

### Utskrift

```text
3
2
```

### Python

## En kortere skrivemåte

Listeforståelse lager en ny liste på én linje. Begge måtene er riktige, så bruk den du forstår best.

```python
# Velger ut priser under 100 kr med listeforståelse
prices = [250, 80, 45, 120, 99]
cheapPrices = [price for price in prices if price < 100]
print(cheapPrices)
```

```text
[80, 45, 99]
```
