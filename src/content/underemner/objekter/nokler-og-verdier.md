---
quiz:
    - type: utskrift
      tekst: Hva skrives ut?
      kode:
          sprak: js
          tekst: |
              const plant = {
                  name: "Monstera",
                  height: 40
              };
              plant.height += 5;
              console.log(plant.height);
      svar: ['45']
      hint: Verdien endres før den skrives ut.
      forklaring: '`plant.height` er 40, og 5 legges til.'
    - type: flervalg
      tekst: Når må du bruke hakeparenteser i stedet for punktum?
      valg: [Når nøkkelen ligger i en variabel, Når verdien er et tall, Når objektet er laget med `const`, Når nøkkelen er kort]
      riktig: 1
      hint: Etter punktum tolkes ordet som selve nøkkelen.
      forklaring: '`plant[key]` slår opp nøkkelen som ligger i variabelen `key`. `plant.key` leter etter en nøkkel som heter «key».'
    - type: flervalg
      tekst: Hva får du når du leser en nøkkel som ikke finnes?
      valg: ['`undefined`', '`0`', En feilmelding som stopper programmet, En tom tekst]
      riktig: 1
      hint: Verdien er ikke definert.
      forklaring: JavaScript gir `undefined` uten å si fra. Derfor er det lett å overse en skrivefeil.
    - type: flervalg
      tekst: 'Objektet er laget med `const`. Hva er ikke lov?'
      valg: [Å gi variabelen et helt nytt objekt, Å endre en verdi, Å legge til en nøkkel, Å slette en nøkkel]
      riktig: 1
      hint: '`const` gjelder variabelen, ikke innholdet.'
      forklaring: Innholdet kan endres, men variabelen må peke på det samme objektet.
---

Et objekt samler opplysninger om én ting. Hver opplysning har et navn, kalt en nøkkel, og en verdi.

## Hvorfor bruke et objekt?

I en liste må du huske at plass 0 er navnet og plass 1 er høyden. I et objekt har hver verdi et navn.

```js
// Opplysninger om én plante
const plant = {
    name: "Monstera",
    height: 40,
    needsWater: true
};
console.log(plant.name);
console.log(plant.height);
```

```text
Monstera
40
```

- Objektet står i krøllparenteser.
- Mellom nøkkelen og verdien står det kolon.
- Mellom parene står det komma.

Verdiene kan være tekst, tall, `true` og `false`, lister eller andre objekter.

## Lese og endre

```js
// Endrer, legger til og sletter
const plant = {
    name: "Monstera",
    height: 40
};
plant.height += 5;
plant.room = "stua";
delete plant.name;
console.log(plant.height);
console.log(plant.room);
console.log(plant.name);
```

```text
45
stua
undefined
```

Finnes ikke nøkkelen, blir den laget når du gir den en verdi. Leser du en nøkkel som ikke finnes, får du `undefined`. Det er ofte tegn på en skrivefeil.

Objektet kan endres selv om det er laget med `const`. Det er bare variabelen som ikke kan få et nytt objekt.

## Punktum eller hakeparentes?

Bruk punktum når du vet navnet på nøkkelen. Bruk hakeparentes når nøkkelen ligger i en variabel.

```js
// Slår opp prisen på varen kunden har valgt
const prices = {
    te: 25,
    kaffe: 32
};
const choice = "kaffe";
console.log(prices[choice]);
console.log(prices.choice);
```

```text
32
undefined
```

Den siste linjen leter etter en nøkkel som heter `choice`, og den finnes ikke.

## Finnes nøkkelen?

```js
// Sjekker om varen er i menyen
const prices = {
    te: 25,
    kaffe: 32
};
const choice = "kakao";
if (choice in prices) {
    console.log(prices[choice]);
} else {
    console.log("Vi har ikke " + choice + ".");
}
```

```text
Vi har ikke kakao.
```

## Gå gjennom alle

`for … in` gir én nøkkel for hver runde.

```js
// Skriver ut hele menyen
const prices = {
    te: 25,
    kaffe: 32
};
for (let drink in prices) {
    console.log(`${drink}: ${prices[drink]} kr`);
}
```

```text
te: 25 kr
kaffe: 32 kr
```

## Objekt eller liste?

| Du har | Bruk |
|---|---|
| mange ting av samme slag | liste |
| flere opplysninger om én ting | objekt |
| flere opplysninger om mange ting | [liste med objekter](../../objekter/lister-med-objekter/) |
