"""
Jobs for the LA KAART book drawings: twelve words a sheet, in the student
space's drawing style (character/words.json), for every word of words.py that
has no picture yet. Writes <name>-<batch>.json for scripts/make-character.mjs
and <name>.cells.json (the word in each cell) for cut.py.
    python character/book/make-jobs.py <name> [word ...]
Words named on the command line are drawn again.
"""
import json, sys, pathlib
from words import BOOK, MORE, CLUES, AUDIT, PIIRMI, PIIRMI3, PIIRMI4, PIIRMI5, PIIRMI6, PIIRMI7, KAART1, KAART2, KAART3, SHORTCUT

STYLE = ("Flat editorial vector illustration for an ADULT language course, calm and refined: limited palette of deep navy #0E1240, saffron #F2B300, brick red #A3262A, warm paper cream and a few muted natural tones, clean shapes, soft grain, no outlines glow, not childish, no cartoon faces on objects, no sparkles. "
         "One sheet divided into an exact grid of 4 columns and 3 rows, 12 equal cells separated by plain cream gutters. Each cell has the same plain cream background #F5EFE3 and ONE clear centred subject that fits well inside its cell with a generous margin, nothing crossing into another cell. ABSOLUTELY NO text, letters, numbers or labels anywhere. People are adults unless a child is asked for. "
         "Where 'the man' is named, he is the man from the second reference picture (same face, hair, beard). ")

here = pathlib.Path(__file__).parent
out = here.parents[3] / 'public/books/lakaart/pictures'
words = dict(line.split('|', 1) for line in (BOOK + MORE + CLUES + AUDIT + PIIRMI + PIIRMI3 + PIIRMI4 + PIIRMI5 + PIIRMI6 + PIIRMI7 + KAART1 + KAART2 + KAART3 + SHORTCUT).strip().splitlines() if '|' in line)
name, again = sys.argv[1], sys.argv[2:]
todo = [(w, words[w]) for w in (again or words) if again or not (out / f'{w}.webp').exists()]
sheets = [todo[i:i + 12] for i in range(0, len(todo), 12)]
jobs, cells = [], {}
for k, sheet in enumerate(sheets, 1):
    filled = sheet + [('', 'an empty cell with plain background')] * (12 - len(sheet))
    subjects = '; '.join(f'row {i // 4 + 1} column {i % 4 + 1}: {what}' for i, (_, what) in enumerate(filled))
    file = f'{name}-{k}.png'
    jobs.append([file, f'{STYLE}Subjects in reading order left to right, top to bottom: {subjects}.', ['../../public/home/art/bakery.jpg', 'character/teacher.png'], '1536x1024', 'medium'])
    cells[file] = [word for word, _ in filled]
for b in range(0, len(jobs), 6):
    (here / f'{name}-batch{b // 6 + 1}.json').write_text(json.dumps(jobs[b:b + 6], indent=1), encoding='utf-8')
(here / f'{name}.cells.json').write_text(json.dumps(cells, indent=1), encoding='utf-8')
print(len(todo), 'words,', len(jobs), 'sheets,', (len(jobs) + 5) // 6, 'batches')
