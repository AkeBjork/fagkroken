---
tittel: Farger som tupler
niva: grunnleggende
rekkefolge: 1
---

a) Lag en tuppel for fargen lilla med verdiene 128, 0 og 128.

b) Pakk den ut i tre variabler, og skriv ut den blå verdien.

c) Prøv å endre den røde verdien. Hva skjer, og hvorfor?

d) Lag en ny tuppel som er lysere, ved å legge 60 til hver verdi.

## Hint

En ny tuppel kan lages av de tre variablene fra b.

## Løsning

```python
# Lager en lysere utgave av en farge
purple = (128, 0, 128)
red, green, blue = purple
print(blue)
lightPurple = (red + 60, green + 60, blue + 60)
print(lightPurple)
```

```text
128
(188, 60, 188)
```

I c får du `TypeError`, fordi en tuppel ikke kan endres. Derfor lages det en ny i d.
