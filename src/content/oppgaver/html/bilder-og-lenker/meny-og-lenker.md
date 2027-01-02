---
tittel: Lenker av tre slag
niva: middels
rekkefolge: 2
---

Lag en side om et sted du vil anbefale.

a) Lag en meny med lenker til to sider på ditt eget nettsted.

b) Lag en lenke til et annet nettsted som åpnes i ny fane.

c) Lag en lenke øverst som hopper til delen «Slik kommer du dit» lenger ned på siden.

d) Les bare lenketekstene høyt. Gir de mening alene?

## Hint

Lenken i c trenger en `id` å hoppe til.

## Løsning

```html
<nav id="meny">
    <a href="index.html">Hjem</a>
    <a href="bilder.html">Bilder</a>
</nav>
<main>
    <h1>Fyret på Sletta</h1>
    <a href="#veien">Slik kommer du dit</a>
    <p>Sjekk <a href="https://www.yr.no" target="_blank" rel="noopener noreferrer">værmeldingen på Yr</a> før du drar.</p>

    <h2 id="veien">Slik kommer du dit</h2>
    <p>Ta bussen til endeholdeplassen, og følg stien langs sjøen.</p>
</main>
```
