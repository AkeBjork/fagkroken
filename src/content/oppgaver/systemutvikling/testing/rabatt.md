---
tittel: Finn feilen med en test
niva: grunnleggende
rekkefolge: 1
---

Kunder som handler for 500 kr eller mer, skal få 100 kr i rabatt. Koden ser slik ut:

```python
# Gir rabatt på store kjøp
def getSalePrice(price):
    if price > 500:
        return price - 100
    return price
```

a) Hvilke verdier bør du teste? Skriv hva du forventer for hver av dem.

b) Lag tester med `assert`, og finn feilen.

c) Rett koden.

## Hint

Test rett under, på og rett over grensen.

## Løsning

Forventet: 499 gir 499, 500 gir 400, og 501 gir 401. Testen med 500 feiler, fordi det står `>` i stedet for `>=`.

```python
# Rettet: 500 kr gir også rabatt
def getSalePrice(price):
    if price >= 500:
        return price - 100
    return price

assert getSalePrice(499) == 499, "499 skal ikke gi rabatt"
assert getSalePrice(500) == 400, "500 skal gi rabatt"
assert getSalePrice(501) == 401, "501 skal gi rabatt"
print("Alle testene gikk bra")
```

```text
Alle testene gikk bra
```
