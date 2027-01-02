---
quiz:
    - type: flervalg
      tekst: Hvilken form brukes til et valg i et flytdiagram?
      valg: [Rombe, Rektangel, Sirkel, Pil]
      riktig: 1
      hint: Formen står på spissen.
      forklaring: Et valg tegnes som en rombe, med et spørsmål som har svaret ja eller nei.
    - type: flervalg
      tekst: Hvor mange piler må gå ut fra et valg?
      valg: [To, Én, Tre, Ingen]
      riktig: 1
      hint: Hvor mange svar har et spørsmål som er sant eller usant?
      forklaring: Det går én pil ut for ja og én for nei, og begge skal ha tekst.
    - type: flervalg
      tekst: En pil går fra slutten av diagrammet tilbake til et valg lenger opp. Hva viser det?
      valg: [En løkke, En feil, En variabel, En funksjon]
      riktig: 1
      hint: Hva skjer når programmet kommer til det samme valget igjen?
      forklaring: Pilen tilbake betyr at koden gjentas til valget får et annet svar.
---

Et flytdiagram viser veiene gjennom et program. Det er nyttig når du planlegger, og når du skal forklare koden for andre.

## Formene

| Form | Betyr |
|---|---|
| Avrundet boks | start eller slutt |
| Parallellogram | noe går inn eller ut, for eksempel input eller utskrift |
| Rektangel | programmet gjør noe, for eksempel en utregning |
| Rombe | et valg med svaret ja eller nei |
| Pil | veien videre |

## Et valg som diagram

Diagrammet viser et program som spør om alder og skriver ut en av to meldinger.

<div class="diagram"><svg viewBox="0 0 360 430" width="360" height="430" role="img" aria-labelledby="flyt-tittel flyt-tekst"><title id="flyt-tittel">Flytdiagram for aldersgrense</title><desc id="flyt-tekst">Start, les inn alder, spør om alder er 18 eller mer. Ja går til Skriv ut Myndig. Nei går til Skriv ut Ikke myndig. Begge går til Slutt.</desc><rect class="form" x="120" y="10" width="120" height="40" rx="20"/><text x="180" y="36" text-anchor="middle">Start</text><path class="form" d="M105 85 H265 L255 125 H95 Z"/><text x="180" y="111" text-anchor="middle">Les inn alder</text><path class="valg" d="M180 160 L280 215 L180 270 L80 215 Z"/><text x="180" y="221" text-anchor="middle">alder &gt;= 18?</text><path class="form" d="M12 300 H162 L152 340 H2 Z"/><text x="82" y="326" text-anchor="middle">Skriv «Myndig»</text><path class="form" d="M186 300 H358 L348 340 H176 Z"/><text x="267" y="326" text-anchor="middle">Skriv «Ikke myndig»</text><rect class="form" x="120" y="380" width="120" height="40" rx="20"/><text x="180" y="406" text-anchor="middle">Slutt</text><path class="pil" d="M180 50 V78 M180 125 V153 M80 215 H50 V293 M280 215 H310 V293 M50 340 V400 H113 M310 340 V400 H247"/><path class="spiss" d="M175 77 h10 l-5 8 z M175 152 h10 l-5 8 z M45 292 h10 l-5 8 z M305 292 h10 l-5 8 z M112 395 v10 l8 -5 z M248 395 v10 l-8 -5 z"/><text x="50" y="205">Ja</text><text x="285" y="205">Nei</text></svg></div>

Følg pilene fra Start. Ved romben velger programmet én vei. De to veiene møtes igjen før Slutt.

## Fra diagram til kode

Romben blir en `if`. Ja-pilen er koden i `if`, og Nei-pilen er koden i `else`.

### JavaScript

```js
// Samme program som i diagrammet
let age = Number(prompt("Hvor gammel er du?"));
if (age >= 18) {
    console.log("Myndig");
} else {
    console.log("Ikke myndig");
}
```

### Python

```python
# Samme program som i diagrammet
age = int(input("Hvor gammel er du? "))
if age >= 18:
    print("Myndig")
else:
    print("Ikke myndig")
```

## Flere valg og løkker

- **Flere muligheter:** Nei-pilen går til en ny rombe i stedet for til en melding.
- **Løkke:** en pil går tilbake til et valg lenger opp. Da sjekkes spørsmålet på nytt.

## Sjekk diagrammet ditt

1. Har det én start og minst én slutt?
2. Er hvert valg et spørsmål med svaret ja eller nei?
3. Har begge pilene ut fra hvert valg tekst?
4. Kan du følge pilene med fingeren fra start til slutt uten å sette deg fast?

Du kan tegne for hånd eller bruke et gratis program, for eksempel draw.io. Det viktigste er at diagrammet stemmer med koden.
