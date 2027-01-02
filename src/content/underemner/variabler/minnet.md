---
quiz:
    - type: flervalg
      tekst: Hvor ligger verdien til en variabel mens programmet kjører?
      valg: [I RAM, På SSD-en, I nettverkskortet, På skjermen]
      riktig: 1
      hint: Det er minnet som er raskt, men som tømmes når strømmen blir borte.
      forklaring: Variabler ligger i RAM, arbeidsminnet til datamaskinen.
    - type: flervalg
      tekst: Programmet stopper. Hva skjer med variablene?
      valg:
          - De blir borte
          - De lagres automatisk på SSD-en
          - De ligger klare til neste gang
          - De sendes til skyen
      riktig: 1
      hint: RAM brukes bare mens programmet kjører.
      forklaring: Minnet frigjøres når programmet stopper. Skal verdiene tas vare på, må du lagre dem i en fil eller en database.
    - type: utskrift
      kode:
          sprak: python
          tekst: |
              first = [1, 2]
              second = first
              second.append(3)
              print(len(first))
      svar: ['3']
      hint: Blir det laget en ny liste på linje 2?
      forklaring: Begge navnene peker på den samme lista, så tallet 3 havner i den uansett hvilket navn du bruker.
    - type: utskrift
      kode:
          sprak: js
          tekst: |
              let first = 5;
              let second = first;
              second += 1;
              console.log(first);
      svar: ['5']
      hint: Er verdien et tall eller en liste?
      forklaring: '`second` får verdien 5 og blir så 6. `first` er fortsatt 5.'
---

Når et program kjører, ligger variablene i RAM. RAM er arbeidsminnet til datamaskinen. Det er raskt, men alt forsvinner når programmet stopper eller strømmen blir borte.

## Minnet er som hyller med nummer

Tenk på RAM som en lang rekke hyller, der hver hylle har et nummer. Nummeret kalles en adresse. Når du skriver `score = 10`, skjer dette:

1. Verdien 10 blir lagt på ledig plass i minnet.
2. Navnet `score` blir knyttet til plassen.
3. Når programmet bruker `score`, finner det plassen og leser verdien.

Du slipper å vite adressen. Det er hele poenget med navnet.

| Navn | Adresse (eksempel) | Verdi |
|---|---|---|
| `score` | 1004 | 10 |
| `playerName` | 1008 | "Nora" |

Alt i minnet er lagret som nuller og enere, også tekst. Datatypen forteller hvordan bitene skal tolkes.

## RAM og lagring er to forskjellige ting

| | RAM | Lagring (for eksempel SSD) |
|---|---|---|
| Brukes til | det som er i bruk akkurat nå | filer og programmer |
| Fart | svært rask | tregere |
| Uten strøm | innholdet forsvinner | innholdet blir værende |

Derfor må et spill lagre poengrekorden i en fil eller en database. Ligger den bare i en variabel, er den borte når spillet lukkes.

## To navn på den samme lista

Et tall eller en tekst oppfører seg som om verdien blir kopiert. Endrer du den ene variabelen, blir den andre stående som før.

En liste er annerledes. Her får begge navnene samme liste, ikke hver sin kopi.

### JavaScript

```js
// Begge navnene peker på samme liste
let first = ["ost", "brød"];
let second = first;
second.push("melk");
console.log(first.length);
```

Vil du ha en kopi, skriver du `first.slice()`.

### Python

```python
# Begge navnene peker på samme liste
first = ["ost", "brød"]
second = first
second.append("melk")
print(len(first))
```

Vil du ha en kopi, skriver du `first.copy()`.

### Utskrift

```text
3
```

Dette overrasker mange. Endrer en liste seg uten at du forstår hvorfor, kan to navn peke på den samme lista.
