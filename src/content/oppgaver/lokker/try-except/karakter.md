---
tittel: Gyldig karakter
niva: middels
rekkefolge: 2
inndata: [fem, '7', '5']
---

Lag et program som spør etter en karakter fra 1 til 6.

a) Godta bare hele tall fra 1 til 6, og spør på nytt ellers.

b) Gi ulike meldinger når svaret ikke er et tall, og når tallet er utenfor området.

c) Tell forsøkene, og skriv ut antallet til slutt.

Slik kan det se ut når brukeren skriver `fem`, `7` og `5`:

```text
Karakter: fem
Skriv karakteren med siffer.
Karakter: 7
Karakteren må være fra 1 til 6.
Karakter: 5
Karakteren 5 er registrert etter 3 forsøk.
```

## Hint

Telleren må øke i hver runde, også når `int` feiler. Hvor i løkka må linjen stå da?

## Løsning 1

```python
# Spør til brukeren skriver en gyldig karakter
isValid = False
attempts = 0
while not isValid:
    attempts += 1
    try:
        grade = int(input("Karakter: "))
        if grade >= 1 and grade <= 6:
            isValid = True
        else:
            print("Karakteren må være fra 1 til 6.")
    except ValueError:
        print("Skriv karakteren med siffer.")
print(f"Karakteren {grade} er registrert etter {attempts} forsøk.")
```

```text
Karakter: fem
Skriv karakteren med siffer.
Karakter: 7
Karakteren må være fra 1 til 6.
Karakter: 5
Karakteren 5 er registrert etter 3 forsøk.
```

## Løsning 2

`while True` med `break` gir samme resultat. Løkka har da ingen betingelse som viser når den stopper, så du må lete etter `break` for å se det.

```python
# Spør til brukeren skriver en gyldig karakter, med break
attempts = 0
while True:
    attempts += 1
    try:
        grade = int(input("Karakter: "))
        if grade >= 1 and grade <= 6:
            break
        print("Karakteren må være fra 1 til 6.")
    except ValueError:
        print("Skriv karakteren med siffer.")
print(f"Karakteren {grade} er registrert etter {attempts} forsøk.")
```
