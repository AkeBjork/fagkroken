---
quiz:
    - type: flervalg
      tekst: 'Hva betyr to understreker først i `self.__balance`?'
      valg: [Attributtet skal bare brukes inne i klassen, Attributtet er en konstant, Attributtet er tomt, Attributtet er en metode]
      riktig: 1
      hint: Det motsatte kalles «public».
      forklaring: Variabelen er privat. Andre deler av programmet skal bruke metodene i klassen.
    - type: flervalg
      tekst: 'I et klassediagram står det `- balance: float`. Hva betyr minustegnet?'
      valg: [Privat, Negativt tall, Slettet, Arvet]
      riktig: 1
      hint: '`+` betyr at alle kan bruke attributtet.'
      forklaring: '`-` er privat, `+` er offentlig, og `#` er beskyttet.'
    - type: flervalg
      tekst: Hvorfor gjør vi variabler private?
      valg: [For at de bare skal endres på måter klassen har kontroll på, For å skjule dem for hackere, For at programmet skal gå raskere, Fordi Python krever det]
      riktig: 1
      hint: Hva kan gå galt hvis hvem som helst kan sette en verdi?
      forklaring: Alle endringer går gjennom metoder som kan sjekke verdien først. Det er ikke en sikring mot angrep.
---

En privat variabel er et attributt som bare klassen selv skal bruke. Resten av programmet bruker metodene.

## Problemet

```python
# Hvem som helst kan sette en ugyldig verdi
class Account:
    def __init__(self) -> None:
        self.balance = 0

account = Account()
account.balance = -5000
print(account.balance)
```

```text
-5000
```

Klassen har ingen kontroll. En skrivefeil et helt annet sted kan ødelegge objektet.

## Gjør attributtet privat

Sett to understreker foran navnet, og lag metoder for det som skal være lov.

```python
# Saldoen kan bare endres gjennom metodene
class Account:
    def __init__(self) -> None:
        self.__balance = 0

    def deposit(self, amount: float) -> None:
        if amount <= 0:
            raise ValueError("Beløpet må være større enn 0")
        self.__balance += amount

    def getBalance(self) -> float:
        return self.__balance

account = Account()
account.deposit(300)
print(account.getBalance())
try:
    print(account.__balance)
except AttributeError:
    print("Saldoen er privat")
```

```text
300
Saldoen er privat
```

En metode som bare henter en verdi, kalles en get-metode (getter). En som setter den, kalles en set-metode (setter).

## Tre nivåer

| I Python | I klassediagram | Betyr |
|---|---|---|
| `balance` | `+` | offentlig: alle kan bruke den |
| `_balance` | `#` | beskyttet: for klassen og subklassene |
| `__balance` | `-` | privat: bare for klassen |

Én understrek er bare en avtale mellom programmerere. Python hindrer ingen i å bruke variabelen.

## Helt sperret?

Nei. Python gir variabelen et annet navn bak kulissene, så du ikke bruker den ved et uhell. Den som virkelig vil, kan fortsatt finne den. Private variabler er til for ryddig kode, og de er ikke en måte å skjule passord på.

## Subklasser

En subklasse når ikke en privat variabel i superklassen direkte. Bruk metodene, eller én understrek når subklassene skal ha tilgang.

```python
# Sparekontoen bruker metodene i superklassen
class Account:
    def __init__(self) -> None:
        self.__balance = 0

    def deposit(self, amount: float) -> None:
        self.__balance += amount

    def getBalance(self) -> float:
        return self.__balance


class SavingsAccount(Account):
    def addInterest(self) -> None:
        self.deposit(self.getBalance() * 0.04)


savings = SavingsAccount()
savings.deposit(1000)
savings.addInterest()
print(savings.getBalance())
```

```text
1040.0
```

## Når trenger du det?

Mange programmer klarer seg fint med vanlige attributter. Gjør en variabel privat når en gal verdi vil ødelegge objektet. Til eksamen må du kunne lese `-` og `#` i et [klassediagram](../../uml/klassediagram/), og forklare at dette er en del av innkapsling.
