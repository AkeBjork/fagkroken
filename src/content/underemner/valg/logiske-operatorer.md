---
quiz:
    - type: utskrift
      kode:
          sprak: js
          tekst: |
              let age = 16;
              let hasTicket = true;
              console.log(age >= 18 && hasTicket);
      svar: ['false']
      hint: '`&&` krever at begge sidene er sanne.'
      forklaring: Alderen er under 18, så den ene siden er usann. Da er hele uttrykket usant.
    - type: utskrift
      kode:
          sprak: python
          tekst: |
              age = 16
              hasTicket = True
              print(age >= 18 or hasTicket)
      svar: ['True']
      hint: '`or` trenger bare at én av sidene er sann.'
      forklaring: '`hasTicket` er sann, og det er nok.'
    - type: flervalg
      tekst: En rabatt gjelder for dem under 12 og for dem over 67. Hva skal stå mellom de to testene?
      valg: [Eller, Og, Ikke, Lik]
      riktig: 1
      hint: Kan noen være både under 12 og over 67?
      forklaring: Ingen kan oppfylle begge kravene samtidig, så det må holde med ett av dem.
    - type: flervalg
      tekst: '`isOpen` er usann. Hva er det motsatte av `isOpen`?'
      valg: [Sann, Usann, Tom, '0']
      riktig: 1
      hint: «Ikke usant» er det samme som …
      forklaring: «Ikke» snur verdien, så usann blir sann.
---

Logiske operatorer setter sammen flere betingelser til én.

## Og, eller, ikke

### JavaScript

| Operator | Betyr | Sant når |
|---|---|---|
| `&&` | og | begge sidene er sanne |
| `\|\|` | eller | minst én side er sann |
| `!` | ikke | verdien er usann |

### Python

| Operator | Betyr | Sant når |
|---|---|---|
| `and` | og | begge sidene er sanne |
| `or` | eller | minst én side er sann |
| `not` | ikke | verdien er usann |

### Alle mulighetene

| A | B | A og B | A eller B |
|---|---|---|---|
| sann | sann | sann | sann |
| sann | usann | usann | sann |
| usann | sann | usann | sann |
| usann | usann | usann | usann |

Merk at «eller» også er sann når begge er sanne.

## I et valg

### JavaScript

```js
// Sjekker om gjesten slipper inn
let age = 19;
let hasTicket = true;
if (age >= 18 && hasTicket) {
    console.log("Velkommen inn!");
} else {
    console.log("Du slipper dessverre ikke inn.");
}
```

### Python

```python
# Sjekker om gjesten slipper inn
age = 19
hasTicket = True
if age >= 18 and hasTicket:
    print("Velkommen inn!")
else:
    print("Du slipper dessverre ikke inn.")
```

### Utskrift

```text
Velkommen inn!
```

`hasTicket` er allerede sann eller usann. Derfor kan den stå alene, uten å sammenlignes med noe.

## Sjekke om et tall er i et område

Et tall ligger mellom to grenser når det er større enn den ene og mindre enn den andre. Det er to krav, så de settes sammen med «og».

### JavaScript

```js
// Sjekker om tallet er fra 1 til 6
let number = 4;
if (number >= 1 && number <= 6) {
    console.log("Gyldig terningkast");
}
```

`1 <= number <= 6` virker ikke som i matematikken. Uttrykket blir sant for alle tall. Skriv begge testene.

### Python

```python
# Sjekker om tallet er fra 1 til 6
number = 4
if number >= 1 and number <= 6:
    print("Gyldig terningkast")
```

Python tillater også `1 <= number <= 6`, som i matematikken.

### Utskrift

```text
Gyldig terningkast
```

## Vanlig feil: halve betingelsen

På norsk sier vi «hvis dagen er lørdag eller søndag». I koden må begge sidene være hele sammenligninger.

### JavaScript

`day === "lørdag" || "søndag"` er alltid sann, fordi en tekst som ikke er tom, regnes som sann. Skriv `day === "lørdag" || day === "søndag"`.

### Python

`day == "lørdag" or "søndag"` er alltid sann, fordi en tekst som ikke er tom, regnes som sann. Skriv `day == "lørdag" or day == "søndag"`.

## Rekkefølge

«Og» regnes ut før «eller», omtrent som gange kommer før pluss. Bruk parenteser når du blander dem, så er det lett å se hva du mener.
