---
quiz:
    - type: utskrift
      kode:
          sprak: python
          tekst: |
              price = 49.5
              print(f"{price:.2f} kr")
      svar: [49.50 kr]
      hint: Hvor mange desimaler gir `.2f`?
      forklaring: '`.2f` gir alltid to desimaler, så 49.5 blir 49.50.'
    - type: flervalg
      tekst: Hva betyr 8 i `{price:8.2f}`?
      valg:
          - Feltet er minst 8 tegn bredt
          - Tallet får 8 desimaler
          - Tallet ganges med 8
          - Tallet rundes av til nærmeste 8
      riktig: 1
      hint: Tallet etter punktumet er antall desimaler. Hva styrer tallet foran?
      forklaring: Tallet foran punktumet er bredden. Er tallet kortere, fylles det på med mellomrom foran.
    - type: utskrift
      kode:
          sprak: python
          tekst: |
              name = "Jo"
              print(f"|{name:>5}|")
      svar: ['|   Jo|']
      hint: '`>` skyver teksten mot høyre i et felt på 5 tegn.'
      forklaring: «Jo» er 2 tegn, så det kommer 3 mellomrom foran.
    - type: flervalg
      tekst: Hva skjer hvis du glemmer `f` foran anførselstegnet?
      valg:
          - Krøllparentesene og navnet skrives ut som vanlig tekst
          - Programmet stopper med en feil
          - Verdien vises uten desimaler
          - Ingenting, `f` er valgfri
      riktig: 1
      hint: Uten `f` er det en helt vanlig tekst.
      forklaring: Uten `f` er `{name}` bare tegn i teksten, og Python setter ikke inn verdien.
---

Med en f-streng kan du sette verdier rett inn i en tekst og bestemme hvordan de skal se ut. Skriv `f` foran anførselstegnet, og verdien i krøllparenteser.

## Verdier og uttrykk

Alt som står mellom krøllparentesene, blir regnet ut. Det kan være en variabel, et regnestykke eller et funksjonskall.

```python
# Verdier, regnestykker og funksjoner i en f-streng
name = "Olga"
age = 16
print(f"{name} er {age} år.")
print(f"Om to år er {name} {age + 2} år.")
print(f"Navnet har {len(name)} bokstaver.")
```

```text
Olga er 16 år.
Om to år er Olga 18 år.
Navnet har 4 bokstaver.
```

## Desimaler

Etter et kolon kan du skrive hvordan verdien skal vises. `.2f` betyr to desimaler.

```python
# Viser prisen med to desimaler
price = 49.99
print(f"Med moms: {price * 1.25}")
print(f"Med moms: {price * 1.25:.2f}")
```

```text
Med moms: 62.487500000000004
Med moms: 62.49
```

Bare visningen rundes av. Verdien i variabelen er den samme.

## Bredde og retning

Et tall etter kolonet gir feltet en fast bredde. Tegnet foran bestemmer retningen.

| Kode | Plassering |
|---|---|
| `{word:<10}` | til venstre |
| `{word:>10}` | til høyre |
| `{word:^10}` | i midten |

```python
# Strekene viser hvor feltet starter og slutter
word = "Python"
print(f"|{word:<10}|")
print(f"|{word:>10}|")
print(f"|{word:^10}|")
```

```text
|Python    |
|    Python|
|  Python  |
```

Uten retning havner tekst til venstre og tall til høyre. Et tegn foran retningen fyller tomrommet: `{word:-^10}` gir `--Python--`.

## En ryddig tabell

Bruker du samme bredde på alle linjene, står verdiene rett under hverandre.

```python
# Skriver ut varer og priser i kolonner
groceries = ["Brus", "Sjokolade", "Is"]
prices = [25, 32.5, 9.9]
for i in range(len(groceries)):
    print(f"{groceries[i]:<12}{prices[i]:8.2f} kr")
```

```text
Brus           25.00 kr
Sjokolade      32.50 kr
Is              9.90 kr
```

`:<12` er navnet i et felt på 12 tegn. `:8.2f` er prisen i et felt på 8 tegn med to desimaler.
