---
tittel: Lag klasser ut fra en beskrivelse
niva: utfordring
rekkefolge: 3
---

«En spilleliste har et navn og en samling sanger. En sang har en tittel og en lengde i sekunder. Det skal gå an å legge til sanger og å finne ut hvor lenge hele listen varer.»

a) Finn klassene, attributtene og metodene i teksten.

b) Lag klassene.

c) Lag et testprogram med tre sanger på 180, 200 og 145 sekunder, og skriv ut lengden i minutter og sekunder.

## Hint

Substantiver er ofte klasser eller attributter. Verb er ofte metoder.

Listen med sanger er tom når spillelisten lages.

## Løsning

Klassene er `Playlist` og `Song`. Spillelisten har navn og sanger, og sangen har tittel og lengde. Metodene er «legg til» og «finn lengden».

```python
# En spilleliste som inneholder sanger
class Song:
    def __init__(self, title, seconds):
        self.title = title
        self.seconds = seconds

class Playlist:
    def __init__(self, name):
        self.name = name
        self.songs = []

    def addSong(self, song):
        self.songs.append(song)

    def getLength(self):
        total = 0
        for song in self.songs:
            total += song.seconds
        return total

playlist = Playlist("Rolig kveld")
playlist.addSong(Song("Regnvær", 180))
playlist.addSong(Song("Nattog", 200))
playlist.addSong(Song("Snø", 145))
playTime = playlist.getLength()
print(f"{playlist.name}: {playTime // 60} min {playTime % 60} s")
```

```text
Rolig kveld: 8 min 45 s
```
