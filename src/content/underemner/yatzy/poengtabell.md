---
quiz:
    - type: flervalg
      tekst: 'Terningene viser 5, 5, 2, 5 og 6. Hva er `counts[4]` når `counts[0]` er antall enere?'
      valg: ['3', '5', '15', '1']
      riktig: 1
      hint: Plass 0 er enere, plass 1 er toere, og så videre.
      forklaring: Plass 4 er femmere, og det er tre av dem.
    - type: flervalg
      tekst: Hvordan ser du at noen har yatzy?
      valg: [Ett av tallene i tellelisten er 5, Summen er 30, Første terning er 6, Alle tallene i tellelisten er 1]
      riktig: 1
      hint: Yatzy er fem like.
      forklaring: Da har alle fem terningene samme verdi.
---

Når terningene virker, kan du lage poengtabellen. Nøkkelen er å telle hvor mange det er av hver verdi.

## Tell verdiene

```js
// Plass 0 er antall enere, plass 1 antall toere og så videre
function countValues(diceValues) {
    let counts = [0, 0, 0, 0, 0, 0];
    for (let diceValue of diceValues) {
        counts[diceValue - 1]++;
    }
    return counts;
}

console.log(countValues([5, 5, 2, 5, 6]));
```

```text
[ 0, 1, 0, 0, 3, 1 ]
```

Én toer, tre femmere og én sekser. Med denne listen blir resten enkelt.

## Poeng for hver rute

| Rute | Regel | Med `counts` |
|---|---|---|
| femmere | 5 poeng for hver femmer | `counts[4] * 5` |
| tre like | tre av samme verdi | et av tallene er 3 eller mer |
| yatzy | fem like, 50 poeng | et av tallene er 5 |
| sjanse | summen av alle | legg sammen terningene |

## En funksjon for par og like

```js
// Finner den høyeste verdien det er nok like av, og gir poengene
function getEqualPoints(counts, needed) {
    for (let i = 5; i >= 0; i--) {
        if (counts[i] >= needed) {
            return (i + 1) * needed;
        }
    }
    return 0;
}

console.log(getEqualPoints([0, 1, 0, 0, 3, 1], 3));
console.log(getEqualPoints([0, 1, 0, 0, 3, 1], 4));
```

```text
15
0
```

Løkka går baklengs, fordi det høyeste paret gir flest poeng.

## Koble til tabellen

Gi hver rute en `id`, for eksempel `femmere`, og en knapp i ruten. Når brukeren trykker, sjekker du tre ting:

1. Er ruten tom? En rute kan bare brukes én gang.
2. Hvor mange poeng gir terningene i akkurat denne ruten?
3. Start en ny runde: slipp alle terningene, og sett antall kast til tre.

## Del opp koden

La funksjonene som **regner** poeng, ikke røre nettsiden. Da kan du teste dem i konsollen med kast du velger selv. Det er mye raskere enn å kaste til du får yatzy.
