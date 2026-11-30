"""Concept B test: 2.5D parallax from one photograph (GrabCut product layer + inpainted background plate).

  python -I scripts/commercial/parallax.py <out dir>

Renders two 4 s test shots (canonical wrapper; master composition) at 1920 x 1080, 30 fps, and saves the
mattes and the uncovered background so the edges can be judged. A test only: the background plate behind
the product is invented by inpainting, which the production rules do not allow in a delivered film.
"""
import os
import subprocess
import sys

import cv2
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import engine as E  # noqa: E402

OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)
SIZE = (1920, 1080)
TESTS = {
    # key: (GrabCut rectangle x, y, w, h; push centre)
    'wrapper': ((625, 45, 475, 735), (850, 400)),
    'IMG-01': ((420, 70, 680, 760), (760, 450)),
}


def matte(img8, rect):
    mask = np.zeros(img8.shape[:2], np.uint8)
    bgd, fgd = np.zeros((1, 65), np.float64), np.zeros((1, 65), np.float64)
    cv2.grabCut(img8, mask, rect, bgd, fgd, 6, cv2.GC_INIT_WITH_RECT)
    fg = np.where((mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD), 1.0, 0.0).astype(np.float32)
    return cv2.GaussianBlur(fg, (0, 0), 1.2)


def main():
    ff = os.path.join(E.ROOT, 'artifacts', 'phase2-tools', 'ffmpeg-9.0.2-essentials_build', 'bin', 'ffmpeg.exe')
    for key, (rect, centre) in TESTS.items():
        lin = E.photo(key)[0]
        img8 = E.linear_to_srgb8(lin)
        a = matte(img8, rect)
        hole = (cv2.dilate((a > 0.02).astype(np.uint8), np.ones((25, 25), np.uint8)) * 255)
        plate8 = cv2.inpaint(img8, hole, 9, cv2.INPAINT_TELEA)
        plate = E.srgb_to_linear(plate8.astype(np.float32) / 255.0)
        cv2.imwrite(os.path.join(OUT, f'{key}-matte.png'), (a * 255).astype(np.uint8))
        cv2.imwrite(os.path.join(OUT, f'{key}-plate.jpg'), plate8, [cv2.IMWRITE_JPEG_QUALITY, 92])
        name = os.path.join(OUT, f'parallax-{key}.mp4')
        enc = subprocess.Popen([ff, '-hide_banner', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24',
                                '-s', '1920x1080', '-r', '30', '-i', '-', '-c:v', 'libx264', '-crf', '14', '-pix_fmt',
                                'yuv420p', '-movflags', '+faststart', name], stdin=subprocess.PIPE)
        for f in range(120):
            t = E.ease(f / 119)
            # truck right: the product moves 36 source px, the room 12, so the room appears to stand behind it
            fg = E.camera(lin, SIZE, 1.05, *centre, dx=E.lerp(18, -18, t))
            bg = E.camera(plate, SIZE, 1.05, *centre, dx=E.lerp(6, -6, t))
            al = E.camera(a, SIZE, 1.05, *centre, dx=E.lerp(18, -18, t))[..., None]
            frame = E.linear_to_srgb8(fg * al + bg * (1 - al))
            enc.stdin.write(frame.tobytes())
            if f in (0, 60, 119):
                cv2.imwrite(os.path.join(OUT, f'{key}-f{f:03d}.jpg'), frame, [cv2.IMWRITE_JPEG_QUALITY, 92])
        enc.stdin.close()
        assert enc.wait() == 0
        print(name)


if __name__ == '__main__':
    main()
