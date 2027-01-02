---
quiz:
    - type: utskrift
      kode:
          sprak: js
          tekst: |
              let total = 0;
              for (let i = 1; i <= 4; i++) {
                  total += i;
              }
              console.log(total);
      svar: ['10']
      hint: Legg sammen tallene løkka går gjennom, ett om gangen.
      forklaring: Summen er 1 + 2 + 3 + 4 = 10.
    - type: utskrift
      kode:
          sprak: python
          tekst: |
              for i in range(1, 4):
                  total = 0
                  total += i
              print(total)
      svar: ['3']
      hint: Se hvor `total = 0` står. Hvor mange ganger kjører den linjen?
      forklaring: Summen settes til 0 i starten av hver runde, så bare det siste tallet blir med. `total = 0` skal stå før løkka.
    - type: flervalg
      tekst: Hva må variabelen for summen starte på?
      valg: ['0', '1', Det første tallet pluss 1, Antall tall]
      riktig: 1
      hint: Hva er summen før du har lagt til noe?
      forklaring: Før løkka er ingenting lagt til, så summen er 0.
    - type: skriv
      tekst: Summen av 5 tall er 40. Hva er gjennomsnittet?
      svar: ['8']
      hint: Del summen på antallet.
      forklaring: 40 delt på 5 er 8.
---

En løkke kan bygge opp en sum, runde for runde. Summen ligger i en variabel som lages før løkka og starter på 0.

## Slik bygges en sum

Mønsteret har tre steg: start på 0 før løkka, legg til i løkka, og bruk svaret etter løkka.

### JavaScript

```js
// Summen av tallene fra 1 til 100
let total = 0;
for (let i = 1; i <= 100; i++) {
    total += i;
}
console.log(total);
```

### Python

```python
# Summen av tallene fra 1 til 100
total = 0
for i in range(1, 101):
    total += i
print(total)
```

Ikke kall variabelen `sum`. Det er navnet på en innebygd funksjon, og den slutter å virke hvis du bruker navnet til noe annet.

### Utskrift

```text
5050
```

`total += i` betyr «legg `i` til det som allerede ligger i `total`». De tre første rundene ser slik ut:

| Runde | `i` | `total` etter runden |
|---|---|---|
| 1 | 1 | 1 |
| 2 | 2 | 3 |
| 3 | 3 | 6 |

## Gjennomsnitt

Gjennomsnittet er summen delt på antallet. Vet du ikke antallet på forhånd, teller du i samme løkke.

### JavaScript

```js
// Snittet av tallene 5, 10, 15 og 20
let total = 0;
let count = 0;
for (let i = 5; i <= 20; i += 5) {
    total += i;
    count++;
}
let average = total / count;
console.log(`Snitt: ${average}`);
```

### Python

```python
# Snittet av tallene 5, 10, 15 og 20
total = 0
count = 0
for i in range(5, 21, 5):
    total += i
    count += 1
average = total / count
print(f"Snitt: {average}")
```

### Utskrift

```text
Snitt: 12.5
```

Regn ut snittet etter løkka, ikke inne i den. Inne i løkka er summen ikke ferdig ennå.

## Vanlige feil

- **Summen nullstilles:** står `total = 0` inne i løkka, starter summen på nytt hver runde. Da sitter du igjen med bare det siste tallet.
- **Deling på 0:** er antallet 0, finnes det ikke noe gjennomsnitt. Sjekk at antallet er større enn 0 før du deler.

### JavaScript

Å dele på 0 gir ingen feilmelding. `0 / 0` blir `NaN`, som betyr «ikke et tall».

### Python

Å dele på 0 stopper programmet med `ZeroDivisionError`.
