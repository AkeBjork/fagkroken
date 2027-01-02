---
tittel: Fra beskrivelse til kode
niva: grunnleggende
rekkefolge: 1
---

Et flytdiagram er beskrevet med ord:

1. Start
2. Sett temperaturen til 3
3. Valg: Er temperaturen under 0?
4. Ja: Skriv «Det er minusgrader»
5. Nei: Skriv «Det er plussgrader eller null»
6. Slutt

a) Tegn diagrammet med riktige former.

b) Skriv koden.

```text
Det er plussgrader eller null
```

## Hint

Et valg er en rombe med to piler ut. En utskrift er et parallellogram.

## Løsning

Diagrammet har en avrundet boks for start og slutt, et rektangel for å sette temperaturen, en rombe for valget og to parallellogrammer for utskriftene.

### JavaScript

```js
// Følger flytdiagrammet
let temperature = 3;
if (temperature < 0) {
    console.log("Det er minusgrader");
} else {
    console.log("Det er plussgrader eller null");
}
```

### Python

```python
# Følger flytdiagrammet
temperature = 3
if temperature < 0:
    print("Det er minusgrader")
else:
    print("Det er plussgrader eller null")
```

### Utskrift

```text
Det er plussgrader eller null
```
