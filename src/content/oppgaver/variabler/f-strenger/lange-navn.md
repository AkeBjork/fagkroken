---
tittel: Tabell som tåler lange navn
niva: utfordring
rekkefolge: 3
---

En tabell over land og folketall ser rotete ut når navnene er lange.

```python
countries = ["Norge", "Bosnia-Hercegovina", "Island"]
populations = [5.6, 3.2, 0.4]
```

a) Skriv ut landene i et felt på 10 tegn og folketallet (i millioner) med én desimal. Hva skjer med det lange navnet?

b) Kutt navn som er lengre enn 10 tegn, så kolonnene alltid står rett. `:<10.10` betyr minst 10 og høyst 10 tegn.

c) La brukeren av programmet se at navnet er kuttet: vis de ni første tegnene og et punktum.

```text
Norge        5.6
Bosnia-He.   3.2
Island       0.4
```

## Hint

I oppgave c må navnet kortes ned før det settes inn, og bare hvis det er lengre enn 10 tegn.

## Løsning

```python
# Skriver ut land, og kutter navn som er for lange
countries = ["Norge", "Bosnia-Hercegovina", "Island"]
populations = [5.6, 3.2, 0.4]
for i in range(len(countries)):
    name = countries[i]
    if len(name) > 10:
        name = name[:9] + "."
    print(f"{name:<10}{populations[i]:6.1f}")
```

```text
Norge        5.6
Bosnia-He.   3.2
Island       0.4
```

I oppgave a skyver det lange navnet folketallet mot høyre. Bredden er bare det minste feltet kan være.
