---
tittel: Billigste kafé
niva: middels
rekkefolge: 2
---

Fire kafeer selger kakao: Hjørnet 42 kr, Havna 38 kr, Toppen 55 kr og Parken 45 kr.

a) Lag en liste med ordbøker, og finn den billigste kafeen uten å sortere.

b) Regn ut gjennomsnittsprisen.

c) Skriv ut hvor mye dyrere hver kafé er enn den billigste, i to kolonner.

## Hint

Husk hele ordboken til den billigste, ikke bare prisen.

## Løsning

```python
# Sammenligner prisen på kakao
cafes = [
    {"name": "Hjørnet", "price": 42},
    {"name": "Havna", "price": 38},
    {"name": "Toppen", "price": 55},
    {"name": "Parken", "price": 45},
]
cheapest = cafes[0]
total = 0
for cafe in cafes:
    total += cafe["price"]
    if cafe["price"] < cheapest["price"]:
        cheapest = cafe
print("Billigst:", cheapest["name"])
print("Snitt:", total / len(cafes))
for cafe in cafes:
    print(f"{cafe['name']:<10}{cafe['price'] - cheapest['price']:>3} kr")
```

```text
Billigst: Havna
Snitt: 45.0
Hjørnet     4 kr
Havna       0 kr
Toppen     17 kr
Parken      7 kr
```
