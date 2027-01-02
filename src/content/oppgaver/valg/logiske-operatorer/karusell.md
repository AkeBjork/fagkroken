---
tittel: Får du ta karusellen?
niva: middels
rekkefolge: 2
---

En karusell har disse reglene:

- Alle som er minst 140 cm høye, får kjøre.
- De som er mellom 120 og 140 cm, får kjøre sammen med en voksen.
- Ingen får kjøre når karusellen er stengt.

a) Lag variabler for høyden, om personen er sammen med en voksen, og om karusellen er åpen.

b) Skriv ut om personen får kjøre. Bruk én `if` med logiske operatorer.

c) Lag en liste over tilfellene du må teste, og test dem.

```text
God tur!
```

## Hint

Karusellen må være åpen, og så må minst én av de to høydereglene passe. Bruk parenteser rundt høydereglene.

## Løsning

### JavaScript

```js
// Sjekker reglene for karusellen
let height = 128;
let hasAdult = true;
let isOpen = true;
if (isOpen && (height >= 140 || (height >= 120 && hasAdult))) {
    console.log("God tur!");
} else {
    console.log("Du kan dessverre ikke kjøre.");
}
```

### Python

```python
# Sjekker reglene for karusellen
height = 128
hasAdult = True
isOpen = True
if isOpen and (height >= 140 or (height >= 120 and hasAdult)):
    print("God tur!")
else:
    print("Du kan dessverre ikke kjøre.")
```

### Utskrift

```text
God tur!
```

Uten parentesene ville en med høyde 128 cm og en voksen fått kjøre også når karusellen var stengt.
