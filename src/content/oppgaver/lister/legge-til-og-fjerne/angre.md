---
tittel: Angreknappen
niva: utfordring
rekkefolge: 3
---

Et tegneprogram husker handlingene dine i en liste, så du kan angre den siste. Det du angrer, kan også gjøres om igjen.

Programmet får disse hendelsene: «strek», «sirkel», «angre», «firkant», «angre», «angre», «gjør om».

a) Lag to lister: én for det som er gjort, og én for det som er angret.

b) Gå gjennom hendelsene og oppdater listene.

c) Hva skal skje når brukeren angrer og det ikke er noe igjen å angre?

```text
Gjort: strek
Angret: firkant
```

## Hint

«Angre» flytter det siste elementet fra den ene lista til den andre. «Gjør om» flytter det tilbake.

Det å fjerne det siste elementet gir deg også verdien. Den kan du legge rett inn i den andre lista.

Når noe nytt tegnes, er det vanlig at det som var angret, ikke lenger kan gjøres om.

## Løsning

### JavaScript

```js
// Styrer angre og gjør om med to arrayer
let actions = ["strek", "sirkel", "angre", "firkant", "angre", "angre", "gjør om"];
let doneActions = [];
let undoneActions = [];
for (let i = 0; i < actions.length; i++) {
    let action = actions[i];
    if (action === "angre") {
        if (doneActions.length > 0) {
            undoneActions.push(doneActions.pop());
        }
    } else if (action === "gjør om") {
        if (undoneActions.length > 0) {
            doneActions.push(undoneActions.pop());
        }
    } else {
        doneActions.push(action);
        undoneActions = [];
    }
}
console.log(`Gjort: ${doneActions.join(", ")}`);
console.log(`Angret: ${undoneActions.join(", ")}`);
```

### Python

```python
# Styrer angre og gjør om med to lister
actions = ["strek", "sirkel", "angre", "firkant", "angre", "angre", "gjør om"]
doneActions = []
undoneActions = []
for action in actions:
    if action == "angre":
        if len(doneActions) > 0:
            undoneActions.append(doneActions.pop())
    elif action == "gjør om":
        if len(undoneActions) > 0:
            doneActions.append(undoneActions.pop())
    else:
        doneActions.append(action)
        undoneActions = []
print("Gjort:", ", ".join(doneActions))
print("Angret:", ", ".join(undoneActions))
```

### Utskrift

```text
Gjort: strek
Angret: firkant
```

En liste der du bare legger til og fjerner bakerst, kalles en stabel. Det siste som kom inn, går først ut.
