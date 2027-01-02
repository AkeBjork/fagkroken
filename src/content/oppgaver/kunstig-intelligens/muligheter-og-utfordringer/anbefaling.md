---
tittel: En anbefaling du kan forstå
niva: utfordring
rekkefolge: 3
---

Lag et lite program som anbefaler en film, uten noe ferdig KI-bibliotek.

a) Lag en ordbok der hver bruker har en liste med filmer hen liker.

b) Finn brukeren som har flest filmer felles med deg, og anbefal en film den brukeren liker, og som du ikke har på listen.

c) Hva skjer med anbefalingene hvis alle brukerne har den samme smaken?

d) Forklar hvorfor denne anbefaleren er lettere å kontrollere enn en stor KI-modell.

## Hint

Tell hvor mange filmer som er med i begge listene. Husk den beste brukeren så langt.

## Løsning

```python
# Anbefaler film ut fra brukeren med mest lik smak
likedMovies = {
    "Ugle": ["Isfjell", "Tåke", "Storm"],
    "Rev": ["Isfjell", "Tåke", "Kometen"],
    "Mår": ["Dansen", "Sommer"],
}
myMovies = ["Tåke", "Kometen"]

bestMatch = ""
mostShared = 0
for name, movies in likedMovies.items():
    sharedCount = 0
    for movie in movies:
        if movie in myMovies:
            sharedCount += 1
    if sharedCount > mostShared:
        mostShared = sharedCount
        bestMatch = name

for movie in likedMovies[bestMatch]:
    if movie not in myMovies:
        print(f"{bestMatch} liker også {movie}")
```

```text
Rev liker også Isfjell
```

c) Da får alle de samme forslagene, og uvanlige filmer blir aldri foreslått. Det kalles ofte en filterboble.

d) Du kan lese koden og se nøyaktig hvorfor en film ble valgt. En stor modell har milliarder av tall, og ingen kan peke på én grunn.
