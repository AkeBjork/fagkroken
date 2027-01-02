---
tittel: Spør om alder
niva: grunnleggende
rekkefolge: 1
inndata: [femten, '15']
---

Lag et program som spør brukeren om alder.

a) Gjør om svaret til et heltall. Skriv ut en hjelpsom melding hvis det ikke går.

b) Spør på nytt til brukeren skriver et heltall.

c) Skriv til slutt ut hvor gammel brukeren er om ti år.

Slik kan det se ut når brukeren skriver `femten` og `15`:

```text
Hvor gammel er du? femten
Skriv alderen med siffer, for eksempel 17.
Hvor gammel er du? 15
Om ti år er du 25 år.
```

## Hint

Start med `isValid = False`. Linjen som setter den til `True`, må stå etter linjen med `int`. Da blir den hoppet over hvis `int` feiler.

## Løsning

```python
# Spør om alder til svaret er et heltall
isValid = False
while not isValid:
    try:
        age = int(input("Hvor gammel er du? "))
        isValid = True
    except ValueError:
        print("Skriv alderen med siffer, for eksempel 17.")
print(f"Om ti år er du {age + 10} år.")
```

```text
Hvor gammel er du? femten
Skriv alderen med siffer, for eksempel 17.
Hvor gammel er du? 15
Om ti år er du 25 år.
```
