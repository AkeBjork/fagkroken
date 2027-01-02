---
tittel: Fra diagram til kode
niva: middels
rekkefolge: 2
---

Skriv klassen i Python ut fra diagrammet. `deposit` skal bare godta beløp over 0 og returnerer om det gikk bra.

<div class="diagram"><svg viewBox="0 0 340 132" width="340" height="132" role="img" aria-labelledby="uml-konto-tittel uml-konto-tekst" font-size="15"><title id="uml-konto-tittel">Klassediagram for Account</title><desc id="uml-konto-tekst">Attributtene er owner av typen str og balance, som er privat og av typen float. Metodene er deposit med amount av typen float, som returnerer bool, og getBalance, som returnerer float.</desc><path class="form" d="M40 1h260v130h-260zM40 29h260M40 80h260"/><text class="kode" x="170.0" y="21" text-anchor="middle" font-weight="700">Account</text><text class="kode" x="48" y="49">+ owner: str</text><text class="kode" x="48" y="70">- balance: float</text><text class="kode" x="48" y="100">+ deposit(amount: float): bool</text><text class="kode" x="48" y="121">+ getBalance(): float</text></svg></div>

## Hint

Minustegnet betyr at attributtet er privat. Hvordan skrives det i Python?

Konstruktøren er ikke med i diagrammet, men du trenger den.

## Løsning

```python
# Konto med privat saldo
class Account:
    def __init__(self, owner: str) -> None:
        self.owner = owner
        self.__balance = 0.0

    def deposit(self, amount: float) -> bool:
        if amount <= 0:
            return False
        self.__balance += amount
        return True

    def getBalance(self) -> float:
        return self.__balance


account = Account("Ugle")
print(account.deposit(250))
print(account.deposit(-10))
print(account.getBalance())
```

```text
True
False
250.0
```
