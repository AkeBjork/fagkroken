---
tittel: Lag kortene med JavaScript
niva: middels
rekkefolge: 1
---

Dette er nivå 2 i øveprosjektet.

a) Lag en liste med minst tre objekter. Hvert objekt har navn, kategori og stand.

b) Lag en funksjon som returnerer en ny liste med bare tingene i én kategori. Velges «alle», skal hele listen komme tilbake.

c) Lag en funksjon som viser tingene på siden.

## Hint

Lag b) først, og test den i konsollen. Lag ett `li`-element for hver ting i c).

## Løsning

Funksjonen som velger ut tingene, kan testes uten nettside:

```js
// Velger ut tingene i en kategori
let swapItems = [
    { itemName: "Regnjakke", category: "klær", condition: "god" },
    { itemName: "Ski", category: "sport", condition: "brukt" },
    { itemName: "Ullgenser", category: "klær", condition: "som ny" }
];

function getItems(category) {
    if (category === "alle") {
        return swapItems;
    }
    let result = [];
    for (let swapItem of swapItems) {
        if (swapItem.category === category) {
            result.push(swapItem);
        }
    }
    return result;
}

console.log(getItems("klær").length);
console.log(getItems("alle").length);
```

```text
2
3
```

Så viser du dem på siden. Du trenger `<ul id="ting"></ul>` i HTML:

```js
// Lager ett punkt i listen for hver ting
let listEl = document.querySelector("#ting");

function showItems(swapItems) {
    listEl.textContent = "";
    for (let swapItem of swapItems) {
        let itemEl = document.createElement("li");
        itemEl.textContent = swapItem.itemName + " (" + swapItem.condition + ")";
        listEl.appendChild(itemEl);
    }
}

showItems([{ itemName: "Regnjakke", condition: "god" }]);
```

På din side skriver du `showItems(getItems("alle"))`, og kaller den på nytt når brukeren velger en kategori.
