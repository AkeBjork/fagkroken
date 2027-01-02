"""Lager bildene i public/eksempler/ fra kodeeksemplene på sidene om grafer og PyGame.

Kjør fra prosjektmappen: python verktoy/eksempelbilder.py
Kodeblokken rett foran et bilde i teksten kjøres, og resultatet lagres med navnet bildet har.
Krever pygame og matplotlib. Ingen vinduer åpnes.
"""
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path

ROT = Path(__file__).resolve().parent.parent
MAL = ROT / "public" / "eksempler"

# matplotlib: lagrer figuren i stedet for å vise den.
GRAF = """import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as _plt
_plt.rcParams["font.size"] = 12
_plt.show = lambda: _plt.savefig(MAL, dpi=100, bbox_inches="tight")
"""
# pygame: lagrer vinduet etter et fast antall bilder, og lukker programmet.
SPILL = """import random as _rd
import pygame as _pg
_rd.seed(135)
_n = 0
_flip = _pg.display.flip
def _ny():
    global _n
    _n += 1
    _flip()
    if _n == 330:
        _pg.image.save(_pg.display.get_surface(), MAL)
        _pg.event.post(_pg.event.Event(_pg.QUIT))
_pg.display.flip = _ny
"""

for fil in sorted((ROT / "src" / "content" / "underemner").glob("*/*.md")):
    tekst = fil.read_text(encoding="utf-8")
    for kode, navn in re.findall(r"```python\n((?:(?!```).)*)```\n\n!\[[^\]]*\]\(/eksempler/([\w-]+\.png)\)", tekst, re.S):
        start = f"MAL = {str(MAL / navn)!r}\n" + (SPILL if "pygame" in kode else GRAF)
        with tempfile.TemporaryDirectory() as mappe:
            program = Path(mappe) / "eksempel.py"
            program.write_text(start + kode, encoding="utf-8")
            subprocess.run([sys.executable, "-X", "utf8", program], check=True, timeout=60, stdout=subprocess.DEVNULL,
                           env={**os.environ, "SDL_VIDEODRIVER": "dummy"})
        print(navn)
