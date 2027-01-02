---
quiz:
    - type: flervalg
      tekst: Hva betyr mobile first?
      valg: ['Den vanlige CSS-en er for mobil, og så tilpasses større skjermer', 'Siden virker bare på mobil', 'Mobilversjonen lages til slutt', 'Mobiler får en egen nettadresse']
      riktig: 1
      hint: Hva lager du først?
      forklaring: Du starter med den minste skjermen og legger til det som er annerledes på større skjermer.
    - type: flervalg
      tekst: 'Når gjelder reglene i `@media (orientation: landscape)`?'
      valg: [Når vinduet er bredere enn det er høyt, Når brukeren har en Mac, Når siden skrives ut, Når det er bilder av landskap]
      riktig: 1
      hint: Snu mobilen på siden.
      forklaring: «Landscape» betyr liggende. De fleste PC-skjermer er liggende.
    - type: flervalg
      tekst: Hvor i CSS-filen bør media queries stå?
      valg: [Nederst, Øverst, Det spiller ingen rolle, I en egen HTML-fil]
      riktig: 1
      hint: Hvilken regel vinner når to er like presise?
      forklaring: Den siste regelen vinner. Står tilpasningen øverst, blir den overstyrt av den vanlige CSS-en.
    - type: flervalg
      tekst: Hva skjer uten `<meta name="viewport" …>`?
      valg: [Mobilen zoomer ut og viser siden som på en PC, Siden vises ikke, Bildene forsvinner, Siden blir svart-hvit]
      riktig: 1
      hint: Teksten blir bitteliten.
      forklaring: Mobilen later som om skjermen er bredere enn den er. Da virker heller ikke tilpasningen til mobil.
---

Mange bruker nettsider på mobil. Mobile first betyr at du lager siden for den lille skjermen først, og tilpasser den til større skjermer etterpå.

## Hvorfor starte med mobil?

- Liten plass tvinger deg til å velge det viktigste innholdet.
- Innholdet ligger allerede under hverandre uten CSS. Det passer på mobil.
- Det er enklere å legge til enn å ta bort.

## Vanlig CSS først, så liggende skjerm

Den vanlige CSS-en er for en stående mobil. `@media (orientation: landscape)` inneholder det som skal være annerledes på en liggende skjerm, som på en PC.

```html
<div class="innhold">
    <div class="kort">Tur 1</div>
    <div class="kort">Tur 2</div>
</div>
```

```css
/* Stående mobil: kortene ligger under hverandre */
.innhold {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

/* Liggende skjerm: kortene ligger ved siden av hverandre */
@media (orientation: landscape) {
    .innhold {
        flex-direction: row;
    }

    .kort {
        flex: 1;
    }
}
```

Skriv bare det som skal endres. `display: flex;` og `gap` gjelder fortsatt.

## Tre ting å huske

1. Ha med viewport-linjen i `<head>`. Uten den later mobilen som om den er en PC.
2. Sett media queries nederst i CSS-filen. Ved like presise selektorer vinner den siste regelen.
3. Bruk den samme selektoren inni som utenfor. En `id` utenfor slår en `class` inni.

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

## Test på flere skjermer

Høyreklikk på siden, velg «Inspiser», og slå på mobilvisningen. Velg en telefon, og snu den mellom stående og liggende. Sjekk også at siden ikke kan rulles sidelengs.

## Slik gjør profesjonelle det

Mange nettsteder bruker bredden i stedet for retningen. Grensen kalles et brytepunkt:

```css
/* Fra 600 piksler og bredere */
@media (min-width: 600px) {
    .innhold {
        flex-direction: row;
    }
}
```

Da kan siden ha flere utgaver, for eksempel for mobil, nettbrett og PC.
