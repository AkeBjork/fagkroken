---
tittel: Bytt plass
niva: utfordring
rekkefolge: 3
---

To spillere skal bytte plass. Ane står på venstre side og Bo på høyre.

a) Lag variablene `left` og `right` med de to navnene.

b) Forklar hvorfor `left = right` og så `right = left` ikke virker.

c) Bytt om verdiene, så Bo står til venstre og Ane til høyre. Du kan ikke skrive navnene på nytt.

```text
Venstre: Bo
Høyre: Ane
```

## Hint

Tenk på to glass med ulik saft som skal bytte innhold. Hva trenger du i tillegg?

## Løsning 1

Etter `left = right` er begge verdiene «Bo», og «Ane» er borte. En tredje variabel tar vare på den første verdien.

### JavaScript

```js
// Bytter om to verdier med en hjelpevariabel
let left = "Ane";
let right = "Bo";
let temporary = left;
left = right;
right = temporary;
console.log(`Venstre: ${left}`);
console.log(`Høyre: ${right}`);
```

### Python

```python
# Bytter om to verdier med en hjelpevariabel
left = "Ane"
right = "Bo"
temporary = left
left = right
right = temporary
print(f"Venstre: {left}")
print(f"Høyre: {right}")
```

### Utskrift

```text
Venstre: Bo
Høyre: Ane
```

## Løsning 2

### JavaScript

Begge verdiene kan byttes på én linje med en liste på hver side.

```js
// Bytter om to verdier på én linje
let left = "Ane";
let right = "Bo";
[left, right] = [right, left];
console.log(`Venstre: ${left}`);
console.log(`Høyre: ${right}`);
```

### Python

Begge verdiene kan byttes på én linje.

```python
# Bytter om to verdier på én linje
left = "Ane"
right = "Bo"
left, right = right, left
print(f"Venstre: {left}")
print(f"Høyre: {right}")
```

### Utskrift

```text
Venstre: Bo
Høyre: Ane
```

Bytte av verdier brukes blant annet når en liste skal sorteres.
