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

<div class="diagram"><svg viewBox="0 0 520 430" width="520" height="430" role="img" aria-labelledby="flyt-tittel flyt-tekst"><title id="flyt-tittel">Flytdiagram for aldersgrense</title><desc id="flyt-tekst">Start, les inn alder, spør om alder er 18 eller mer. Ja går til Skriv ut Myndig. Nei går til Skriv ut Ikke myndig. Begge går til Slutt.</desc><rect class="form" x="200" y="10" width="120" height="40" rx="20"/><text x="260" y="36" text-anchor="middle">Start</text><path class="form" d="M180 85 H350 L340 125 H170 Z"/><text x="260" y="111" text-anchor="middle">Les inn alder</text><path class="valg" d="M260 160 L370 215 L260 270 L150 215 Z"/><text x="260" y="221" text-anchor="middle">alder &gt;= 18?</text><path class="form" d="M20 300 H190 L180 340 H10 Z"/><text x="100" y="326" text-anchor="middle">Skriv «Myndig»</text><path class="form" d="M320 300 H515 L505 340 H310 Z"/><text x="412" y="326" text-anchor="middle">Skriv «Ikke myndig»</text><rect class="form" x="200" y="380" width="120" height="40" rx="20"/><text x="260" y="406" text-anchor="middle">Slutt</text><path class="pil" d="M260 50 V78 M260 125 V153 M150 215 H100 V293 M370 215 H412 V293 M100 340 V400 H193 M412 340 V400 H327"/><path class="spiss" d="M255 77 h10 l-5 8 z M255 152 h10 l-5 8 z M95 292 h10 l-5 8 z M407 292 h10 l-5 8 z M192 395 v10 l8 -5 z M328 395 v10 l-8 -5 z"/><text x="112" y="206">Ja</text><text x="378" y="206">Nei</text></svg></div>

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
