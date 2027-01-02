---
tittel: Nummerert handleliste
niva: grunnleggende
rekkefolge: 1
---

Lag en liste med varene melk, brød, ost og epler.

a) Skriv ut alle varene med en løkke, én per linje.

b) Sett et nummer foran hver vare. Den første skal ha nummer 1.

c) Skriv ut antallet varer til slutt.

```text
1. melk
2. brød
3. ost
4. epler
Til sammen 4 varer
```

## Hint

Indeksen starter på 0, men nummeret skal starte på 1. Legg til 1 når du skriver ut nummeret.

## Løsning

### JavaScript

```js
// Skriver ut en nummerert handleliste
let groceries = ["melk", "brød", "ost", "epler"];
for (let i = 0; i < groceries.length; i++) {
    console.log(`${i + 1}. ${groceries[i]}`);
}
console.log(`Til sammen ${groceries.length} varer`);
```

### Python

```python
# Skriver ut en nummerert handleliste
groceries = ["melk", "brød", "ost", "epler"]
for i, item in enumerate(groceries):
    print(f"{i + 1}. {item}")
print(f"Til sammen {len(groceries)} varer")
```

### Utskrift

```text
1. melk
2. brød
3. ost
4. epler
Til sammen 4 varer
```
