---
tittel: Rydd opp i HTML-en
niva: utfordring
rekkefolge: 3
---

Denne siden ser grei ut i nettleseren, men koden er dårlig:

```html
<h4>Sjakklubben</h4>
<div>Hjem Turneringer</div>
<br><br><br>
<h1>Treningstider</h1>
Mandag kl. 18<br>
Onsdag kl. 18<br>
<h1>Kontakt</h1>
Send en e-post.
```

a) Finn minst fire problemer.

b) Skriv siden på nytt med riktig struktur.

c) Hvordan får du mer luft mellom delene uten `<br>`?

## Hint

Hva er tittelen på siden, og hva er delene? Hvilke tagger forteller hva menyen og hovedinnholdet er?

## Løsning

Problemene: tittelen er `<h4>`, delene er `<h1>`, menyen er en vanlig `<div>` uten lenker, teksten står uten tagg, og `<br>` brukes til å lage luft.

```html
<header>
    <h1>Sjakklubben</h1>
</header>
<nav id="meny">
    <a href="index.html">Hjem</a>
    <a href="turneringer.html">Turneringer</a>
</nav>
<main>
    <h2>Treningstider</h2>
    <ul>
        <li>Mandag kl. 18</li>
        <li>Onsdag kl. 18</li>
    </ul>
    <h2>Kontakt</h2>
    <p>Send en e-post.</p>
</main>
```

Luften lages med `margin` i CSS.
