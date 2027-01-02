---
tittel: Kopi eller samme liste?
niva: middels
rekkefolge: 2
---

Du skal lage en reservekopi av en handleliste før du endrer den.

a) Lag en liste med to varer. Lag `backup` ved å skrive `backup = groceries`. Legg til en vare i `groceries`, og skriv ut lengden på begge listene.

b) Forklar hva som gikk galt.

c) Rett koden, så reservekopien fortsatt har to varer.

```text
3
2
```

## Hint

Blir det laget en ny liste når du skriver `backup = groceries`, eller får den samme lista et navn til?

## Løsning

I oppgave a blir begge lengdene 3, fordi begge navnene peker på samme liste.

### JavaScript

```js
// Lager en ekte kopi av lista
let groceries = ["ost", "brød"];
let backup = groceries.slice();
groceries.push("melk");
console.log(groceries.length);
console.log(backup.length);
```

### Python

```python
# Lager en ekte kopi av lista
groceries = ["ost", "brød"]
backup = groceries.copy()
groceries.append("melk")
print(len(groceries))
print(len(backup))
```

### Utskrift

```text
3
2
```
