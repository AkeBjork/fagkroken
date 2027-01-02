---
tittel: Et spill med trygge kommandoer
niva: utfordring
rekkefolge: 3
---

I et tekstspill skriver spilleren kommandoer som `gå nord` eller `ta nøkkel`. En utvikler foreslår å kjøre teksten med `eval`, «for da slipper vi alle if-setningene».

a) Forklar hvorfor det er en dårlig idé, også når spillet bare kjøres på din egen maskin.

b) Lag en funksjon som deler kommandoen i handling og mål, og bare godtar lovlige handlinger.

c) Funksjonen skal tåle store bokstaver, ekstra mellomrom og tom tekst.

d) Test med `"gå nord"`, `"  TA nøkkel "`, `"slett spill"` og `""`.

## Hint

`trim()` (JavaScript) eller `strip()` (Python) fjerner mellomrom i endene. Gjør teksten om til små bokstaver før du sammenligner.

## Løsning

a) Spilleren kan skrive hvilken som helst kode, også ved et uhell. Deler du spillet med andre, eller leser kommandoer fra en fil du har lastet ned, kan koden komme fra noen du ikke kjenner.

```js
// Tar bare imot kommandoer som er på listen
let allowedActions = ["gå", "ta", "se"];

function readCommand(text) {
    let parts = text.trim().toLowerCase().split(" ");
    let action = parts[0];
    if (!allowedActions.includes(action)) {
        return "Ukjent kommando";
    }
    if (parts.length !== 2) {
        return "Skriv en handling og et mål";
    }
    return action + " -> " + parts[1];
}

for (let text of ["gå nord", "  TA nøkkel ", "slett spill", ""]) {
    console.log(readCommand(text));
}
```

```python
# Tar bare imot kommandoer som er på listen
allowedActions = ["gå", "ta", "se"]

def readCommand(text):
    parts = text.strip().lower().split(" ")
    action = parts[0]
    if action not in allowedActions:
        return "Ukjent kommando"
    if len(parts) != 2:
        return "Skriv en handling og et mål"
    return action + " -> " + parts[1]

for text in ["gå nord", "  TA nøkkel ", "slett spill", ""]:
    print(readCommand(text))
```

```text
gå -> nord
ta -> nøkkel
Ukjent kommando
Ukjent kommando
```
