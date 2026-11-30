"""Product identity check: every shot of a rendered film is its approved photograph under a similarity
transform (scale, shift, roll) and nothing else.

  python -I scripts/commercial/identity.py <film.mp4> <out.json>

For one mid-shot frame per shot, SIFT features are matched against the source photograph and a
similarity transform is fitted with RANSAC; the report gives scale, roll, inlier share and the median
reprojection error in output pixels. A warped, morphed or regenerated product would leave large
residuals or few inliers."""
import json
import os
import sys

import cv2
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import engine as E  # noqa: E402

video, out = sys.argv[1], sys.argv[2]
SHOTS = [  # (frame, source, label)
    (60, 'wrapper', '1 Anticipation'),
    (160, 'bar', '2 Sculpture'),
    (265, 'IMG-07', '3 Precision'),
    (335, 'IMG-06', '4 The perfect break'),
    (375, 'IMG-08', '4 Inside'),
    (420, 'IMG-10', '4 Three elements'),
    (475, 'IMG-05', '5 Indulgence'),
    (540, 'IMG-01', '6 The moment'),
    (599, 'IMG-01', '6 Last frame'),
]
want = {f for f, _, _ in SHOTS}
cap = cv2.VideoCapture(video)
frames, i = {}, 0
while len(frames) < len(want):
    ok, fr = cap.read()
    if not ok:
        break
    if i in want:
        frames[i] = fr
    i += 1
sift = cv2.SIFT_create(4000)
rows = []
for f, key, label in SHOTS:
    src = E.linear_to_srgb8(E.photo(key)[0])
    g1 = cv2.cvtColor(src, cv2.COLOR_BGR2GRAY)
    g2 = cv2.cvtColor(frames[f], cv2.COLOR_BGR2GRAY)
    k1, d1 = sift.detectAndCompute(g1, None)
    k2, d2 = sift.detectAndCompute(g2, None)
    pairs = cv2.BFMatcher().knnMatch(d1, d2, k=2)
    good = [m for m, n in pairs if m.distance < 0.7 * n.distance]
    p1 = np.float32([k1[m.queryIdx].pt for m in good])
    p2 = np.float32([k2[m.trainIdx].pt for m in good])
    M, inl = cv2.estimateAffinePartial2D(p1, p2, method=cv2.RANSAC, ransacReprojThreshold=2.0)
    inl = inl.ravel().astype(bool)
    proj = (p1[inl] @ M[:, :2].T) + M[:, 2]
    err = np.linalg.norm(proj - p2[inl], axis=1)
    scale = float(np.hypot(M[0, 0], M[1, 0]))
    rows.append({
        'shot': label, 'frame': f, 'source': key, 'matches': len(good), 'inlier_share': round(float(inl.mean()), 3),
        'scale_vs_source': round(scale, 4), 'roll_deg': round(float(np.degrees(np.arctan2(M[1, 0], M[0, 0]))), 3),
        'median_error_px': round(float(np.median(err)), 3), 'p95_error_px': round(float(np.percentile(err, 95)), 3),
    })
    print(rows[-1])
json.dump(rows, open(out, 'w', encoding='utf-8', newline=''), indent=2)
