---
quiz:
    - type: utskrift
      tekst: Hva skrives ut?
      kode:
          sprak: js
          tekst: |
              const movies = [
                  { title: "Isfjell", year: 2019 },
                  { title: "Tåke", year: 2023 }
              ];
              console.log(movies[1].title);
      svar: [Tåke]
      hint: Den første plassen i en liste har nummer 0.
      forklaring: '`movies[1]` er det andre objektet, og `.title` er tittelen i det.'
    - type: flervalg
      tekst: 'Hvordan legger du til en film i listen `movies`?'
      valg: ['`movies.push({ title: "Storm", year: 2026 });`', '`movies.title = "Storm";`', '`movies += "Storm";`', '`push(movies, "Storm");`']
      riktig: 1
      hint: Hele objektet skal inn som ett element.
      forklaring: '`push` legger objektet bakerst i listen.'
    - type: flervalg
      tekst: 'Hvorfor gir `movies.title` verdien `undefined`?'
      valg: ['`movies` er en liste, og det er filmene i den som har titler', Tittelen er tom, '`title` er et ord som ikke er lov', Listen må sorteres først]
      riktig: 1
      hint: Hvilken film er det snakk om?
      forklaring: Velg først én film med en indeks, for eksempel `movies[0].title`.
---

En liste med objekter passer når du har flere opplysninger om mange ting, for eksempel filmer, varer eller spillere.

## Lage listen

```js
// Hver film er ett objekt i listen
const movies = [
    { title: "Isfjell", year: 2019, rating: 4 },
    { title: "Tåke", year: 2023, rating: 5 },
    { title: "Kometen", year: 2021, rating: 3 }
];
console.log(movies[0].title);
console.log(movies[1].rating);
console.log(movies.length);
```

```text
Isfjell
5
3
```

`movies[0].title` leses fra venstre: listen, den første filmen, tittelen på den. Alle objektene bør ha de samme nøklene.

## Gå gjennom listen

```js
// Skriver ut én linje per film
const movies = [
    { title: "Isfjell", year: 2019 },
    { title: "Tåke", year: 2023 }
];
for (let i = 0; i < movies.length; i++) {
    console.log(`${movies[i].title} (${movies[i].year})`);
}
```

```text
Isfjell (2019)
Tåke (2023)
```

## Legge til og endre

```js
// Ny film bakerst, og ny vurdering på den første
const movies = [
    { title: "Isfjell", rating: 4 }
];
movies.push({ title: "Storm", rating: 2 });
movies[0].rating = 5;
console.log(movies.length);
console.log(movies[0].rating);
```

```text
2
5
```

## Finne noe

Mønstrene er de samme som i vanlige lister. Forskjellen er at du sammenligner en verdi i objektet.

```js
// Skriver ut alle filmer med minst 4 i vurdering
const movies = [
    { title: "Isfjell", rating: 4 },
    { title: "Kometen", rating: 3 },
    { title: "Tåke", rating: 5 }
];
for (let i = 0; i < movies.length; i++) {
    if (movies[i].rating >= 4) {
        console.log(movies[i].title);
    }
}
```

```text
Isfjell
Tåke
```

## Finne den beste

```js
// Husker plassen til filmen med høyest vurdering
const movies = [
    { title: "Isfjell", rating: 4 },
    { title: "Kometen", rating: 3 },
    { title: "Tåke", rating: 5 }
];
let bestIndex = 0;
for (let i = 1; i < movies.length; i++) {
    if (movies[i].rating > movies[bestIndex].rating) {
        bestIndex = i;
    }
}
console.log(movies[bestIndex].title);
```

```text
Tåke
```

Når du husker plassen og ikke bare tallet, kan du hente alle opplysningene om filmen etterpå.

## Sortere

`sort` trenger en funksjon som sammenligner to objekter. `a - b` gir stigende rekkefølge, og `b - a` gir synkende.

```js
// Sorterer fra høyest til lavest vurdering
const movies = [
    { title: "Isfjell", rating: 4 },
    { title: "Kometen", rating: 3 },
    { title: "Tåke", rating: 5 }
];
movies.sort((a, b) => b.rating - a.rating);
console.log(movies[0].title);
console.log(movies[2].title);
```

```text
Tåke
Kometen
```

## På nettsiden

Slike lister kan vises på siden med en løkke som lager ett element for hvert objekt. Det kan du lese om i [DOM](../../interaktive-nettsider/dom/).
