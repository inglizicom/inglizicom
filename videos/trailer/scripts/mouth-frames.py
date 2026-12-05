"""Builds the animated poses in public/home/pose from character/poses.

The image model's mouth-open drawings come back with a dirty background, so only
the mouth is lifted from each onto the clean closed-mouth pose; the body then
stays perfectly still while he talks.   python scripts/mouth-frames.py
"""
import os
from PIL import Image, ImageDraw, ImageFilter

os.makedirs('public/home/pose', exist_ok=True)
for name, (cx, cy) in {'talk': (542, 264), 'record': (530, 291)}.items():
    closed = Image.open(f'character/poses/{name}.png').convert('RGBA')
    drawn = Image.open(f'character/poses/{name}-open.png').convert('RGBA')
    mask = Image.new('L', closed.size, 0)
    ImageDraw.Draw(mask).ellipse([cx - 62, cy - 34, cx + 62, cy + 46], fill=255)
    mouth = closed.copy()
    mouth.paste(drawn, (0, 0), mask.filter(ImageFilter.GaussianBlur(5)))
    mouth.putalpha(closed.split()[3])
    mouth.save(f'public/home/pose/{name}-open.png')
for name in ['listen', 'talk', 'record', 'cheer']:
    Image.open(f'character/poses/{name}.png').save(f'public/home/pose/{name}.png')
