---
quiz:
    - type: flervalg
      tekst: Hva er forskjellen på Git og GitHub?
      valg: ['Git lagrer versjoner på maskinen din, GitHub er en nettside der du kan dele dem', 'Det er det samme', 'GitHub er en nyere versjon av Git', 'Git er for Windows og GitHub er for Mac']
      riktig: 1
      hint: Den ene virker uten internett.
      forklaring: Git er programmet. GitHub er en tjeneste på nett som bruker Git.
    - type: flervalg
      tekst: Hva er en commit?
      valg: [Et lagret punkt i historikken med en melding, En feil i koden, En kopi av hele maskinen, En kommentar i koden]
      riktig: 1
      hint: Du kan gå tilbake til den senere.
      forklaring: En commit lagrer hvordan filene så ut akkurat da, sammen med en kort melding.
    - type: flervalg
      tekst: Hva bør aldri lastes opp til GitHub?
      valg: [Passord og hemmelige nøkler, Python-filer, Bilder du har laget selv, En README-fil]
      riktig: 1
      hint: Historikken husker alt, også det du sletter.
      forklaring: Selv om du sletter filen etterpå, ligger den fortsatt i historikken. Bytt passordet med en gang hvis det skjer.
---

Versjonskontroll tar vare på historikken til et prosjekt. Du slipper filer som `spill_v2_FERDIG_ny.py`, og du kan gå tilbake når noe slutter å virke.

## Git og GitHub

| | Git | GitHub |
|---|---|---|
| Hva er det? | et program på maskinen din | en tjeneste på nett |
| Hva gjør det? | lagrer versjoner | deler prosjekter og tar vare på en kopi |
| Trenger internett? | nei | ja |

## Ord du møter

| Ord | Betyr |
|---|---|
| repository (repo) | prosjektmappen med hele historikken |
| commit | et lagret punkt med en melding |
| push | sende nye commits til GitHub |
| pull | hente det andre har lagt ut |
| branch (gren) | en egen kopi der du kan prøve noe nytt |
| merge | slå sammen to grener |
| clone | hente et helt repo til maskinen |

## Slik går det til

1. Gjør en liten endring som virker.
2. Lag en commit med en kort melding, for eksempel «Spilleren kan hoppe».
3. Send den til GitHub med push.

I terminalen ser det slik ut:

```text
git add .
git commit -m "Spilleren kan hoppe"
git push
```

VS Code har knapper for det samme under «Kildekontroll» i menyen til venstre.

## Gode meldinger

| Bra | Ikke bra |
|---|---|
| Spilleren stopper ved kanten | fiks |
| Poeng vises øverst til høyre | endringer |

Lag heller mange små commits enn én stor. Da er det lettere å finne ut når noe gikk galt.

## Samarbeid

Hent det de andre har gjort, før du begynner. Har to personer endret den samme linjen, får dere en konflikt. Da må dere velge hvilken versjon som skal gjelde. Korte økter og tydelig fordeling gir færre konflikter.

## Sikkerhet

- **Ikke last opp hemmeligheter.** Passord og nøkler ligger i historikken selv om du sletter dem. Skjer det, må du bytte dem med en gang.
- **Bruk `.gitignore`.** Filer som er listet opp der, blir ikke med.
- **Sjekk om repoet er offentlig eller privat.** Et offentlig repo kan leses av alle.
- **Ikke legg ut opplysninger om andre**, for eksempel navnelister.
- **Slå på totrinnsbekreftelse** på kontoen.
