---
tittel: Åpent eller stengt?
niva: grunnleggende
rekkefolge: 1
---

En butikk er åpen fra kl. 9 til 17.

a) Lag et tomt avsnitt med en `id`.

b) Lag en variabel for timen på dagen. Vis «Vi har åpent» eller «Vi har stengt» i avsnittet.

c) Gi teksten en klasse med egen farge når det er stengt.

d) Bytt variabelen med den ekte timen: `new Date().getHours()`.

## Hint

Butikken er åpen når timen er minst 9 og mindre enn 17.

## Løsning

```html
<p id="status"></p>
```

```css
.stengt {
    color: #a12622;
}
```

```js
"use strict";
// Viser om butikken er åpen akkurat nå
const statusEl = document.querySelector("#status");
const hour = new Date().getHours();
if (hour >= 9 && hour < 17) {
    statusEl.textContent = "Vi har åpent";
} else {
    statusEl.textContent = "Vi har stengt";
    statusEl.classList.add("stengt");
}
```

Meldingen er skrevet med ord. Fargen er bare en ekstra hjelp.
