"""Sheet of exact frames read in order from a video: python -I pick.py <video> <out.jpg> <f1,f2,...|a-b:step> [cols] [width]"""
import sys

import cv2
import numpy as np
from PIL import Image, ImageDraw

video, out, spec = sys.argv[1], sys.argv[2], sys.argv[3]
cols = int(sys.argv[4]) if len(sys.argv) > 4 else 6
tw = int(sys.argv[5]) if len(sys.argv) > 5 else 320
want = []
for part in spec.split(','):
    if '-' in part:
        ab, _, step = part.partition(':')
        a, b = map(int, ab.split('-'))
        want += list(range(a, b + 1, int(step or 1)))
    else:
        want.append(int(part))
cap = cv2.VideoCapture(video)
fps = cap.get(cv2.CAP_PROP_FPS) or 30
got, i = {}, 0
while len(got) < len(set(want)):
    ok, fr = cap.read()
    if not ok:
        break
    if i in want:
        got[i] = fr
    i += 1
h0, w0 = next(iter(got.values())).shape[:2]
th = round(tw * h0 / w0)
rows = (len(want) + cols - 1) // cols
sheet = Image.new('RGB', (cols * tw, rows * (th + 18)), (20, 14, 10))
d = ImageDraw.Draw(sheet)
for k, f in enumerate(want):
    if f not in got:
        continue
    x, y = (k % cols) * tw, (k // cols) * (th + 18)
    im = Image.fromarray(cv2.cvtColor(got[f], cv2.COLOR_BGR2RGB)).resize((tw, th), Image.LANCZOS)
    sheet.paste(im, (x, y + 18))
    d.text((x + 4, y + 3), f'f{f}  {f / fps:.2f}s', fill=(220, 160, 110))
sheet.save(out, quality=88)
print(out, len(got), 'of', len(want), 'frames; video has at least', i)
