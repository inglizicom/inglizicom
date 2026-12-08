#!/bin/bash
# usage: [BIZ_VERSION=sales] gen.sh 2 3 4  (run from videos/trailer; default version 'general')
V=${BIZ_VERSION:-general}
for n in "$@"; do
  python -X utf8 character/business/biz.py jobs $n
  f=$(printf "character/business/$V/sheets/u%02d.json" $n)
  node --env-file=../../.env.local scripts/make-character.mjs $f character/business/$V/sheets
  python -X utf8 character/business/biz.py cut $n
done
echo ALLDONE "$@"
