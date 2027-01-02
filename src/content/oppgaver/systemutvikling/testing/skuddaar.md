---
tittel: Testtabell for skuddår
niva: middels
rekkefolge: 2
---

Et år er skuddår når det kan deles på 4. Unntaket er hele hundreår, som bare er skuddår når de kan deles på 400.

a) Lag en liste med minst fem tester. Hver test er en tuppel med år og forventet svar. Ta med alle reglene.

b) Lag funksjonen, og kjør testene i en løkke.

c) Hvilken av testene dine ville oppdaget at noen hadde glemt regelen om 400?

## Hint

Nyttige år er 2023, 2024, 1900 og 2000.

## Løsning

```python
# Tester alle reglene for skuddår
def isLeapYear(year):
    if year % 400 == 0:
        return True
    if year % 100 == 0:
        return False
    return year % 4 == 0

tests = [(2023, False), (2024, True), (1900, False), (2000, True), (2100, False)]
for year, expected in tests:
    if isLeapYear(year) == expected:
        print(f"OK: {year}")
    else:
        print(f"FEIL: {year}")
```

```text
OK: 2023
OK: 2024
OK: 1900
OK: 2000
OK: 2100
```

Testen med 2000. Uten regelen om 400 ville funksjonen svart `False`.
