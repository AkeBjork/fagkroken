---
tittel: Hvem vinner?
niva: utfordring
rekkefolge: 3
---

```html
<div id="boks">
    <p class="melding">Hei!</p>
</div>
```

```css
#boks {
    color: green;
}

.melding {
    color: blue;
}

#boks p {
    color: red;
}

p {
    color: purple;
}
```

a) Hvilken farge får teksten? Forklar hvorfor de andre taper.

b) Du vil at klassen `melding` skal bestemme. Endre én selektor, uten å fjerne noen av reglene.

c) Hva skjer hvis regelen `#boks p` slettes?

## Hint

To av reglene treffer avsnittet svakere enn de andre. Én treffer det ikke direkte i det hele tatt.

## Løsning

a) Rød. `#boks p` har en `id` og er mest presis. `.melding` er svakere, og `p` er svakest. `#boks` treffer bare boksen, så den grønne fargen er arvet og taper mot alle reglene som treffer avsnittet.

b) Endre `.melding` til `#boks .melding`. Den har en `id` og en `class` og er mer presis enn `#boks p`.

c) Blå. `.melding` slår `p`, selv om `p` står sist.
