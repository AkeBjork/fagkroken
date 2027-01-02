---
tittel: Punktliste eller nummerert liste?
niva: grunnleggende
rekkefolge: 1
---

Lag begge listene med riktig type:

a) tre ting du trenger for å lage en smoothie

b) fire steg for å lage den

c) Legg til en liste med to forslag til bær inne i punktet «bær».

## Hint

Listen i c står inne i `<li>`-elementet, etter ordet «bær».

## Løsning

```html
<h2>Du trenger</h2>
<ul>
    <li>yoghurt</li>
    <li>banan</li>
    <li>bær
        <ul>
            <li>blåbær</li>
            <li>bringebær</li>
        </ul>
    </li>
</ul>

<h2>Slik gjør du</h2>
<ol>
    <li>Skrell bananen.</li>
    <li>Ha alt i en blender.</li>
    <li>Kjør til det er jevnt.</li>
    <li>Hell i et glass.</li>
</ol>
```
