---
tittel: En liten oversetter
niva: utfordring
rekkefolge: 3
---

a) Lag et objekt med minst fem norske ord som nøkler og de engelske ordene som verdier.

b) Lag en funksjon som får en setning og oversetter ord for ord. Ord som ikke finnes i objektet, skal stå mellom spørsmålstegn.

c) Test med «en hund og en katt ser månen».

d) Hvorfor blir slike oversettelser ofte dårlige?

## Hint

`text.split(" ")` deler setningen i en liste med ord. `join(" ")` setter dem sammen igjen.

## Løsning

```js
// Oversetter ord for ord med et objekt
const dictionary = {
    en: "a",
    hund: "dog",
    katt: "cat",
    og: "and",
    ser: "sees"
};

function translate(text) {
    const words = text.split(" ");
    const translated = [];
    for (let i = 0; i < words.length; i++) {
        if (words[i] in dictionary) {
            translated.push(dictionary[words[i]]);
        } else {
            translated.push("?" + words[i] + "?");
        }
    }
    return translated.join(" ");
}

console.log(translate("en hund og en katt ser månen"));
```

```text
a dog and a cat sees ?månen?
```

Ord kan bety flere ting, og rekkefølgen og bøyningen er forskjellig i ulike språk. Her burde det for eksempel stått «see», fordi det er to dyr.
