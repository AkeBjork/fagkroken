---
quiz:
    - type: flervalg
      tekst: Programmet ditt åpner en datafil. Hvordan bør stien skrives, så det virker hos sensor?
      valg: [Relativt til mappen programmet ligger i, 'Hele stien fra C: på din maskin', Uten filnavn, Som en nettadresse]
      riktig: 1
      hint: Hva heter mappene på maskinen til sensor?
      forklaring: Stien må virke uansett hvor mappen pakkes ut. At det virker, er en del av det som testes.
    - type: flervalg
      tekst: Hva skal den komprimerte mappen hete?
      valg: [Kandidatnummeret ditt, Navnet ditt, Navnet på skolen, eksamen]
      riktig: 1
      hint: Eksamen er anonym.
      forklaring: Navnet ditt skal ikke stå noe sted, heller ikke i filene eller i metadataene.
    - type: flervalg
      tekst: Du får ikke til siste del av et program. Hva er lurt?
      valg: ['Levere det som virker, og forklare hva som mangler', Slette hele oppgaven, Levere kode som krasjer uten kommentar, Skrive at oppgaven er for vanskelig]
      riktig: 1
      hint: Hva kan sensor gi uttelling for?
      forklaring: Kode som kjører, og en tydelig forklaring viser kompetanse, også når noe mangler.
---

Skriftlig eksamen i IT2 lages av Utdanningsdirektoratet (Udir) og er lik i hele landet. Her er det viktigste du bør vite, og hvordan du kan forberede deg.

**Sjekk alltid det som gjelder i år.** Reglene kan endres. Denne siden bygger på eksamensveiledningen for høsten 2026. Den nyeste ligger hos [Udir](https://sokeresultat.udir.no/eksamensoppgaver.html). Søk etter `REA3049`.

## Kort fortalt

| | |
|---|---|
| Tid | 5 timer |
| Fagkode | REA3049, med egen variant for Python |
| Hjelpemidler | alt som ikke krever internett, og noen utvalgte nettsider |
| Ikke lov | å kommunisere med andre, eller å la KI lage innhold i svaret |
| Karakter | helhetlig vurdering av to sensorer, uten poeng per oppgave |

## Hva kommer?

Settene er forskjellige, men disse typene går ofte igjen:

| Type | Øv på |
|---|---|
| Flervalg om begreper | [klasser](../../klasser/klasser-og-objekter/), [arv](../../klasser/arv/), [relasjoner](../../uml/relasjoner/) |
| Pseudokode: les, følg eller sorter | [pseudokode](../../algoritmer/pseudokode/) |
| Klasser ut fra et diagram, med test | [klassediagram](../../uml/klassediagram/), [testing](../../systemutvikling/testing/) |
| Datasett med tabell og graf | [CSV-filer](../../filer/lese-csv/), [grafer](../../grafer/linjediagram/) |
| Et større program eller en simulering | [PyGame](../../pygame/animasjon/), [kollisjon](../../pygame/kollisjon/) |
| Drøfting av et etisk dilemma | [drøfting](../../kunstig-intelligens/drofting/) |

## Uka før

1. Sjekk at Python, pygame og matplotlib virker uten nett.
2. Kjør et gammelt prosjekt fra en ny mappe. Finner det fortsatt filene sine?
3. Samle notater og egne programmer i en ryddig mappe på maskinen. Du kan gjenbruke din egen kode.
4. Løs minst ett helt eksamenssett på tid.
5. Se på eksempelsettet, så du kjenner systemet du leverer i.

## Bruk tiden

Les alt før du begynner. Et forslag:

| Tid | Gjør |
|---|---|
| 15 min | les hele settet, og merk det du kan best |
| 60 min | flervalg, pseudokode og korte oppgaver |
| 60 min | klasser og diagram |
| 60 min | datasett |
| 30 min | drøfting |
| 60 min | det store programmet |
| 15 min | pakk, test og lever |

Står du fast i mer enn ti minutter, går du videre og kommer tilbake. Lag små versjoner som virker, og ta en kopi før du gjør store endringer.

## Vis at du tenker

- Skriv korte kommentarer om **hvorfor**, ikke bare hva.
- Bruk gode navn og samme navnestil overalt.
- Sjekk ugyldig input, og test med vanlige verdier, grenseverdier og feil.
- Forklar valgene dine når oppgaven ber om det.
- Mangler noe, skriver du hva du ville gjort videre.

## Lever riktig

Alt utenom det du skriver rett i systemet, leveres i **én** komprimert fil.

```text
123/
    README.txt
    oppgave5/
        ladestasjon.py
        klassediagram.pdf
    oppgave7/
        analyse.py
        data.csv
```

- Filen heter kandidatnummeret ditt, for eksempel `123.zip`, og kan ikke være større enn 500 MB.
- Ta med alle datafiler og bilder programmene bruker.
- Bruk stier som starter i mappen til programmet. Se [Filstier med Path](../../filer/filstier/).
- Lever diagrammer som PDF eller bilde, ikke bare i formatet til tegneprogrammet.
- Skriv i `README.txt` hvilke biblioteker du har brukt, og hvordan programmene startes.
- Fjern navn og brukernavn fra filer og metadata. Husk at en skjermdump eller en sti kan vise navnet ditt.

**Siste sjekk:** Pakk ut zip-filen i en ny mappe, og kjør alle programmene derfra.
