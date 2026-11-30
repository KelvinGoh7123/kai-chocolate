"""Motion measurement per second: python -I motion.py <video> [<video> ...]

For each second: mean absolute luma change between consecutive frames (all change, including light),
and the median optical-flow magnitude (how far image content actually travels, px per frame at 640 wide).
Cuts (frames whose change exceeds 18 grey levels) are counted and left out of both averages."""
import sys

import cv2
import numpy as np

for video in sys.argv[1:]:
    cap = cv2.VideoCapture(video)
    fps = cap.get(cv2.CAP_PROP_FPS)
    prev, i, rows = None, 0, {}
    while True:
        ok, fr = cap.read()
        if not ok:
            break
        g = cv2.cvtColor(cv2.resize(fr, (640, 360), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY)
        if prev is not None:
            sec = int(i / fps)
            r = rows.setdefault(sec, {'diff': [], 'flow': [], 'cuts': 0})
            d = float(np.mean(np.abs(g.astype(np.float32) - prev.astype(np.float32))))
            if d > 18:
                r['cuts'] += 1
            else:
                flow = cv2.calcOpticalFlowFarneback(prev, g, None, 0.5, 3, 15, 3, 5, 1.2, 0)
                r['diff'].append(d)
                r['flow'].append(float(np.median(np.linalg.norm(flow, axis=2))))
        prev, i = g, i + 1
    print(f'{video}: {i} frames at {fps:g} fps')
    print(' s   change  travel  cuts')
    tot_d, tot_f = [], []
    for s in sorted(rows):
        r = rows[s]
        d = np.mean(r['diff']) if r['diff'] else 0
        fl = np.mean(r['flow']) if r['flow'] else 0
        tot_d += r['diff']
        tot_f += r['flow']
        print(f'{s:2d}   {d:6.2f}  {fl:6.3f}  {r["cuts"]}')
    print(f'all  {np.mean(tot_d):6.2f}  {np.mean(tot_f):6.3f}  {sum(r["cuts"] for r in rows.values())}\n')
