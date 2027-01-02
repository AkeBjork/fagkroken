---
tittel: Et pent kort
niva: middels
rekkefolge: 2
---

a) Lag et kort med en overskrift og et avsnitt om en bok.

b) Kortet skal være høyst 20rem bredt og stå midt på siden.

c) Gi det kant, runde hjørner, bakgrunnsfarge og luft inni.

d) Overskriften har for mye luft over seg. Fjern den.

## Hint

Overskrifter har egen `margin` fra nettleseren. Den kan settes til 0.

## Løsning

```html
<div class="kort">
    <h2>Havet under oss</h2>
    <p>En roman om en ubåt som forsvinner.</p>
</div>
```

```css
* {
    box-sizing: border-box;
}

.kort {
    max-width: 20rem;
    margin: 1rem auto;
    padding: 1.5rem;
    border: 2px solid #23408e;
    border-radius: 0.75rem;
    background-color: #eef3fa;
}

.kort h2 {
    margin-top: 0;
}
```
