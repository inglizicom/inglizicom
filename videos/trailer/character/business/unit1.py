"""
Drawings for the business book, Unit 1 (Welcome): 44 pictures on 4 sheets of 12 cells.
    python -X utf8 character/business/unit1.py      -> unit1-<k>.json (jobs for scripts/make-character.mjs) + unit1.cells.json
    python -X utf8 character/business/cut1.py       -> public/books/business/u01/<key>.webp
The man is the mascot in his business outfit (biz-a.png): forest-green jacket, cream shirt.
"""
import json, pathlib

STYLE = ("Flat editorial vector illustration for a formal ADULT business-English course, calm and refined: limited palette of deep forest green #0A2F1C, sage green #3F7D5A, warm cream #FCF6E8, white and a few muted natural tones, "
         "clean shapes, no outlines, soft flat shading, adults only, modest professional clothing. Never use black or pure black for clothes or large areas: use deep forest green, grey-green or warm grey instead. "
         "One sheet divided into an exact grid of 4 columns and 3 rows, 12 equal cells separated by plain cream gutters. Each cell has the same plain cream background #FCF6E8 and ONE clear centred subject that fits well inside the cell with a margin. "
         "No text, no letters, no numbers, no speech bubbles, no borders, no cell numbers, unless a cell says otherwise. "
         "Where 'the man' is named, he is the man from the reference picture (same face, beard, hair, skin; he wears the forest-green blazer over a cream shirt). "
         "Salma is a young Moroccan woman in a sage-green headscarf, a cream blouse and a dark green blazer. Nadia is a young woman with long dark hair, a cream blouse and a forest-green blazer. "
         "The manager is an older man with a short grey beard in a grey-green suit. ")

V = {  # key: subject
 'hello': "the man smiling and raising one hand in a friendly formal greeting, upper body",
 'goodbye': "the man waving goodbye with a smile and holding a leather briefcase in the other hand",
 'handshake': "a close-up of two hands shaking in a business handshake, one sleeve forest green, the other warm grey, cuffs of cream shirts",
 'introduce': "the man presenting Nadia to a visitor with an open palm gesture, three people standing, upper bodies",
 'name': "a desk name plate with a plain blank face standing on a tidy desk, a pen beside it",
 'surname': "a form card with two blank lines, the first line short and the second line highlighted in sage green, a pen on it",
 'business-card': "a hand holding out one plain white business card, in a forest green sleeve",
 'colleague': "the man and Nadia sitting side by side at two office desks, smiling at each other",
 'manager': "the manager standing confidently with arms folded in front of a glass office wall",
 'client': "a smartly dressed businesswoman seated at a meeting table holding a closed document folder, facing the viewer",
 'company': "a modern office building seen from the street, glass facade with green trim and a plain blank sign",
 'reception': "Salma behind a reception desk with a headset and a computer, smiling",
 'visitor': "a man in a suit standing in an office lobby with a visitor badge on a lanyard and a small bag",
 'appointment': "a desk calendar with one day circled in green and a small round clock beside it",
 'phone-number': "a hand holding a smartphone showing an abstract dial keypad of plain dots",
 'email-address': "an open laptop with a large envelope and an at-sign symbol floating above it",
 'meeting-room': "an empty meeting room with an oval table, six chairs and a whiteboard, window light",
 'name-badge': "a blank name badge clipped to a forest-green blazer lapel with a lanyard",
 'spell': "five wooden letter blocks in a row spelling A L A M I",
 'welcome': "the man opening a glass office door with an inviting gesture, welcoming a visitor in",
}
S = {
 's1': "the man at the office entrance with open arms welcoming a visitor, company building behind",
 's2': "a visitor sitting in a reception waiting area while Salma is at the reception desk, the manager walking toward them",
 's3': "the man introducing Nadia to a client in an office, open palm gesture",
 's4': "the man standing at a reception desk speaking while Salma writes on a form, five small letter blocks A L A M I on the desk",
 's5': "the man handing a business card across a table to a client",
 's6': "a visitor writing on a sign-in clipboard form while Salma points to a line",
 's7': "a visitor and Salma at reception, a wall clock showing ten o'clock and a calendar on the desk",
 's8': "a woman clipping a name badge on her blazer in front of an open meeting room door",
 's9': "the man shaking hands with a new client across a meeting table, both smiling",
 's10': "the man at an office door waving goodbye to a client leaving with a briefcase",
}
Q = {
 'q1': "the man introducing himself to Salma at a reception desk, smiling",
 'q2': "Salma writing on a card at reception while the man leans in and spells his surname aloud",
 'q3': "a visitor asking Salma a question at reception, Salma pointing toward the manager in the background",
 'q4': "a visitor at the reception desk while Salma checks an appointment on her computer screen",
 'q5': "Salma holding a desk phone and writing a phone number on a notepad",
 'q6': "two business people exchanging business cards, a man and a woman",
 'q7': "the man presenting Nadia to a visitor in an office corridor",
 'q8': "Salma pointing down a corridor toward a meeting room door while a visitor listens",
}
T = {
 't1': "a visitor arriving at a bright reception area, Salma smiling at the desk",
 't2': "the manager shaking hands with a visitor in the reception area, Salma beside them",
 't3': "four people entering a meeting room together, the manager first",
}
P = {
 'p1': "the man standing and speaking confidently to a small group seated in a meeting room, one hand open",
 'p2': "the man at his desk with five colleagues working at desks behind him, a pleasant office",
 'p3': "the man holding out his business card toward the viewer with a warm smile",
}
cells = {}
order = [(f'v-{k}', v) for k, v in V.items()] + [(f'{k}', v) for k, v in S.items()] + [(f'{k}', v) for k, v in Q.items()] + [(f'{k}', v) for k, v in T.items()] + [(f'{k}', v) for k, v in P.items()]
here = pathlib.Path(__file__).parent
jobs = []
for k in range(0, len(order), 12):
    chunk = order[k:k + 12]
    chunk_f = chunk + [('', 'an empty cell with plain background')] * (12 - len(chunk))
    subjects = '; '.join(f'row {i // 4 + 1} column {i % 4 + 1}: {w}' for i, (_, w) in enumerate(chunk_f))
    f = f'unit1-{k // 12 + 1}.png'
    jobs.append([f, f'{STYLE}Subjects in reading order left to right, top to bottom: {subjects}.', ['character/business/biz-a.png'], '1536x1024', 'medium'])
    cells[f] = [w for w, _ in chunk_f]
(here / 'unit1-jobs.json').write_text(json.dumps(jobs, indent=1), encoding='utf-8')
(here / 'unit1.cells.json').write_text(json.dumps(cells, indent=1), encoding='utf-8')
print(len(order), 'pictures', len(jobs), 'sheets')
