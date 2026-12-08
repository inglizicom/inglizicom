"""
MODIIR business book pipeline. One version (edition) per folder: character/business/<version>/units/uNN.txt
(default version 'general'; pick another with BIZ_VERSION=sales or `--v sales` as the first argument). Everything a version
produces stays inside its own folders, so building one never touches another:
  character/business/<version>/{units,sheets,cover}   public/books/business/<version>/uNN   src/data/business-book/<version>/units.json
Unit text file format:

  n=2 / title=EN|AR / situation=EN|AR / convo=EN|AR
  V  (20 lines)  english|arabic|drawing
  S  (10 lines)  sentence with **marked** words|arabic|drawing
  Q  (8 lines)   question|answer|question in Arabic|answer in Arabic|drawing
  T  (3 lines)   caption|arabic caption|drawing
  L  (12 lines)  Name · Role|english|arabic
  P  (3 lines)   speech part|arabic|drawing
  F  (6 lines)   B1 units only, page 6 'Language focus': pattern|arabic|example|example in Arabic
  M  (4 lines)   B1 units only: wrong sentence|right sentence|arabic note (mistakes Arabic speakers make)
A drawing that starts with '!' is drawn alone at high quality (it carries the name 'Hamza El Qasraoui' in readable letters).

  python -X utf8 character/business/biz.py [--v ver] build        -> src/data/business-book/<ver>/units.json
  python -X utf8 character/business/biz.py [--v ver] jobs N [N..] -> <ver>/sheets/uNN-k.json + cells (only pictures still missing)
  python -X utf8 character/business/biz.py [--v ver] cut N [N..]  -> public/books/business/<ver>/uNN/<key>.webp
Keys: v01..v20, s01..s10, q01..q08, t01..t03, p01..p03.
"""
import json, pathlib, sys, re
import numpy as np
from PIL import Image

HERE = pathlib.Path(__file__).parent
ROOT = HERE.parents[3]
import os
args0 = sys.argv[1:]
if args0[:1] == ['--v']: os.environ['BIZ_VERSION'] = args0[1]; sys.argv[1:3] = []
VERSION = os.environ.get('BIZ_VERSION', 'general')
VDIR = HERE / VERSION
PUB = ROOT / 'public/books/business' / VERSION
SHEETS = VDIR / 'sheets'
UNITS = VDIR / 'units'
DATA = ROOT / 'src/data/business-book' / VERSION
CREAM = np.array([252, 246, 232])
NAME = 'Hamza El Qasraoui'

STYLE = ("Flat editorial vector illustration for a formal ADULT business-English course, calm and refined: limited palette of deep forest green #0A2F1C, sage green #3F7D5A, warm cream #FCF6E8, white and a few muted natural tones, "
         "clean shapes, no outlines, soft flat shading, adults only, modest professional clothing. Never use black or pure black for clothes or large areas: use deep forest green, grey-green or warm grey instead. "
         "One sheet divided into an exact grid of 4 columns and 3 rows, 12 equal cells separated by plain cream gutters. Each cell has the same plain cream background #FCF6E8 and ONE clear centred subject that fits well inside the cell with a margin. "
         "No text, no letters, no numbers, no speech bubbles, no borders, no cell numbers, unless a cell says otherwise. "
         "Where 'the man' or 'Hamza' is named, he is the man from the reference picture (same face, beard, hair, skin; he wears the forest-green blazer over a cream shirt). "
         "Salma is a young Moroccan woman in a sage-green headscarf, a cream blouse and a dark green blazer. Nadia is a young woman with long dark hair, a cream blouse and a forest-green blazer. "
         "Mr Tazi is an older man with a short grey beard in a grey-green suit. Other people are ordinary adult Moroccan professionals in muted clothes. ")
SINGLE = ("Flat editorial vector illustration for a formal adult business-English course: palette of deep forest green #0A2F1C, sage green #3F7D5A, warm cream #FCF6E8, white; clean shapes, no outlines, soft flat shading, never black. "
          "Plain cream background #FCF6E8, one clear centred subject with a margin. Where 'the man' or 'Hamza' is named, he is the man from the reference picture (same face, beard, hair, skin; forest-green blazer over a cream shirt). "
          "Any name shown on a card, plate, badge or sign must be spelled exactly: " + NAME.upper() + " (capital letters, perfectly legible, no other text). ")

def parse(path):
    u = {'vocab': [], 'inUse': [], 'qa': [], 'scenes': [], 'talk': [], 'parts': [], 'focus': [], 'watch': []}
    sec = None
    for raw in path.read_text(encoding='utf-8').splitlines():
        l = raw.strip()
        if not l or l.startswith('#'): continue
        if l in ('V', 'S', 'Q', 'T', 'L', 'P', 'F', 'M'): sec = l; continue
        if sec is None:
            k, v = l.split('=', 1)
            if k == 'n': u['n'] = int(v)
            else:
                a, b = [x.strip() for x in v.split('|')]
                u[k] = (a, b)
            continue
        f = [x.strip() for x in l.split('|')]
        if sec == 'V': u['vocab'].append({'en': f[0], 'ar': f[1], 'd': f[2]})
        elif sec == 'S': u['inUse'].append({'en': f[0], 'ar': f[1], 'd': f[2]})
        elif sec == 'Q': u['qa'].append({'q': f[0], 'a': f[1], 'qAr': f[2], 'aAr': f[3], 'd': f[4]})
        elif sec == 'T': u['scenes'].append({'cap': f[0], 'capAr': f[1], 'd': f[2]})
        elif sec == 'L':
            who, role = [x.strip() for x in f[0].split('·')]
            u['talk'].append({'who': who, 'role': role, 'en': f[1], 'ar': f[2]})
        elif sec == 'P': u['parts'].append({'en': f[0], 'ar': f[1], 'd': f[2]})
        elif sec == 'F': u['focus'].append({'en': f[0], 'ar': f[1], 'ex': f[2], 'exAr': f[3]})
        elif sec == 'M': u['watch'].append({'wrong': f[0], 'right': f[1], 'ar': f[2]})
    for k, n in (('vocab', 20), ('inUse', 10), ('qa', 8), ('scenes', 3), ('talk', 12), ('parts', 3)) + ((('focus', 6), ('watch', 4)) if u['focus'] or u['watch'] else ()):
        if len(u[k]) != n: print(f"WARN {path.name}: {k} has {len(u[k])}, expected {n}")
    return u

