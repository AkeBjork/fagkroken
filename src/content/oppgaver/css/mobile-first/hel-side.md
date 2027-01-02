---
tittel: En hel side for mobil og PC
niva: utfordring
rekkefolge: 3
---

Lag en side med topp, meny med tre lenker, en artikkel og en boks med tips.

a) Tegn en skisse av siden på mobil og på PC.

b) På mobil skal alt ligge under hverandre, og lenkene i menyen skal være lette å treffe med tommelen.

c) På liggende skjerm skal menyen være vannrett, og tipsboksen skal stå til høyre for artikkelen og være smalere.

d) Hva valgte du å vise først på mobil, og hvorfor?

## Hint

Lag mobilutgaven ferdig før du skriver media queryen. Artikkelen kan få `flex: 3;` og tipsboksen `flex: 1;`.

## Løsning

```html
<header>
    <h1>Byturen</h1>
</header>
<nav id="meny">
    <a href="index.html">Hjem</a>
    <a href="mat.html">Mat</a>
    <a href="museer.html">Museer</a>
</nav>
<div id="innhold">
    <main>
        <h2>En dag i byen</h2>
        <p>Start tidlig, og ta trikken til havna.</p>
    </main>
    <aside>
        <h2>Tips</h2>
        <p>Kjøp dagsbillett.</p>
    </aside>
</div>
```

```css
/* Stående mobil */
#meny {
    display: flex;
    flex-direction: column;
}

#meny a {
    padding: 0.75rem;
}

#innhold {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

/* Liggende skjerm */
@media (orientation: landscape) {
    #meny {
        flex-direction: row;
    }

    #innhold {
        flex-direction: row;
    }

    main {
        flex: 3;
    }

    aside {
        flex: 1;
    }
}
```

På mobil kommer artikkelen før tipsene, fordi den er grunnen til at folk besøker siden.
