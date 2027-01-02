---
tittel: Fire kolonner
niva: grunnleggende
rekkefolge: 1
---

a) Lag et rutenett med åtte ruter fordelt på fire like kolonner.

b) Gi rutene bakgrunnsfarge, og lag luft mellom dem.

c) Gjør den første kolonnen dobbelt så bred som de andre.

## Hint

Hvor mange deler blir det til sammen i c?

## Løsning

```html
<div id="rutenett">
    <div>1</div>
    <div>2</div>
    <div>3</div>
    <div>4</div>
    <div>5</div>
    <div>6</div>
    <div>7</div>
    <div>8</div>
</div>
```

```css
#rutenett {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 0.5rem;
}

#rutenett div {
    padding: 1rem;
    background-color: #eef3fa;
}
```

I c bruker du `grid-template-columns: 2fr 1fr 1fr 1fr;`. Det er fem deler, og den første kolonnen får to av dem.
