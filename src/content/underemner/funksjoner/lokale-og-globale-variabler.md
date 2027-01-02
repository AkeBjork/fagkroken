---
quiz:
    - type: utskrift
      kode:
          sprak: js
          tekst: |
              let name = "Kaia";
              function showName() {
                  let name = "Leo";
                  console.log(name);
              }
              showName();
              console.log(name);
      svar: ["Leo\nKaia"]
      hint: Det finnes to variabler som begge heter `name`.
      forklaring: Den inne i funksjonen er lokal. Den andre blir ikke endret.
    - type: utskrift
      kode:
          sprak: python
          tekst: |
              name = "Kaia"

              def showName():
                  name = "Leo"
                  print(name)

              showName()
              print(name)
      svar: ["Leo\nKaia"]
      hint: Det finnes to variabler som begge heter `name`.
      forklaring: Tilordningen inne i funksjonen lager en lokal variabel. Den andre blir ikke endret.
    - type: flervalg
      tekst: Hvor lenge finnes en lokal variabel?
      valg: [Så lenge funksjonskallet varer, Så lenge programmet kjører, Til datamaskinen slås av, For alltid]
      riktig: 1
      hint: Hva skjer når funksjonen er ferdig?
      forklaring: Den lages når funksjonen kalles, og forsvinner når funksjonen er ferdig.
    - type: flervalg
      tekst: Du trenger en verdi fra en funksjon ute i programmet. Hva er best?
      valg: [Returnere verdien, Lage en global variabel, Skrive verdien ut, Kopiere koden ut av funksjonen]
      riktig: 1
      hint: Hvordan gir en funksjon et svar tilbake?
      forklaring: Med `return` er det tydelig hvor verdien kommer fra, og funksjonen er lett å teste.
---

Hvor en variabel lages, bestemmer hvor den kan brukes. Dette kalles skop (på engelsk scope).

## Lokale variabler

En variabel som lages inne i en funksjon, er lokal. Den finnes bare der og bare mens funksjonen kjører.

### JavaScript

```js
// result finnes bare inne i funksjonen
function double(number) {
    let result = number * 2;
    return result;
}

console.log(double(5));
```

Skriver du `console.log(result)` nederst, stopper programmet med `ReferenceError: result is not defined`.

### Python

```python
# result finnes bare inne i funksjonen
def double(number):
    result = number * 2
    return result

print(double(5))
```

Skriver du `print(result)` nederst, stopper programmet med `NameError: name 'result' is not defined`.

### Utskrift

```text
10
```

Dette er en fordel. To funksjoner kan bruke det samme navnet uten å ødelegge for hverandre.

## Globale variabler

En variabel som lages utenfor alle funksjoner, er global. Alle funksjonene kan lese den.

Globale konstanter er greit, for de endrer seg ikke. De skrives ofte med store bokstaver.

### JavaScript

```js
// Alle funksjonene kan lese konstanten
const MAX_PLAYERS = 4;

function isFull(playerCount) {
    return playerCount >= MAX_PLAYERS;
}

console.log(isFull(3));
```

```text
false
```

### Python

```python
# Alle funksjonene kan lese konstanten
MAX_PLAYERS = 4

def isFull(playerCount):
    return playerCount >= MAX_PLAYERS

print(isFull(3))
```

```text
False
```

## Unngå å endre globale variabler

Endrer mange funksjoner den samme variabelen, er det vanskelig å finne ut hvem som gjorde hva. Et kall kan også gi ulikt svar fra gang til gang.

Send heller verdien inn som argument, og få den nye tilbake med `return`:

### JavaScript

```js
// Får poengsummen inn og gir den nye tilbake
function addBonus(score, bonus) {
    return score + bonus;
}

let score = 50;
score = addBonus(score, 10);
console.log(score);
```

På en nettside kan knapper likevel trenge å endre en felles variabel, for eksempel en teller. Hold antallet lavt, og lag dem øverst i fila.

### Python

```python
# Får poengsummen inn og gir den nye tilbake
def addBonus(score, bonus):
    return score + bonus

score = 50
score = addBonus(score, 10)
print(score)
```

Nøkkelordet `global` lar en funksjon endre en global variabel. Du bør kunne lese det, men unngå det i egen kode.

### Utskrift

```text
60
```

## Samme navn to steder

En lokal variabel skjuler en global med samme navn. De er to ulike variabler, og bare den lokale blir endret.

### JavaScript

Glemmer du `let` inne i funksjonen, endres den globale i stedet. `"use strict";` øverst i fila gir feilmelding hvis variabelen ikke finnes fra før.

Variabler laget med `let` gjelder dessuten bare i kodeblokken de er laget i, for eksempel inne i en `if` eller en løkke.

### Python

Leser du en variabel og gir den en ny verdi i samme funksjon, for eksempel `score += 1`, regner Python den som lokal. Da får du `UnboundLocalError`, fordi den lokale ikke har noen verdi ennå. Løsningen er å sende verdien inn som parameter.
