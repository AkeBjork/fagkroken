---
tittel: Stein, saks, papir
niva: utfordring
rekkefolge: 3
---

Lag et program som avgjør hvem som vinner i stein, saks, papir. Stein slår saks, saks slår papir, og papir slår stein.

a) Lagre valgene til to spillere i hver sin variabel, for eksempel «saks» og «papir».

b) Skriv ut om det er uavgjort, eller hvem som vinner.

c) Hvor mange ulike kombinasjoner må du teste for å være sikker på at programmet er riktig?

```text
Spiller 1 vinner.
```

## Hint

Sjekk uavgjort først. Da er det bare seks kombinasjoner igjen, og spiller 1 vinner i tre av dem.

Et valg inni et annet valg kan gjøre koden ryddig: hva valgte spiller 1, og hva slår det?

## Løsning

### JavaScript

```js
// Avgjør en runde stein, saks, papir
let firstChoice = "saks";
let secondChoice = "papir";
let loser = "";

// Finner det som firstChoice slår
if (firstChoice === "stein") {
    loser = "saks";
} else if (firstChoice === "saks") {
    loser = "papir";
} else {
    loser = "stein";
}

if (firstChoice === secondChoice) {
    console.log("Uavgjort.");
} else if (secondChoice === loser) {
    console.log("Spiller 1 vinner.");
} else {
    console.log("Spiller 2 vinner.");
}
```

### Python

```python
# Avgjør en runde stein, saks, papir
firstChoice = "saks"
secondChoice = "papir"
loser = ""

# Finner det som firstChoice slår
if firstChoice == "stein":
    loser = "saks"
elif firstChoice == "saks":
    loser = "papir"
else:
    loser = "stein"

if firstChoice == secondChoice:
    print("Uavgjort.")
elif secondChoice == loser:
    print("Spiller 1 vinner.")
else:
    print("Spiller 2 vinner.")
```

### Utskrift

```text
Spiller 1 vinner.
```

Det er 3 · 3 = 9 kombinasjoner, så alle kan testes.
