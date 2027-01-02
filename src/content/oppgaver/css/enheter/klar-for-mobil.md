---
tittel: Gjør siden klar for mobil
niva: middels
rekkefolge: 2
---

Denne CSS-en virker bare på en stor skjerm:

```css
main {
    width: 900px;
    font-size: 12px;
}

h1 {
    font-size: 60px;
}

img {
    width: 800px;
}
```

a) Forklar hva som går galt på en mobil som er 390 piksler bred.

b) Skriv CSS-en på nytt med bedre enheter.

c) Hvordan tester du resultatet på PC-en?

## Hint

Hva skal vokse og krympe med skjermen, og hva skal følge brukerens skriftstørrelse?

## Løsning

a) Siden og bildene er bredere enn skjermen, så brukeren må rulle sidelengs. Teksten er svært liten, og den følger ikke innstillingene til brukeren. Overskriften tar stor plass.

```css
main {
    width: 100%;
    max-width: 56rem;
    margin: 0 auto;
    font-size: 1rem;
}

h1 {
    font-size: 2.25rem;
}

img {
    max-width: 100%;
    height: auto;
}
```

c) Gjør vinduet smalt, eller høyreklikk, velg «Inspiser» og slå på mobilvisningen. Zoom også til 200 %.
