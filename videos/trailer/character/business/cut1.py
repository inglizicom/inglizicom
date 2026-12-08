"""Cuts the unit's sheets into cells. The model does not hold an exact grid, so each gutter (a plain cream band near
the expected line) is found in the sheet itself; where there is none, the expected line is used."""
import json, pathlib
import numpy as np
from PIL import Image
HERE = pathlib.Path(__file__).parent
OUT = HERE.parents[3] / 'public/books/business/u01'
OUT.mkdir(parents=True, exist_ok=True)
CREAM = np.array([252, 246, 232])

def lines(plain, expected, span):
    """Boundaries between cells: for each expected line, the centre of the longest plain run within ±span."""
    cuts = []
    for e in expected:
        lo, hi = max(1, int(e - span)), min(len(plain) - 1, int(e + span))
        best, run, start = None, 0, 0
        for i in range(lo, hi):
            if plain[i]:
                if not run: start = i
                run += 1
                if best is None or run > best[1]: best = (start, run)
            else: run = 0
        cuts.append(best[0] + best[1] // 2 if best and best[1] >= 3 else e)
    return cuts

for f, keys in json.loads((HERE / 'unit1.cells.json').read_text(encoding='utf-8')).items():
    sheet = Image.open(HERE / f).convert('RGB'); a = np.asarray(sheet).astype(int)
    H, W = a.shape[:2]
    near = (np.abs(a - CREAM).sum(axis=2) < 40)
    rowplain = near.mean(axis=1) > 0.93
    colplain = near.mean(axis=0) > 0.93
    ys = [0] + lines(rowplain, [H / 3, 2 * H / 3], 60) + [H]
    xs = [0] + lines(colplain, [W / 4, W / 2, 3 * W / 4], 60) + [W]
    for i, key in enumerate(keys):
        if not key: continue
        r, c = divmod(i, 4)
        sheet.crop((xs[c] + 3, ys[r] + 3, xs[c + 1] - 3, ys[r + 1] - 3)).save(OUT / f'{key}.webp', quality=90)
    print(f, [round(x) for x in xs], [round(y) for y in ys])
print('cut', len(list(OUT.glob('*.webp'))))
