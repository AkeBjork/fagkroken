---
tittel: En linje på kvitteringen
niva: grunnleggende
rekkefolge: 1
---

Du kjøper 3 boller til 18,90 kr per stykk.

a) Lag variabler for antallet og prisen.

b) Skriv ut en setning med antallet og prisen per bolle. Prisen skal ha to desimaler.

c) Skriv ut hva det koster til sammen, også med to desimaler.

```text
3 boller til 18.90 kr
Å betale: 56.70 kr
```

## Hint

Regnestykket kan stå rett i krøllparentesen, foran kolonet.

## Løsning

```python
# Skriver ut en linje på en kvittering
count = 3
price = 18.9
print(f"{count} boller til {price:.2f} kr")
print(f"Å betale: {count * price:.2f} kr")
```

```text
3 boller til 18.90 kr
Å betale: 56.70 kr
```
