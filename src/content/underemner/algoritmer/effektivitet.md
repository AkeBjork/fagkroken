---
quiz:
    - type: flervalg
      tekst: Du dobler antallet elementer i en liste. Hva skjer med arbeidet i én vanlig løkke gjennom lista?
      valg: [Det dobles, Det er uendret, Det blir fire ganger så stort, Det halveres]
      riktig: 1
      hint: Løkka gjør én runde for hvert element.
      forklaring: Dobbelt så mange elementer gir dobbelt så mange runder. Det kalles lineær økning.
    - type: flervalg
      tekst: Hva skjer med arbeidet når du dobler antallet i en løkke inni en løkke?
      valg: [Det blir fire ganger så stort, Det dobles, Det blir åtte ganger så stort, Det er uendret]
      riktig: 1
      hint: Begge løkkene får dobbelt så mange runder.
      forklaring: 2 · 2 = 4. Det kalles kvadratisk økning.
    - type: flervalg
      tekst: Hva er viktigst først når du skriver kode?
      valg: [At den er riktig og lett å lese, At den er så kort som mulig, At den er så rask som mulig, At den ikke har funksjoner]
      riktig: 1
      hint: Hva er en rask kode verdt hvis svaret er feil?
      forklaring: Riktig og lesbar først. Gjør den raskere bare når du merker at den er for treg.
    - type: flervalg
      tekst: Hva må en funksjon som kaller seg selv, alltid ha?
      valg: [En test som gjør at den stopper, To parametere, En løkke, En global variabel]
      riktig: 1
      hint: Hva skjer hvis den aldri slutter å kalle seg selv?
      forklaring: Uten en stopp-test fortsetter kallene til programmet går tom for plass.
---

To programmer kan gi samme svar, men bruke svært ulik tid. Effektivitet handler om hvordan arbeidet vokser når det blir mer data.

## Tell hvor mange ganger koden kjøres

Tiden i sekunder avhenger av maskinen. Det som teller, er hvor mange runder som trengs når antallet elementer, n, øker.

| Kode | n = 10 | n = 20 | n = 40 | Økning |
|---|---|---|---|---|
| hente ett element med indeks | 1 | 1 | 1 | konstant |
| én løkke | 10 | 20 | 40 | lineær |
| løkke i løkke | 100 | 400 | 1600 | kvadratisk |

Binærsøk er også spesielt: antallet runder øker bare med 1 når lista dobles.

## Se det i praksis

### JavaScript

```js
// Teller runder i én løkke og i en løkke i en løkke
function countRounds(n) {
    let single = 0;
    let double = 0;
    for (let i = 0; i < n; i++) {
        single++;
        for (let j = 0; j < n; j++) {
            double++;
        }
    }
    return `${n}: ${single} og ${double}`;
}

console.log(countRounds(10));
console.log(countRounds(20));
console.log(countRounds(40));
```

### Python

```python
# Teller runder i én løkke og i en løkke i en løkke
def countRounds(n):
    single = 0
    double = 0
    for i in range(n):
        single += 1
        for j in range(n):
            double += 1
    return f"{n}: {single} og {double}"

print(countRounds(10))
print(countRounds(20))
print(countRounds(40))
```

### Utskrift

```text
10: 10 og 100
20: 20 og 400
40: 40 og 1600
```

## Måle tiden

Mål på samme maskin, og gjør det flere ganger. Andre programmer som kjører, påvirker tiden.

### JavaScript

```js
// Måler tiden en løkke bruker
console.time("summering");
let total = 0;
for (let i = 0; i < 1000000; i++) {
    total += i;
}
console.timeEnd("summering");
```

### Python

```python
# Måler tiden en løkke bruker
import time as t

start = t.perf_counter()
total = 0
for i in range(1000000):
    total += i
print(f"{t.perf_counter() - start:.3f} sekunder")
```

## Skriv kode som er lett å lese

Riktig og lesbar kode kommer først. De fleste programmer er raske nok.

- **Gode navn:** `ticketPrice` sier mer enn `p`.
- **Struktur:** funksjoner med én oppgave hver, og en blank linje mellom delene.
- **Korte kommentarer:** si hvorfor, ikke gjenta koden.
- **Ingen kopier:** bruk løkker og funksjoner i stedet for å lime inn.

Er programmet for tregt, leter du etter en løkke i en løkke eller arbeid som gjøres flere ganger enn nødvendig.

## Rekursjon

En rekursiv funksjon kaller seg selv med et mindre problem. Den må ha en test som gjør at den stopper.

### JavaScript

```js
// Legger sammen tallene fra n ned til 1
function sumDown(n) {
    if (n <= 1) {
        return n;
    }
    return n + sumDown(n - 1);
}

console.log(sumDown(4));
```

### Python

```python
# Legger sammen tallene fra n ned til 1
def sumDown(n):
    if n <= 1:
        return n
    return n + sumDown(n - 1)

print(sumDown(4))
```

### Utskrift

```text
10
```

Kallene er 4 + 3 + 2 + 1. Rekursjon kan være elegant, men noen rekursive løsninger gjør det samme arbeidet om igjen mange ganger og blir svært trege.

## Big O

Big O er en kort skrivemåte for hvordan arbeidet vokser. O(1) er konstant, O(log n) er som binærsøk, O(n) er lineær, og O(n²) er kvadratisk.
