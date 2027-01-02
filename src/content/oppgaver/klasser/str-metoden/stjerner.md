---
tittel: Vurdering med stjerner
niva: middels
rekkefolge: 2
---

a) Lag klassen `Review` med navnet på et spill og en vurdering fra 0 til 5.

b) `__str__` skal vise vurderingen med fylte og tomme stjerner, for eksempel «Labyrint ★★★☆☆».

c) Stopp med `ValueError` hvis vurderingen er ugyldig.

d) Test med 3, 5 og 7.

## Hint

Tekst kan ganges med et tall: `"★" * 3`.

## Løsning

```python
# Vurdering vist som stjerner
class Review:
    def __init__(self, game: str, rating: int) -> None:
        if rating < 0 or rating > 5:
            raise ValueError("Vurderingen må være fra 0 til 5")
        self.game = game
        self.rating = rating

    def __str__(self) -> str:
        return f"{self.game} {'★' * self.rating}{'☆' * (5 - self.rating)}"

for rating in [3, 5, 7]:
    try:
        print(Review("Labyrint", rating))
    except ValueError as error:
        print(error)
```

```text
Labyrint ★★★☆☆
Labyrint ★★★★★
Vurderingen må være fra 0 til 5
```
