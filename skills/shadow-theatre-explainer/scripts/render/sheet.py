"""python3 sheet.py <still-dir> <out.jpg> t1 t2 …  — contact sheet (4 columns) of the screen + caption area, for review"""
import sys
from PIL import Image
d, out, ts = sys.argv[1], sys.argv[2], sys.argv[3:]
ims = [Image.open(f'{d}/still_{t}.png').convert('RGB').crop((60, 170, 1020, 1420)).resize((480, 625)) for t in ts]
cols = min(4, len(ims)); rows = (len(ims) + cols - 1) // cols
S = Image.new('RGB', (480 * cols, 625 * rows), 'white')
for i, im in enumerate(ims): S.paste(im, (480 * (i % cols), 625 * (i // cols)))
S.save(out, quality=88); print(out)
