#!/usr/bin/env python3
"""Rebuilds the Linux icon set in branding/linux from branding/linux/emblem.png (the arch, crescent and mark cut
out of the owner's logo, no text) and from the tray SVGs it writes itself.
  app icons  : icon-{16,24,32,48,64,128,256,512}.png, sahib.svg (rounded dark tile + emblem), icons/app-64.png
  tray icons : tray-{16,20,24,32,48,64}.png (monochrome white; the reference shape),
               tray-lilac-*.png (same in lilac)
Usage: python3 tools/build-linux-brand.py   (needs Pillow)"""
import base64, io, math, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFilter

root = Path(__file__).resolve().parent.parent
out = root / 'branding' / 'linux'
emblem = Image.open(out / 'emblem.png').convert('RGBA')

def tile(size):
    s = size * 4 if size < 128 else size            # draw big, shrink for clean edges at small sizes
    img = Image.new('RGBA', (s, s), (0, 0, 0, 0))
    r = int(s * 0.225)
    grad = Image.new('RGBA', (s, s))
    d = ImageDraw.Draw(grad)
    for y in range(s):
        t = y / (s - 1)
        d.line([(0, y), (s, y)], fill=(int(52 - 14 * t), int(49 - 14 * t), int(74 - 20 * t), 255))
    mask = Image.new('L', (s, s), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, s - 1, s - 1], r, fill=255)
    img.paste(grad, (0, 0), mask)
    # fine inner border
    b = max(1, s // 170)
    ImageDraw.Draw(img).rounded_rectangle([b, b, s - 1 - b, s - 1 - b], r - b, outline=(120, 108, 160, 110), width=b)
    k = 0.70 if size >= 64 else 0.80 if size >= 32 else 0.86
    ew = int(s * k); eh = int(emblem.height * ew / emblem.width)
    em = emblem.resize((ew, eh), Image.LANCZOS)
    img.alpha_composite(em, ((s - ew) // 2, (s - eh) // 2 + int(s * 0.015)))
    return img.resize((size, size), Image.LANCZOS) if s != size else img

sizes = [16, 24, 32, 48, 64, 128, 256, 512]
for n in sizes:
    tile(n).save(out / f'icon-{n}.png')
tile(64).save(root / 'icons' / 'app-64.png')

# scalable icon: the 512 raster wrapped in an SVG (the emblem is raster art)
buf = io.BytesIO(); tile(512).save(buf, 'PNG')
(out / 'sahib.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 512 512"><image width="512" height="512" xlink:href="data:image/png;base64,' + base64.b64encode(buf.getvalue()).decode() + '"/></svg>\n')
(out / 'sahib-small.svg').write_text((out / 'sahib.svg').read_text())

# ---- tray: the reference design (arch, crescent, the word صَب with a fatha) -------------------------------------
# branding/linux/tray-mask.png is the shape traced from the owner's tray reference (ICON TRAY.jpeg, 32 px sheet) with the
# damma replaced by a fatha. Every tray size is that mask scaled down, coloured lilac #9D84C8 (or white).
mask = Image.open(out / 'tray-mask.png').convert('L')

def tray(size, rgb):
    m = mask.resize((size, size), Image.LANCZOS)
    if size <= 24:                                   # a little more weight so thin parts survive tiny sizes
        m = m.point(lambda v: min(255, int(v * 1.25)))
    img = Image.new('RGBA', (size, size), rgb + (0,))
    img.putalpha(m)
    return img

for n in (16, 20, 24, 32, 48, 64):
    tray(n, (255, 255, 255)).save(out / f'tray-{n}.png')            # default: monochrome white
    tray(n, (157, 132, 200)).save(out / f'tray-lilac-{n}.png')      # alternative: lilac #9D84C8
buf = io.BytesIO(); tray(256, (255, 255, 255)).save(buf, 'PNG')
(out / 'tray.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 256 256"><image width="256" height="256" xlink:href="data:image/png;base64,' + base64.b64encode(buf.getvalue()).decode() + '"/></svg>\n')
print('done')
