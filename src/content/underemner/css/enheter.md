---
quiz:
    - type: flervalg
      tekst: Hvorfor bruker vi `rem` til skriftstørrelse?
      valg: [Teksten følger innstillingene til brukeren, Teksten blir alltid like stor for alle, Siden lastes raskere, '`rem` er det eneste som virker på mobil']
      riktig: 1
      hint: Noen har bedt nettleseren om større skrift.
      forklaring: '`rem` regnes ut fra skriftstørrelsen brukeren har valgt i nettleseren.'
    - type: skriv
      tekst: Nettleseren har vanlig skriftstørrelse på 16 piksler. Hvor mange piksler er 1.5rem?
      svar: ['24', 24px, 24 px]
      hint: 1rem er 16 piksler her.
      forklaring: 1,5 · 16 = 24.
    - type: flervalg
      tekst: 'En boks har `width: 50%;`. Halvparten av hva?'
      valg: [Bredden på elementet den ligger i, Alltid bredden på skjermen, Høyden på siden, Bredden på bildet]
      riktig: 1
      hint: Prosent gjelder forelderen.
      forklaring: Ligger boksen i noe som er smalt, blir den halvparten av det.
    - type: flervalg
      tekst: Hva betyr `100vh`?
      valg: [Hele høyden på vinduet, 100 piksler, Hele bredden på vinduet, 100 % av forelderen]
      riktig: 1
      hint: Bokstavene står for «viewport height».
      forklaring: '`1vh` er én prosent av høyden på vinduet.'
---

Størrelser i CSS trenger en enhet. Noen er faste, og andre tilpasser seg skjermen eller brukeren.

## De viktigste enhetene

| Enhet | Regnes ut fra | Bruk den til |
|---|---|---|
| `rem` | skriftstørrelsen brukeren har valgt | skrift, luft og avstander |
| `%` | forelderen | bredder |
| `vw`, `vh` | bredden og høyden på vinduet | noe som skal følge skjermen |
| `px` | fast størrelse | tynne kanter |
| `fr` | den ledige plassen i et rutenett | kolonner i grid |

## rem følger brukeren

`1rem` er den vanlige skriftstørrelsen i nettleseren. Den er 16 piksler hvis brukeren ikke har endret den. Da er `2rem` 32 piksler.

```css
/* Skrift og luft i rem */
body {
    font-size: 1.125rem;
    line-height: 1.5;
}

h1 {
    font-size: 2.5rem;
}
```

Har noen dårlig syn og velger 24 piksler som vanlig størrelse, vokser all teksten. Med `px` hadde den stått stille.

`line-height` er avstanden mellom linjene og trenger ingen enhet. 1.5 gjør lange tekster lettere å lese.

## Bredder som tilpasser seg

`width: 600px;` er bredere enn de fleste mobilskjermer. Da må brukeren rulle sidelengs. Bruk heller prosent sammen med en øvre grense:

```css
/* Full bredde på mobil, men aldri bredere enn 40rem */
main {
    width: 100%;
    max-width: 40rem;
}
```

Lange linjer er tunge å lese. Rundt 60-75 tegn per linje er fint, og `40rem` passer omtrent til det.

## vw og vh

`100vh` er hele høyden på vinduet. Det passer til en forside som skal fylle skjermen:

```css
/* Toppen fyller minst hele skjermen */
#topp {
    min-height: 100vh;
}
```

Bruk `min-height` i stedet for `height`. Da kan boksen vokse når teksten trenger mer plass.

## Velg enhet

1. Er det skrift eller luft? `rem`.
2. Er det en bredde? `%`, gjerne med `max-width`.
3. Er det en tynn kant? `px`.

Test siden ved å gjøre vinduet smalt og ved å zoome til 200 %.
