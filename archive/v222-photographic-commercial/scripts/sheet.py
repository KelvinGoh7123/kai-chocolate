"""Contact sheet: python -I sheet.py <frames dir> <out.jpg> [first] [last] [cols] [step] [fps]"""
import glob
import os
import sys

from PIL import Image, ImageDraw

d, out = sys.argv[1], sys.argv[2]
lo = int(sys.argv[3]) if len(sys.argv) > 3 else 0
hi = int(sys.argv[4]) if len(sys.argv) > 4 else 10 ** 6
cols = int(sys.argv[5]) if len(sys.argv) > 5 else 6
step = int(sys.argv[6]) if len(sys.argv) > 6 else 1
fps = float(sys.argv[7]) if len(sys.argv) > 7 else 30
files = sorted(glob.glob(os.path.join(d, 'f*.jpg')) + glob.glob(os.path.join(d, 'f*.png')))
files = [f for f in files if lo <= int(os.path.basename(f)[1:4]) <= hi and int(os.path.basename(f)[1:4]) % step == 0]
tw, th = 320, 180
rows = (len(files) + cols - 1) // cols
sheet = Image.new('RGB', (cols * tw, rows * (th + 18)), (20, 14, 10))
draw = ImageDraw.Draw(sheet)
for i, f in enumerate(files):
    n = int(os.path.basename(f)[1:4])
    x, y = (i % cols) * tw, (i // cols) * (th + 18)
    sheet.paste(Image.open(f).convert('RGB').resize((tw, th), Image.LANCZOS), (x, y + 18))
    draw.text((x + 4, y + 3), f'f{n:03d}  {n / fps:5.2f}s', fill=(220, 160, 110))
sheet.save(out, quality=88)
print(out, len(files))
