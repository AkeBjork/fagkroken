---
quiz:
    - type: utskrift
      kode:
          sprak: js
          tekst: |
              let totalAmount = 0;
              for (let number = 1; number <= 4; number++) {
                  totalAmount += number;
              }
              console.log(totalAmount);
      svar: ['10']
      hint: Skriv ned verdien av `totalAmount` etter hver runde. Løkka kjører for tallene 1, 2, 3 og 4.
      forklaring: Løkka legger sammen 1 + 2 + 3 + 4. Summen er 10, og den skrives ut etter løkka.
    - type: utskrift
      kode:
          sprak: python
          tekst: |
              for number in range(1, 4):
                  print(f"Runde {number}")
      svar: ["Runde 1\nRunde 2\nRunde 3"]
      hint: '`range(1, 4)` starter på 1 og stopper før 4. Hver runde skriver ut én linje.'
      forklaring: Løkka går gjennom 1, 2 og 3, så programmet skriver ut tre linjer.
    - type: flervalg
      tekst: Når passer en for-løkke best?
      valg:
          - Når du vet hvor mange ganger koden skal gjentas
          - Når koden skal gjentas til brukeren skriver «stopp»
          - Når programmet skal velge mellom to muligheter
          - Når du skal lagre en verdi til senere
      riktig: 1
      hint: En for-løkke teller seg gjennom et bestemt antall runder. Når vet du antallet på forhånd?
      forklaring: En for-løkke passer når antallet runder er kjent. Når du ikke vet antallet, passer en while-løkke bedre.
    - type: skriv
      fag: [it1]
      tekst: 'Løkka `for (let number = 0; number < ?; number++)` skal kjøre fem ganger. Hvilket tall skal stå der spørsmålstegnet er?'
      svar: ['5']
      hint: Løkka starter på 0. Tell rundene 0, 1, 2 … og se når betingelsen blir usann.
      forklaring: Med `number < 5` kjører løkka for 0, 1, 2, 3 og 4. Det er fem runder.
    - type: skriv
      fag: [it2]
      tekst: Hvilket tall må stå i `range( )` for at løkka skal gå gjennom 0, 1, 2, 3 og 4?
      svar: ['5']
      hint: '`range` starter på 0 og stopper før tallet du skriver.'
      forklaring: '`range(5)` gir 0, 1, 2, 3 og 4. Tallet 5 er ikke med.'
---

En `for`-løkke gjentar kode et bestemt antall ganger. Den passer når du vet hvor mange ganger koden skal kjøre, for eksempel «skriv ut tallene fra 1 til 10». Én runde i løkka kalles en iterasjon.

## Slik ser en for-løkke ut

### JavaScript

Parentesen etter `for` har tre deler, skilt med semikolon.

```js
// Skriver ut tallene fra 1 til 5
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
```

| Del | Betyr |
|---|---|
| `let i = 1` | Start: telleren begynner på 1. |
| `i <= 5` | Test: løkka kjører så lenge dette er `true`. |
| `i++` | Endring: telleren øker med 1 etter hver runde. |

Skriv alltid `let` foran telleren. Uten `let` finnes variabelen også etter løkka, og det kan gi feil senere i programmet.

### Python

`range` lager tallene som løkka går gjennom.

```python
# Skriver ut tallene fra 1 til 5
for i in range(1, 6):
    print(i)
```

`range(1, 6)` gir tallene 1, 2, 3, 4 og 5. Det første tallet er med, men løkka stopper før det siste. Med bare ett tall starter `range` på 0: `range(5)` gir 0, 1, 2, 3 og 4.

### Utskrift

```text
1
2
3
4
5
```

## Telle med andre steg

Løkka kan telle med for eksempel 2 om gangen, eller telle nedover.

### JavaScript

Endringen bestemmer steget. `i += 2` teller med 2, og `i--` teller nedover med 1.

```js
// Partallene fra 2 til 10
for (let i = 2; i <= 10; i += 2) {
    console.log(i);
}

// Nedtelling fra 3 til 1
for (let i = 3; i >= 1; i--) {
    console.log(i);
}
```

### Python

`range` kan ha tre tall: start, slutt og steg. Et negativt steg teller nedover. Sluttallet er fortsatt ikke med.

```python
# Partallene fra 2 til 10
for i in range(2, 11, 2):
    print(i)

# Nedtelling fra 3 til 1
for i in range(3, 0, -1):
    print(i)
```

### Utskrift

```text
2
4
6
8
10
3
2
1
```

## Vanlig feil: én runde for mye eller for lite

### JavaScript

`i < 5` og `i <= 5` gir ulikt antall runder. Starter telleren på 0, gir `i < 5` fem runder: 0, 1, 2, 3 og 4. Starter den på 1, trenger du `i <= 5` for å få fem runder.

### Python

Sluttallet i `range` er ikke med. Skal 10 være med, skriver du `range(1, 11)`.

## Navnet på telleren

`i` er et vanlig navn på telleren. Er det en løkke inni en annen løkke, heter den neste telleren ofte `j`. Korte navn er greit for en teller som bare brukes i løkka. Ellers skal navnet si hva variabelen inneholder.
