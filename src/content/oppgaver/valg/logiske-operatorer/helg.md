---
tittel: Er det helg?
niva: grunnleggende
rekkefolge: 1
---

Lag et program som sjekker om en dag er i helgen.

a) Lagre dagen i en variabel, for eksempel «lørdag».

b) Skriv ut «Det er helg!» for lørdag og søndag, og «Det er hverdag.» ellers.

c) Test med lørdag, søndag og onsdag.

```text
Det er helg!
```

## Hint

Skriv hele sammenligningen på begge sider av «eller».

## Løsning

### JavaScript

```js
// Sjekker om dagen er i helgen
let day = "lørdag";
if (day === "lørdag" || day === "søndag") {
    console.log("Det er helg!");
} else {
    console.log("Det er hverdag.");
}
```

### Python

```python
# Sjekker om dagen er i helgen
day = "lørdag"
if day == "lørdag" or day == "søndag":
    print("Det er helg!")
else:
    print("Det er hverdag.")
```

### Utskrift

```text
Det er helg!
```
