---
tittel: Quiz uten å skrive koden flere ganger
niva: utfordring
rekkefolge: 3
---

a) Lag en liste med tre spørsmål. Hvert objekt har en spørsmålstekst, en liste med tre svar og nummeret på det riktige svaret.

b) Lag en funksjon som får nummeret på spørsmålet og svaret brukeren valgte, og som returnerer `true` eller `false`.

c) Test med svarene 1, 0 og 2, og skriv ut antall riktige.

d) Hva må endres i koden hvis quizen skal ha 30 spørsmål?

## Hint

Et objekt kan ha en liste som verdi: `questions[0].answers[1]`.

## Løsning

```js
// Quiz der spørsmålene ligger i en liste med objekter
const questions = [
    { text: "Hvor mange bein har en edderkopp?", answers: ["6", "8", "10"], correctIndex: 1 },
    { text: "Hva er 7 · 8?", answers: ["54", "56", "58"], correctIndex: 1 },
    { text: "Hvilken planet er størst?", answers: ["Mars", "Jorda", "Jupiter"], correctIndex: 2 }
];

function isCorrect(questionIndex, answerIndex) {
    return questions[questionIndex].correctIndex === answerIndex;
}

const choices = [1, 0, 2];
let score = 0;
for (let i = 0; i < questions.length; i++) {
    const chosenText = questions[i].answers[choices[i]];
    if (isCorrect(i, choices[i])) {
        score += 1;
        console.log(chosenText + " er riktig.");
    } else {
        console.log(chosenText + " er feil.");
    }
}
console.log(`${score} av ${questions.length}`);
```

```text
8 er riktig.
54 er feil.
Jupiter er riktig.
2 av 3
```

Bare listen må utvides. Løkka og funksjonen virker for så mange spørsmål du vil, fordi innholdet er skilt fra koden.
