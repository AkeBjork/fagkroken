---
tittel: Logo til venstre, meny til høyre
niva: middels
rekkefolge: 2
---

Mange nettsteder har en topplinje med logoen til venstre og menyen til høyre.

a) Lag topplinjen med navnet på nettstedet og tre lenker.

b) Navnet og lenkene skal stå på samme høyde, selv om navnet har større skrift.

c) På en smal skjerm skal menyen gå til neste linje i stedet for å bli presset sammen.

## Hint

Her trengs to flexbokser: én for hele linjen og én for lenkene.

## Løsning

```html
<header id="topplinje">
    <p class="navn">Kodeklubben</p>
    <nav id="meny">
        <a href="index.html">Hjem</a>
        <a href="kurs.html">Kurs</a>
        <a href="om.html">Om oss</a>
    </nav>
</header>
```

```css
#topplinje {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    padding: 1rem;
}

#meny {
    display: flex;
    gap: 1.5rem;
}

.navn {
    margin: 0;
    font-size: 1.75rem;
}
```
