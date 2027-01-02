---
tittel: Tekst oppå et bilde
niva: utfordring
rekkefolge: 3
---

a) Lag et bilde med en liten merkelapp oppå, i hjørnet øverst til høyre. På merkelappen står det «Nyhet».

b) Merkelappen skal ligge i hjørnet av bildet, også når bildet blir mindre.

c) Hvorfor trenger forelderen `position: relative;`?

d) Hva må du tenke på for at teksten skal kunne leses?

## Hint

Merkelappen får `position: absolute;` og avstander fra toppen og høyre side.

## Løsning

```html
<div class="bildekort">
    <img src="src/sykkel.jpg" alt="Grønn sykkel mot en murvegg">
    <span class="merke">Nyhet</span>
</div>
```

```css
.bildekort {
    position: relative;
    max-width: 25rem;
}

.bildekort img {
    display: block;
    width: 100%;
}

.merke {
    position: absolute;
    top: 0.5rem;
    right: 0.5rem;
    padding: 0.25rem 0.75rem;
    background-color: #1d2f5f;
    color: white;
}
```

`absolute` regner plassen fra nærmeste forelder som har `position`. Uten `relative` på kortet ville merkelappen havnet i hjørnet av siden. Merkelappen har egen bakgrunn, så kontrasten er god uansett hvilket bilde den ligger på.
