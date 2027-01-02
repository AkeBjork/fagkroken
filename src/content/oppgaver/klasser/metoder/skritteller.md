---
tittel: Skritteller
niva: grunnleggende
rekkefolge: 1
---

a) Lag klassen `StepCounter`. Den starter på 0 skritt og har et mål som gis når objektet lages.

b) Lag en metode som legger til skritt.

c) Lag en metode som returnerer om målet er nådd.

d) Test med et mål på 8000, og gå først 5000 og så 3500 skritt.

## Hint

En metode kan returnere en sammenligning direkte, for eksempel `return a >= b`.

## Løsning

```python
# Teller skritt mot et mål
class StepCounter:
    def __init__(self, goal: int) -> None:
        self.goal = goal
        self.steps = 0

    def walk(self, steps: int) -> None:
        self.steps += steps

    def isGoalReached(self) -> bool:
        return self.steps >= self.goal

stepCounter = StepCounter(8000)
stepCounter.walk(5000)
print(stepCounter.isGoalReached())
stepCounter.walk(3500)
print(stepCounter.isGoalReached())
```

```text
False
True
```
