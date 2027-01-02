---
tittel: Vis en vare
niva: grunnleggende
rekkefolge: 1
---

a) Lag klassen `Product` med navn og pris.

b) Lag `__str__`, så `print(product)` gir for eksempel «Sekk: 499.00 kr».

c) Lag en liste med tre varer, og skriv dem ut på hver sin linje.

## Hint

`{self.price:.2f}` viser tallet med to desimaler.

## Løsning

```python
# Varer som viser navn og pris
class Product:
    def __init__(self, name: str, price: float) -> None:
        self.name = name
        self.price = price

    def __str__(self) -> str:
        return f"{self.name}: {self.price:.2f} kr"

products = [Product("Sekk", 499), Product("Lue", 149.5), Product("Termos", 229)]
for product in products:
    print(product)
```

```text
Sekk: 499.00 kr
Lue: 149.50 kr
Termos: 229.00 kr
```
