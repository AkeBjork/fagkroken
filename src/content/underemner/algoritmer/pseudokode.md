---
quiz:
    - type: flervalg
      tekst: Hva betyr `SET antall TO 0`?
      valg: [Variabelen antall får verdien 0, Programmet sjekker om antall er 0, Variabelen antall slettes, Løkka starter på 0]
      riktig: 1
      hint: Nøkkelordet er engelsk og betyr «sett … til».
      forklaring: '`SET … TO` gir en variabel en verdi.'
    - type: flervalg
      tekst: En `IF` ligger inni en `FOR`. Hvilken rekkefølge har de siste linjene?
      valg: ['ENDIF og så ENDFOR', 'ENDFOR og så ENDIF', Rekkefølgen er fri, Bare ENDFOR trengs]
      riktig: 1
      hint: Den blokken som ble åpnet sist, lukkes først.
      forklaring: '`IF` er innerst, så den må lukkes før løkka rundt.'
    - type: flervalg
      tekst: Hva er poenget med pseudokode?
      valg:
          - Å beskrive logikken uten å være bundet til et bestemt språk
          - Å få programmet til å kjøre raskere
          - Å skjule koden for andre
          - Å oversette kode til maskinspråk
      riktig: 1
      hint: Kan en datamaskin kjøre pseudokode?
      forklaring: Pseudokode er laget for mennesker. Den kan gjøres om til kode i hvilket som helst språk.
    - type: skriv
      tekst: Hvilket nøkkelord avslutter en `WHILE`-blokk?
      svar: [ENDWHILE, END WHILE]
      hint: Det er bygd opp som `ENDIF` og `ENDFOR`.
      forklaring: '`WHILE` åpner blokken, og `ENDWHILE` lukker den.'
---

En algoritme er en presis oppskrift som løser et problem steg for steg. Pseudokode er en måte å skrive oppskriften på, uten å bruke et bestemt programmeringsspråk.

Pseudokode brukes til å planlegge før du koder, og til å forklare en løsning for andre.

## Reglene

- Nøkkelordene er på engelsk med store bokstaver. Resten er på norsk.
- Alt som står inni en blokk, har innrykk.
- Hver blokk lukkes: `IF` med `ENDIF`, `FOR` med `ENDFOR` og `WHILE` med `ENDWHILE`.
- Teksten skal være så presis at en annen kan skrive koden ut fra den.

## De viktigste nøkkelordene

| Nøkkelord | Betyr |
|---|---|
| `SET … TO` | gi en variabel en verdi |
| `READ` | les inn en verdi |
| `DISPLAY` | vis noe på skjermen |
| `INCREMENT`, `DECREMENT` | øk med 1, minsk med 1 |
| `IF … ELSE IF … ELSE … ENDIF` | valg |
| `FOR … ENDFOR` | løkke over elementer eller et bestemt antall ganger |
| `WHILE … ENDWHILE` | løkke så lenge noe er sant |
| `REPEAT … UNTIL` | løkke som kjøres minst én gang, til noe er sant |
| `FUNCTION … RETURN … ENDFUNCTION` | funksjon |
| `CALL … RETURNING` | kall en funksjon og ta imot svaret |
| `BEGIN … EXCEPTION … WHEN … END` | håndter en feil |

Sammenligninger skrives med ord: `EQUAL TO`, `GREATER THAN`, `LESSER THAN`, `AND`, `OR` og `NOT`.

## Fra pseudokode til kode

Denne algoritmen teller hvor mange tall i en liste som er større enn 10.

```text
SET antall TO 0
FOR hvert tall i listen
    IF tall GREATER THAN 10
        INCREMENT antall
    ENDIF
ENDFOR
DISPLAY antall
```

Hver linje har en tydelig plass i den ferdige koden:

### JavaScript

```js
// Teller tallene som er større enn 10
let numbers = [4, 15, 11, 3, 20];
let count = 0;
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > 10) {
        count++;
    }
}
console.log(count);
```

### Python

```python
# Teller tallene som er større enn 10
numbers = [4, 15, 11, 3, 20]
count = 0
for number in numbers:
    if number > 10:
        count += 1
print(count)
```

### Utskrift

```text
3
```

## Et valg med flere grener

```text
READ alder
IF alder LESSER THAN 6
    DISPLAY "Gratis"
ELSE IF alder LESSER THAN 18
    DISPLAY "Barnebillett"
ELSE
    DISPLAY "Voksenbillett"
ENDIF
```

## Følg koden med en sporingstabell

Skal du finne ut hva pseudokode viser, lager du en tabell med én kolonne for hver runde. Skriv ned verdien av variablene underveis.

```text
SET s TO 0
FOR hvert tall i fra og med 1 til og med 4
    IF i % 2 EQUAL TO 0
        SET s TO s + i
    ELSE
        SET s TO s - i
    ENDIF
ENDFOR
DISPLAY s
```

| i | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| partall? | nei | ja | nei | ja |
| s | -1 | 1 | -2 | 2 |

Programmet viser 2. «Fra og med … til og med» betyr at begge grensene er med.

## Sjekk pseudokoden din

1. Er nøkkelordene på engelsk med store bokstaver?
2. Har alle blokkene innrykk og en slutt?
3. Er den fri for kode fra et bestemt språk?
4. Bruker du samme skrivemåte hele veien?
