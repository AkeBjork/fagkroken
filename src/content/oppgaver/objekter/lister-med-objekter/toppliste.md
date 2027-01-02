---
tittel: Toppliste
niva: middels
rekkefolge: 2
---

Et spill har disse resultatene: Falk 120 poeng, Ugle 310 poeng, Rev 205 poeng og Mår 95 poeng.

a) Lag en liste med objekter.

b) Sorter den fra flest til færrest poeng.

c) Skriv ut de tre beste med plassering.

d) Legg til en ny spiller med 250 poeng. Hva må gjøres før du skriver ut på nytt?

## Hint

Plasseringen er `i + 1`. En funksjon er nyttig når listen skal skrives ut flere ganger.

## Løsning

```js
// Toppliste med de tre beste
const players = [
    { name: "Falk", score: 120 },
    { name: "Ugle", score: 310 },
    { name: "Rev", score: 205 },
    { name: "Mår", score: 95 }
];

function showTopThree() {
    players.sort((a, b) => b.score - a.score);
    for (let i = 0; i < 3; i++) {
        console.log(`${i + 1}. ${players[i].name}: ${players[i].score}`);
    }
}

showTopThree();
players.push({ name: "Ørn", score: 250 });
console.log("---");
showTopThree();
```

```text
1. Ugle: 310
2. Rev: 205
3. Falk: 120
---
1. Ugle: 310
2. Ørn: 250
3. Rev: 205
```

Listen må sorteres på nytt, fordi `push` legger den nye spilleren bakerst.
