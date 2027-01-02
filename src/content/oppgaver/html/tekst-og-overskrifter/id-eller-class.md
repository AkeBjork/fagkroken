---
tittel: id eller class?
niva: middels
rekkefolge: 2
---

En side for en skolekafé har en meny øverst, seks retter som skal se like ut, og én rett som er dagens rett.

a) Bestem hva som skal ha `id`, og hva som skal ha `class`.

b) Skriv HTML-en for menyen med to lenker og for to av rettene. Den ene er dagens rett.

c) Hvorfor er det feil å gi alle rettene `id="rett"`?

## Hint

Spør «finnes det bare én av denne på siden?».

Et element kan ha to klasser samtidig.

## Løsning

```html
<!-- Meny -->
<nav id="meny">
    <a href="index.html">Hjem</a>
    <a href="om.html">Om kafeen</a>
</nav>

<!-- Retter -->
<main>
    <h1>Ukens retter</h1>
    <div class="rett">
        <h2>Linsesuppe</h2>
        <p>35 kr</p>
    </div>
    <div class="rett dagens">
        <h2>Pasta</h2>
        <p>45 kr</p>
    </div>
</main>
```

Det finnes bare én meny, så den får `id`. Rettene deler utseende og får `class`. En `id` skal bare finnes én gang på siden. Er det flere like, henter JavaScript som regel bare den første.
