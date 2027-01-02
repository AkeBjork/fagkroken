---
tittel: Regelen som ikke virker
niva: middels
rekkefolge: 2
---

Boksen skal være smalere på liggende skjerm, men ingenting skjer:

```html
<div id="nyhet" class="boks">Turen er avlyst.</div>
```

```css
@media (orientation: landscape) {
    .boks {
        width: 50%;
    }
}

#nyhet {
    width: 100%;
}
```

a) Finn to grunner til at den vanlige regelen vinner.

b) Rett CSS-en.

c) Holder det å rette bare den ene av dem?

## Hint

Se både på hvor reglene står, og på hvor presise selektorene er.

## Løsning

a) `#nyhet` er en `id` og er mer presis enn `.boks`. I tillegg står media queryen først.

```css
#nyhet {
    width: 100%;
}

@media (orientation: landscape) {
    #nyhet {
        width: 50%;
    }
}
```

c) Nei. Flytter du bare media queryen nederst, vinner fortsatt `id`-en. Bytter du bare selektoren, er de like presise, og da vinner den som står sist.
