---
tittel: Poengtavle
niva: middels
rekkefolge: 2
---

Tre spillere har spilt: Ada fikk 1250 poeng, Benjamin 980 og Cleo 15.

Skriv ut en poengtavle der navnene står til venstre og poengene til høyre. Overskriften skal stå i midten, med bindestreker på begge sider.

```text
----- POENG -----
Ada          1250
Benjamin      980
Cleo           15
```

## Hint

Hver linje er 17 tegn bred. La navnet få 10 tegn og poengene 7.

Overskriften med mellomrom rundt, `" POENG "`, kan stå i midten av et felt med fylltegnet `-`.

## Løsning

```python
# Skriver ut en poengtavle med faste bredder
names = ["Ada", "Benjamin", "Cleo"]
scores = [1250, 980, 15]
title = " POENG "
print(f"{title:-^17}")
for i in range(len(names)):
    print(f"{names[i]:<10}{scores[i]:>7}")
```

```text
----- POENG -----
Ada          1250
Benjamin      980
Cleo           15
```
