---
tittel: Gjør siden tilgjengelig
niva: middels
rekkefolge: 2
---

Denne siden har flere problemer:

```html
<html lang="en">
<body>
    <div>Bakeriet</div>
    <div><a href="index.html">Hjem</a></div>
    <img src="src/kringle.jpg">
    <input type="text" placeholder="Navn">
    <div class="knapp">Bestill</div>
</body>
</html>
```

a) Finn minst fem ting som gjør siden vanskelig å bruke for noen.

b) Skriv den på nytt.

c) Velg tre av rettelsene fra ulike områder, og forklar hvem de hjelper.

## Hint

Gå gjennom siden som om du bare hører den, og så som om du bare har tastatur.

## Løsning

a) Språket er engelsk, det er ingen overskrift, menyen og hovedinnholdet er ikke merket, bildet mangler alt-tekst, feltet mangler `<label>`, og knappen er en `<div>`.

```html
<html lang="no">
<body>
    <header>
        <h1>Bakeriet</h1>
    </header>
    <nav>
        <a href="index.html">Hjem</a>
    </nav>
    <main>
        <img src="src/kringle.jpg" alt="Kringle med mandler og perlesukker">
        <label for="navn">Navn</label>
        <input type="text" id="navn">
        <button type="button">Bestill</button>
    </main>
</body>
</html>
```

c) Alt-teksten (skjermleser) hjelper blinde. Knappen laget med `<button>` (tastatur) hjelper dem som ikke bruker mus. Et godt tredje område er lesbarhet, for eksempel kontrast og skrift i `rem`, men det må gjøres i CSS. En `placeholder` forsvinner når du begynner å skrive, og er derfor ikke nok som etikett.
