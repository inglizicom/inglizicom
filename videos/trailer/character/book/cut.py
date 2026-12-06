"""
Cuts the book's drawing sheets into public/books/lakaart/pictures/<word>.webp
(360×320, the size of the games' drawings) and writes the list of words that
have one, src/data/book-pictures.ts. Words already drawn for the games are
copied from public/games.   python character/book/cut.py   (needs Pillow)
"""
import json, pathlib
from PIL import Image

HERE = pathlib.Path(__file__).parent
ROOT = HERE.parents[3]
OUT = ROOT / 'public/books/lakaart/pictures'
OUT.mkdir(parents=True, exist_ok=True)
# Book words whose games drawing fits as it is.
PAPER = (245, 239, 227)  # KAART.drawing, the frame a picture sits in


def on_paper(img):
    """Evens a drawing's plain background to the frame's paper, so no box shows around it.
    A scene that reaches its corners (they differ, or are dark) is left as drawn."""
    w, h = img.size
    corners = [img.crop((x, y, x + 8, y + 8)).resize((1, 1), Image.BOX).getpixel((0, 0))
               for x, y in ((0, 0), (w - 8, 0), (0, h - 8), (w - 8, h - 8))]
    light = [c for c in corners if min(c) > 190]
    if len(light) < 2:
        return img
    bg = [sorted(c[k] for c in light)[len(light) // 2] for k in range(3)]
    if any(abs(c[k] - bg[k]) > 14 for c in light for k in range(3)):
        return img
    return Image.merge('RGB', [band.point(lambda v, f=PAPER[k] / bg[k]: min(255, round(v * f))) for k, band in enumerate(img.split())])


FROM_GAMES = '''apple egg bed map milk fish back table window tooth stomach garden chair tired job door fridge wake-up street bread chicken rice water bank
    bakery school pharmacy police-station library market cook headache fever cough medicine prescription rest colleague interview salary contract sad'''.split()

for cells in sorted(HERE.glob("*.cells.json")):
    for file, words in json.loads(cells.read_text(encoding='utf-8')).items():
        if not (HERE / file).exists():
            continue
        sheet = Image.open(HERE / file).convert('RGB')
        w, h = sheet.width / 4, sheet.height / 3
        for i, word in enumerate(words):
            if not word:
                continue
            cx, cy = (i % 4 + 0.5) * w, (i // 4 + 0.5) * h
            on_paper(sheet.crop((round(cx - 180), round(cy - 160), round(cx + 180), round(cy + 160)))).save(OUT / f'{word}.webp', quality=88)
for word in FROM_GAMES:
    on_paper(Image.open(ROOT / f'public/games/{word}.webp').convert('RGB')).save(OUT / f'{word}.webp', quality=88)

names = sorted(p.stem for p in OUT.glob('*.webp'))
(ROOT / 'src/data/book-pictures.ts').write_text(
    '/**\n * The LA KAART words that have a drawing (public/books/lakaart/pictures).\n'
    ' * Written by videos/trailer/character/book/cut.py; a word that is not listed\n * still prints its emoji.\n */\n'
    'export const BOOK_PICTURES: ReadonlySet<string> = new Set([\n  ' + ', '.join(f"'{n}'" for n in names) + ',\n])\n',
    encoding='utf-8', newline='\n')
print(len(names), 'pictures')
