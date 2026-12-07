"""Build the web logo and favicon files from the master logo.

    python3 tools/brand-assets.py

Reads  src/assets/brand/trimgen-logo.png  (transparent PNG, the official artwork)
Writes public/brand/trimgen-logo.png          colour logo, for light backgrounds
       public/brand/trimgen-logo-reverse.png  navy turned white, for dark backgrounds
       public/favicon.png, public/apple-touch-icon.png  (the helix mark)
Needs Pillow.
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'src/assets/brand/trimgen-logo.png'
OUT = ROOT / 'public'
LOGO_H = 180  # px; shown at about 50 px tall, so this covers 3x screens

master = Image.open(SRC).convert('RGBA')
logo = master.crop(master.getchannel('A').getbbox())


def reverse(im):
    """Blue pixels become white (lighter blues more see-through, to keep the
    helix depth); the red and coral parts keep their colour."""
    out = im.copy()
    px = out.load()
    for y in range(out.height):
        for x in range(out.width):
            r, g, b, a = px[x, y]
            if a and b > r:
                lum = 0.299 * r + 0.587 * g + 0.114 * b
                k = 1 - 0.4 * min(max((lum - 60) / 85, 0), 1)
                px[x, y] = (255, 255, 255, round(a * k))
    return out


def scaled(im, h):
    return im.resize((round(im.width * h / im.height), h), Image.LANCZOS)


(OUT / 'brand').mkdir(exist_ok=True)
scaled(logo, LOGO_H).save(OUT / 'brand/trimgen-logo.png', optimize=True)
scaled(reverse(logo), LOGO_H).save(OUT / 'brand/trimgen-logo-reverse.png', optimize=True)

# Helix mark: the artwork above the wordmark, centred on a square.
a = master.getchannel('A')
helix = master.crop(a.crop((0, 0, 500, 225)).getbbox())
side = helix.width
square = Image.new('RGBA', (side, side), (0, 0, 0, 0))
square.paste(helix, (0, (side - helix.height) // 2), helix)
square.resize((64, 64), Image.LANCZOS).save(OUT / 'favicon.png', optimize=True)

pad = round(side * 0.12)
touch = Image.new('RGBA', (side + 2 * pad, side + 2 * pad), (255, 255, 255, 255))
touch.paste(square, (pad, pad), square)
touch.convert('RGB').resize((180, 180), Image.LANCZOS).save(OUT / 'apple-touch-icon.png', optimize=True)
print('done')