def keys_of(u):
    out = []
    for i, x in enumerate(u['vocab']): out.append((f'v{i+1:02d}', x['d']))
    for i, x in enumerate(u['inUse']): out.append((f's{i+1:02d}', x['d']))
    for i, x in enumerate(u['qa']): out.append((f'q{i+1:02d}', x['d']))
    for i, x in enumerate(u['scenes']): out.append((f't{i+1:02d}', x['d']))
    for i, x in enumerate(u['parts']): out.append((f'p{i+1:02d}', x['d']))
    return out

def build():
    units = []
    for p in sorted(UNITS.glob('u*.txt')):
        u = parse(p)
        for k in ('vocab', 'inUse', 'qa', 'scenes', 'parts'):
            for x in u[k]: x.pop('d', None)
        if not u['focus']: u.pop('focus'); u.pop('watch')
        t = u.pop('title'); s = u.pop('situation'); tk = u.pop('convo')
        u['titleEn'], u['titleAr'] = t; u['situation'], u['situationAr'] = s; u['talkTitle'], u['talkTitleAr'] = tk
        units.append(u)
    DATA.mkdir(parents=True, exist_ok=True)
    out = DATA / 'units.json'
    out.write_text(json.dumps(units, ensure_ascii=False, indent=1), encoding='utf-8')
    print('units', len(units))

def jobs(n, only=None):
    u = parse(UNITS / f'u{n:02d}.txt')
    out = PUB / f'u{n:02d}'; out.mkdir(parents=True, exist_ok=True)
    todo = [(k, d) for k, d in keys_of(u) if (only and k in only) or (not only and not (out / f'{k}.webp').exists())]
    jl, cells = [], {}
    singles = [(k, d[1:].strip()) for k, d in todo if d.startswith('!')]
    sheetable = [(k, d) for k, d in todo if not d.startswith('!')]
    for i in range(0, len(sheetable), 12):
        chunk = sheetable[i:i + 12]
        pad = chunk + [('', 'an empty cell with plain background')] * (12 - len(chunk))
        subj = '; '.join(f'row {j // 4 + 1} column {j % 4 + 1}: {d}' for j, (_, d) in enumerate(pad))
        f = f'u{n:02d}-{i // 12 + 1}.png'
        jl.append([f, f'{STYLE}Subjects in reading order left to right, top to bottom: {subj}.', ['character/business/biz-a.png'], '1536x1024', 'medium'])
        cells[f] = [k for k, _ in pad]
    sj = [[f'u{n:02d}-single-{k}.png', f'{SINGLE}{d}', ['character/business/biz-a.png'], '1024x1024', 'high'] for k, d in singles]
    SHEETS.mkdir(parents=True, exist_ok=True)
    (SHEETS / f'u{n:02d}.json').write_text(json.dumps(jl + sj, indent=1), encoding='utf-8')
    (SHEETS / f'u{n:02d}.cells.json').write_text(json.dumps({'cells': cells, 'singles': [k for k, _ in singles]}, indent=1), encoding='utf-8')
    print(f'u{n:02d}: {len(jl)} sheets, {len(sj)} singles, {len(todo)} pictures')

def lines(plain, expected, span):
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

def cut(n):
    meta = json.loads((SHEETS / f'u{n:02d}.cells.json').read_text(encoding='utf-8'))
    out = PUB / f'u{n:02d}'; out.mkdir(parents=True, exist_ok=True)
    for f, keys in meta['cells'].items():
        if not (SHEETS / f).exists(): print('missing', f); continue
        sheet = Image.open(SHEETS / f).convert('RGB'); a = np.asarray(sheet).astype(int)
        H, W = a.shape[:2]
        near = (np.abs(a - CREAM).sum(axis=2) < 40)
        ys = [0] + lines(near.mean(axis=1) > 0.93, [H / 3, 2 * H / 3], 60) + [H]
        xs = [0] + lines(near.mean(axis=0) > 0.93, [W / 4, W / 2, 3 * W / 4], 60) + [W]
        for i, key in enumerate(keys):
            if not key: continue
            r, c = divmod(i, 4)
            sheet.crop((xs[c] + 7, ys[r] + 7, xs[c + 1] - 7, ys[r + 1] - 7)).save(out / f'{key}.webp', quality=90)
    for k in meta['singles']:
        f = SHEETS / f'u{n:02d}-single-{k}.png'
        if f.exists(): Image.open(f).convert('RGB').save(out / f'{k}.webp', quality=90)
        else: print('missing', f.name)
    print(f'u{n:02d}: {len(list(out.glob("*.webp")))} pictures')

if __name__ == '__main__':
    cmd, args = sys.argv[1], sys.argv[2:]
    if cmd == 'build': build()
    elif cmd == 'jobs':
        only = None
        if '--only' in args:
            i = args.index('--only'); only = set(args[i + 1].split(',')); args = args[:i]
        for a in args: jobs(int(a), only)
    elif cmd == 'cut':
        for a in args: cut(int(a))
