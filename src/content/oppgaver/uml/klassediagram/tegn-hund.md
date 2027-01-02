---
tittel: Fra kode til diagram
niva: grunnleggende
rekkefolge: 1
---

Tegn klassediagrammet til denne klassen:

```python
# En hund med navn og alder
class Dog:
    def __init__(self, name: str, age: int) -> None:
        self.name = name
        self.age = age

    def bark(self) -> None:
        print("Voff!")

    def isAdult(self) -> bool:
        return self.age >= 2
```

## Hint

Den første metoden returnerer ingenting, og konstruktøren skal ikke være med.

## Løsning

<div class="diagram"><svg viewBox="0 0 340 132" width="340" height="132" role="img" aria-labelledby="uml-hund-tittel uml-hund-tekst" font-size="15"><title id="uml-hund-tittel">Klassediagram for Dog</title><desc id="uml-hund-tekst">Attributtene er name av typen str og age av typen int. Metodene er bark, som returnerer void, og isAdult, som returnerer bool.</desc><path class="form" d="M70 1h200v130h-200zM70 29h200M70 80h200"/><text class="kode" x="170.0" y="21" text-anchor="middle" font-weight="700">Dog</text><text class="kode" x="78" y="49">+ name: str</text><text class="kode" x="78" y="70">+ age: int</text><text class="kode" x="78" y="100">+ bark(): void</text><text class="kode" x="78" y="121">+ isAdult(): bool</text></svg></div>
