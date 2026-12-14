---
kvalitetssikret: false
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

*Plassholdertekst for å teste strukturen. Den byttes ut i iterasjon 5.*

En `for`-løkke gjentar kode et bestemt antall ganger.

## JavaScript

```js
// Skriver ut tallene fra 1 til 5
for (let number = 1; number <= 5; number++) {
    console.log(`Tall: ${number}`);
}
```

## Python

```python
# Skriver ut tallene fra 1 til 5
for number in range(1, 6):
    print(f"Tall: {number}")
```
