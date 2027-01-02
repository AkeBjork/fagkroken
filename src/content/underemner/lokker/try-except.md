---
quiz:
    - type: flervalg
      tekst: 'Brukeren skriver `tolv` når programmet kjører `int(input("Alder: "))`. Hva skjer uten `try`?'
      valg:
          - Programmet stopper med `ValueError`
          - Variabelen får verdien 12
          - Variabelen får verdien 0
          - Programmet spør på nytt
      riktig: 1
      hint: '`int` kan bare gjøre om tekst som ser ut som et heltall.'
      forklaring: '`int("tolv")` går ikke, så Python stopper programmet med `ValueError`.'
    - type: utskrift
      kode:
          sprak: python
          tekst: |
              try:
                  number = int("7a")
                  print("Riktig")
              except ValueError:
                  print("Feil")
              print("Ferdig")
      svar: ["Feil\nFerdig"]
      hint: Hva skjer med resten av `try`-blokka når en linje i den feiler?
      forklaring: '`int("7a")` feiler, så resten av `try` hoppes over og `except` kjører. Etterpå går programmet videre som vanlig.'
    - type: skriv
      tekst: Hvilken feiltype får du når `int()` ikke klarer å gjøre om en tekst til et heltall?
      svar: [ValueError]
      hint: Navnet sier at det er noe galt med verdien (value).
      forklaring: '`ValueError` betyr at typen er riktig, men at verdien ikke kan brukes.'
    - type: flervalg
      tekst: Hvorfor bør du skrive `except ValueError` og ikke bare `except`?
      valg:
          - Bare `except` skjuler også andre feil i koden
          - Bare `except` er ikke lov i Python
          - '`except ValueError` er raskere'
          - Det er ingen forskjell
      riktig: 1
      hint: Hva om du har skrevet feil variabelnavn inne i `try`?
      forklaring: Uten feiltype fanges alle feil, også skrivefeil i din egen kode. Da blir de vanskelige å finne.
---

Når brukeren skriver noe programmet ikke kan bruke, stopper det med en feilmelding. Med `try` og `except` kan programmet ta imot feilen, og med en `while`-løkke kan det spørre på nytt. Det kalles å validere input.

## try og except

Koden som kan feile, står i `try`. Går det galt, hopper Python rett til `except`.

```python
# Prøver å gjøre om tekst til et heltall
text = "tolv"
try:
    age = int(text)
    print(f"Om ti år er du {age + 10} år.")
except ValueError:
    print("Det var ikke et heltall.")
```

### Utskrift

```text
Det var ikke et heltall.
```

Linjen med `print` i `try` kjøres ikke, fordi linjen før feilet. Uten `try` og `except` hadde hele programmet stoppet med `ValueError`.

## Spør til svaret er gyldig

Vi vet ikke hvor mange forsøk brukeren trenger, så dette er en oppgave for `while`. Variabelen `isValid` holder styr på om vi har fått et svar som kan brukes.

```python
# Spør til brukeren skriver et gyldig månednummer
isValid = False
while not isValid:
    try:
        month = int(input("Månednummer: "))
        if month >= 1 and month <= 12:
            isValid = True
        else:
            print("Skriv et tall fra 1 til 12.")
    except ValueError:
        print("Det var ikke et heltall.")
print(f"Du valgte måned {month}.")
```

Slik kan det se ut når brukeren skriver `tre`, `13` og `5`:

```text
Månednummer: tre
Det var ikke et heltall.
Månednummer: 13
Skriv et tall fra 1 til 12.
Månednummer: 5
Du valgte måned 5.
```

Programmet sjekker to ting. `try` og `except` tar seg av svar som ikke er tall. `if` tar seg av tall som er utenfor området.

## Vanlige feil

- **Bare `except:` uten feiltype:** da fanges alle feil, også skrivefeil i din egen kode. Skriv hvilken feil du venter, for eksempel `except ValueError`.
- **For mye kode i `try`:** ta bare med det som kan feile, og det som hører tett sammen med det.
- **Meldingen hjelper ikke:** «Feil!» sier ikke hva brukeren skal gjøre. «Skriv et tall fra 1 til 12» gjør det.
- **`isValid` settes for tidlig:** den skal først bli `True` når alle sjekkene er bestått.

## Desimaltall

Skal brukeren kunne skrive desimaltall, bruker du `float` i stedet for `int`. Python krever punktum som desimaltegn, så `2,5` gir `ValueError`. Du kan bytte ut kommaet først: `float(text.replace(",", "."))`.
