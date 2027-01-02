---
tittel: Bursdagskalender
niva: grunnleggende
rekkefolge: 1
---

a) Lag en ordbok med tre kjæledyr som nøkler og fødselsmåneden som verdi.

b) Skriv ut måneden til ett av dem.

c) Legg til et fjerde dyr, og rett måneden til det første.

d) Skriv ut alle på formen «Pus har bursdag i mai.»

## Hint

`items()` gir både navnet og måneden i hver runde.

## Løsning

```python
# Bursdagene til kjæledyrene
birthdays = {"Pus": "april", "Snurre": "august", "Bamse": "januar"}
print(birthdays["Snurre"])
birthdays["Pip"] = "juni"
birthdays["Pus"] = "mai"
for name, month in birthdays.items():
    print(f"{name} har bursdag i {month}.")
```

```text
august
Pus har bursdag i mai.
Snurre har bursdag i august.
Bamse har bursdag i januar.
Pip har bursdag i juni.
```
