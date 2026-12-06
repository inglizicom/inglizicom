cd /c/Users/DELL/Desktop/Inglizi.com/videos/trailer
for f in n5-batch1 talks-batch1 talks-batch2 talks-batch3; do
  node --env-file=../../.env.local scripts/make-character.mjs character/book/$f.json character/book
done
echo DONE
