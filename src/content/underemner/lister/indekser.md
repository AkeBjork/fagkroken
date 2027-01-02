---
quiz:
    - type: utskrift
      kode:
          sprak: js
          tekst: |
              let colors = ["rød", "grønn", "blå"];
              console.log(colors[1]);
      svar: [grønn]
      hint: Den første plassen har indeks 0.
      forklaring: Indeks 1 er den andre plassen, og der ligger «grønn».
    - type: utskrift
      kode:
          sprak: python
          tekst: |
              colors = ["rød", "grønn", "blå"]
              print(colors[-1])
      svar: [blå]
      hint: Negative indekser teller bakfra.
      forklaring: Indeks -1 er alltid det siste elementet.
    - type: flervalg
      tekst: En liste har 10 elementer. Hvilken indeks har det siste?
      valg: ['9', '10', '11', '1']
      riktig: 1
      hint: Start tellingen på 0.
      forklaring: Indeksene går fra 0 til 9, altså til antallet minus 1.
    - type: flervalg
      fag: [it1]
      tekst: Arrayen `colors` har tre elementer. Hva gir `colors[3]`?
      valg: ['`undefined`', Det siste elementet, Det første elementet, '`0`']
      riktig: 1
      hint: Finnes det noe på plass 3?
      forklaring: Indeksene er 0, 1 og 2. Plass 3 finnes ikke, og da gir JavaScript `undefined`.
---

En liste samler mange verdier i én variabel. Hver verdi kalles et element, og plassen elementet har, kalles indeksen.

## Lage en liste

Elementene står mellom firkantparenteser, med komma mellom. Gi lista et navn i flertall, så er det lett å se at den inneholder flere verdier.

### JavaScript

I JavaScript heter det en array. På norsk sier vi ofte bare liste.

```js
// Henter elementer med indeksen
let colors = ["rød", "grønn", "blå"];
console.log(colors[0]);
console.log(colors[2]);
console.log(colors.length);
```

### Python

```python
# Henter elementer med indeksen
colors = ["rød", "grønn", "blå"]
print(colors[0])
print(colors[2])
print(len(colors))
```

### Utskrift

```text
rød
blå
3
```

## Indeksen starter på 0

| Indeks | 0 | 1 | 2 |
|---|---|---|---|
| Element | rød | grønn | blå |

Indeksen sier hvor langt elementet er fra starten. Det første elementet er null steg unna. Derfor er den siste indeksen alltid én mindre enn antallet.

## Hente det siste elementet

### JavaScript

```js
// Virker uansett hvor lang arrayen er
let colors = ["rød", "grønn", "blå"];
console.log(colors[colors.length - 1]);
```

### Python

En negativ indeks teller bakfra. `-1` er det siste elementet, og `-2` er det nest siste.

```python
# Virker uansett hvor lang lista er
colors = ["rød", "grønn", "blå"]
print(colors[-1])
```

### Utskrift

```text
blå
```

## Endre et element

Du bytter ut et element ved å gi plassen en ny verdi.

### JavaScript

```js
// Bytter ut det andre elementet
let colors = ["rød", "grønn", "blå"];
colors[1] = "gul";
console.log(colors.join(", "));
```

### Python

```python
# Bytter ut det andre elementet
colors = ["rød", "grønn", "blå"]
colors[1] = "gul"
print(*colors, sep=", ")
```

### Utskrift

```text
rød, gul, blå
```

## Når indeksen ikke finnes

### JavaScript

`colors[3]` gir `undefined` når det er tre elementer. Programmet stopper ikke, så feilen viser seg ofte først senere.

### Python

`colors[3]` stopper programmet med `IndexError: list index out of range` når det er tre elementer.

### Sjekk dette

Får du denne feilen i en løkke, går løkka som regel én runde for langt.

## Hente en del av lista

### JavaScript

`slice(start, slutt)` gir en ny array. Elementet på slutt-indeksen er ikke med.

```js
// Henter elementene på indeks 1 og 2
let numbers = [10, 20, 30, 40, 50];
console.log(numbers.slice(1, 3).join(", "));
```

```text
20, 30
```

### Python

`[start:slutt]` kalles slicing og gir en ny liste. Elementet på slutt-indeksen er ikke med.

```python
# Henter ulike deler av lista
numbers = [10, 20, 30, 40, 50]
print(numbers[1:3])
print(numbers[:2])
print(numbers[-2:])
```

```text
[20, 30]
[10, 20]
[40, 50]
```

Lar du en plass stå tom, betyr det «fra starten» eller «til slutten».
