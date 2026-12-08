# MODIIR English: series guide

MODIIR (مدير) is the brand. Each edition is a **version** with its own audience; every version shares one
structure, one cast and one look, so a new version never changes the guidance of the others.

| Version | Audience | Status |
|---|---|---|
| **V1 General** | anyone who works (A0 → B1, 36 units) | written, drawn, full PDF rendered |
| V2 Sales | salespeople, shop and account staff | planned |
| V3 Managers | team leaders and managers | planned |
| further | e.g. customer service, HR, hospitality, technical | to be decided |

Each version is a separate book with its own subtitle: "MODIIR English · General", "· Sales", "· Managers".

## What is frozen across every version (do not change)

- **Unit anatomy (5 pages + 1):** vocabulary (20 words, one page) · vocabulary in use (10 sentences) · questions and
  answers (8) · conversation (12 lines, 3 scenes) · one-minute speech (3 parts). B1 units add a sixth page, Language
  Focus (6 patterns + 4 mistakes Arabic speakers make). Same text format (`units/uNN.txt`, sections V S Q T L P F M).
- **Cast:** Hamza El Qasraoui is the lead on every version (full name on every card, plate and badge). Supporting
  cast: Salma (sage headscarf, cream blouse, dark green blazer), Nadia (long dark hair, forest-green blazer), Mr Tazi
  (older, short grey beard, grey-green suit). Same faces and clothes in every version. A version may add people but
  never redraw or rename these.
- **Look:** forest green #0A2F1C / sage #3F7D5A / cream #FCF6E8, flat vector, no black, adults only; Bricolage
  Grotesque (English), 'Kaart Arabic' (Arabic), Lalezar (Arabic display); same page frame and footer.
- **Book matter:** cover, inside cover, title, copyright (no ISBN until BNRM issues it), thank-you arch, contents,
  units, A–Z index, back cover.
- **Reference picture** for all drawings: `videos/trailer/character/business/biz-a.png`.
- **Rules:** no word taught in an earlier unit is reused as new vocabulary at B1; units 1-23 speeches 85-135 words,
  24+ 140-215; test in `tests/unit/business-units.test.mjs`.

## What changes per version

- The **content**: topics, situations, vocabulary, conversations, speeches (what the audience does at work).
- The **role Hamza plays** (e.g. a salesperson in V2, a team manager in V3) and the situations the cast is in.
- The **cover**: same layout and star pattern, new title line, subtitle, cover scene, and optionally an accent colour
  on the cover band only (interior stays forest green).
- The **contents parts** and unit count (a specialised version can be shorter than 36).
- **Vocabulary overlap** with V1 is allowed only when the sense differs; a word already taught in V1 should appear
  in V2/V3 in a new context, not as a repeat definition.

## How versions are laid out (done 2026-12-08)

Every version has its own folders, so building one never touches another:

```
videos/trailer/character/business/<version>/{units,sheets,cover}   text, drawing sheets, cover art
public/books/business/<version>/{uNN,matter}                       finished pictures, cover.jpg, thanks.jpg
src/data/business-book/<version>/units.json                        compiled units
```

- Shared by all versions: `character/business/biz.py`, `gen.sh`, the reference picture `biz-a.png`, and the code under
  `src/app/admin/business-book` (`?v=<version>`, default `general`).
- Pipeline: `python -X utf8 character/business/biz.py --v sales build | jobs N | cut N` and
  `BIZ_VERSION=sales bash character/business/gen.sh N` (run from `videos/trailer`).
- Register a version in `BIZ_VERSIONS` (`src/data/business-book/units.ts`): its edition name, levels, parts, cover
  tagline, back-cover blurb and features, and its six back-cover pictures. No component names a version.
- Tests: `tests/unit/business-units.test.mjs` checks V1 General; copy its structure rules for a new version.
- V1 General was moved into these folders without a single content change (`units.json` is byte-identical).

## Before print (every version)

ISBN from BNRM per version, native proofread, print-resolution cover (art at ≥ 300 dpi), bleed, OMPIC check of the
MODIIR name and logo.
