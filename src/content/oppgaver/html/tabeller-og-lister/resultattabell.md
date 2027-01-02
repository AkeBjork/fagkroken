---
tittel: Resultater fra et løp
niva: middels
rekkefolge: 2
---

Tre lag har løpt stafett: Gaupene 41,2 s, Elgene 39,8 s og Orrfuglene 43,5 s.

a) Lag en tabell med plassering, lag og tid, sortert fra raskest til tregest.

b) Gi tabellen en tittel, og bruk riktige overskriftsceller.

c) Lag CSS som gir streker, luft i cellene og høyrejustert tid.

## Hint

Gi cellene med tid en klasse, så du kan velge dem i CSS.

## Løsning

```html
<table>
    <caption>Stafett, 4 × 60 meter</caption>
    <thead>
        <tr>
            <th scope="col">Plass</th>
            <th scope="col">Lag</th>
            <th scope="col" class="tid">Tid</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>1</td>
            <td>Elgene</td>
            <td class="tid">39,8 s</td>
        </tr>
        <tr>
            <td>2</td>
            <td>Gaupene</td>
            <td class="tid">41,2 s</td>
        </tr>
        <tr>
            <td>3</td>
            <td>Orrfuglene</td>
            <td class="tid">43,5 s</td>
        </tr>
    </tbody>
</table>
```

```css
table {
    border-collapse: collapse;
}

th, td {
    border: 1px solid #8a94a6;
    padding: 0.5rem;
    text-align: left;
}

th.tid, td.tid {
    text-align: right;
}
```
