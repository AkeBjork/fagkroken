---
tittel: Sider i undermapper
niva: utfordring
rekkefolge: 3
---

Et nettsted har startsiden `index.html` og en mappe som heter `turer`, med filen `vinter.html`. Begge sidene skal bruke `css/style.css`.

a) Skriv `<link>`-linjen til hver av de to sidene.

b) Skriv en lenke fra startsiden til vintersiden, og en lenke tilbake.

c) Hva skjer hvis du kopierer `<link>`-linjen fra startsiden til vintersiden uten å endre den?

## Hint

Stien starter i mappen der HTML-filen ligger. `..` går én mappe opp.

## Løsning

I `index.html`:

```html
<link rel="stylesheet" href="css/style.css">
<a href="turer/vinter.html">Vinterturer</a>
```

I `turer/vinter.html`:

```html
<link rel="stylesheet" href="../css/style.css">
<a href="../index.html">Til startsiden</a>
```

Uten `../` leter nettleseren etter `turer/css/style.css`. Den finnes ikke, så siden vises uten stil.
