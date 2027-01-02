---
quiz:
    - type: flervalg
      tekst: Brukeren skriver 17. Hvilken datatype får programmet?
      valg: [Tekst, Heltall, Desimaltall, Boolsk]
      riktig: 1
      hint: Programmet vet ikke om brukeren har tenkt å skrive et tall eller et ord.
      forklaring: Det brukeren skriver, er alltid tekst. Skal du regne med det, må det gjøres om til et tall.
    - type: flervalg
      fag: [it2]
      tekst: '`int(input("Alder: "))` kjøres. Hva skjer først?'
      valg:
          - Programmet viser spørsmålet og venter på svar
          - Teksten gjøres om til et tall
          - Svaret skrives ut
          - Programmet stopper
      riktig: 1
      hint: Den innerste parentesen regnes ut først.
      forklaring: '`input` kjører først og gir en tekst. Så gjør `int` om teksten til et heltall.'
    - type: flervalg
      fag: [it1]
      tekst: Hva gir `prompt()` hvis brukeren trykker på Avbryt?
      valg: ['`null`', En tom tekst, '0', '`true`']
      riktig: 1
      hint: Det finnes en egen verdi for «ingen verdi».
      forklaring: Avbryt gir `null`. OK uten å skrive noe gir en tom tekst.
    - type: flervalg
      tekst: Brukeren skriver 2 og 3, og programmet skriver ut 23. Hva er feil?
      valg:
          - Svarene er ikke gjort om til tall
          - Variablene har feil navn
          - Programmet ganger i stedet for å legge sammen
          - Brukeren skrev feil
      riktig: 1
      hint: Hva gjør `+` med to tekster?
      forklaring: To tekster blir skjøtet sammen. Gjør dem om til tall først.
---

Et program blir mer nyttig når brukeren kan gi det informasjon. Det brukeren skriver, kalles input. Det er alltid tekst, også når brukeren skriver siffer.

## Spør brukeren

### JavaScript

`prompt` viser et lite vindu med et spørsmål og et felt. Svaret kan lagres i en variabel.

```js
// Spør etter navnet og hilser
let name = prompt("Hva heter du?");
console.log(`Hei, ${name}!`);
```

`prompt` er fin når du øver. På en ekte nettside bruker du et felt i HTML-koden. Det står mer om det under Interaktive nettsider.

### Python

`input` viser spørsmålet i terminalen og venter til brukeren trykker Enter. Ta med et mellomrom til slutt, så svaret ikke står klemt inntil spørsmålet.

```python
# Spør etter navnet og hilser
name = input("Hva heter du? ")
print(f"Hei, {name}!")
```

## Når svaret skal være et tall

Gjør om svaret til et tall før du regner med det.

### JavaScript

```js
// Regner ut alderen om ti år
let age = Number(prompt("Hvor gammel er du?"));
console.log(`Om ti år er du ${age + 10} år.`);
```

Uten `Number` blir svaret feil: `"16" + 10` gir `1610`.

### Python

```python
# Regner ut alderen om ti år
age = int(input("Hvor gammel er du? "))
print(f"Om ti år er du {age + 10} år.")
```

Bruk `float` i stedet for `int` når svaret kan være et desimaltall. Uten `int` stopper programmet med `TypeError`, fordi tekst og tall ikke kan legges sammen.

## Brukeren skriver ikke alltid det du venter

Skriver brukeren `seksten`, kan ikke teksten gjøres om til et tall.

### JavaScript

`Number("seksten")` gir `NaN`, og programmet fortsetter. Sjekk svaret med `Number.isNaN(age)`, som er `true` når det ikke ble et tall.

### Python

`int("seksten")` stopper programmet med `ValueError`. Under Løkker lærer du å bruke `try` og `except` til å spørre på nytt.

## Gode spørsmål

- Si hva slags svar du vil ha: «Vekt i kilo» er bedre enn «Vekt».
- Gi et eksempel når formatet er viktig, som «Dato (for eksempel 24.12)».
- Spør aldri om passord eller andre hemmeligheter i et øvingsprogram.
