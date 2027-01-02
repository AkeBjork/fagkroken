---
tittel: Tre bokser på rad
niva: grunnleggende
rekkefolge: 1
---

a) Lag tre bokser med tallene 1, 2 og 3 ved siden av hverandre, med luft mellom.

b) Samle dem midt på siden.

c) Spre dem så den første er helt til venstre og den siste helt til høyre.

d) Legg dem under hverandre.

## Hint

Alle fire løses på forelderen. Du trenger ikke endre noe på boksene.

## Løsning

```html
<div id="rad">
    <div class="boks">1</div>
    <div class="boks">2</div>
    <div class="boks">3</div>
</div>
```

```css
#rad {
    display: flex;
    gap: 1rem;
    justify-content: center;
}

.boks {
    padding: 2rem;
    background-color: #eef3fa;
}
```

I c bytter du til `justify-content: space-between;`. I d legger du til `flex-direction: column;`.
