"""KAI V2.22 commercial, 20.000 s at 30 fps (600 frames), from the approved photographs only.

  python -I scripts/commercial/film.py --concept A|C --out <dir> [--size 1920x1080] [--frames 0-599] [--workers 12]

Concept A: photographic cinematography (cuts on light, a defocus match cut, hard cuts, a crest wipe, a dip).
Concept F (selected): A's photography and edit, with C's copper hairline as the one graphic transition.
Concept C: A plus two transitions drawn from KAI's own identity: the copper hairline at the wrapper's
           113 degree engraving angle, and the foil engraving mask that thickens to solid.

Coordinates below are source pixels of each 1672 x 941 photograph, measured on gridded copies.
"""
from __future__ import annotations

import argparse
import math
import os
import subprocess
import sys
from multiprocessing import Pool

import cv2
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import engine as E  # noqa: E402

FPS, N = 30, 600

# shot boundaries (first frame of each); transitions overlap the boundaries as noted
S1, S2, S3, S4A, S4B, S4C, S5, S6 = 0, 105, 220, 310, 355, 395, 440, 510

# ---------- masks, built once per process ----------
WRAP = E.box(630, 50, 1095, 775, 30)
LOCKUP = E.blob(840, 200, 120)
PEAKS = E.box(610, 420, 1110, 785, 40)
PEAK_U = E.along((640, 780), (1080, 430))  # bottom-left to top-right across the copper peaks
BAR_T = E.along((1100, 90), (620, 830))  # row 1 to row 4 along the bar
WAVE_X = (E.XS / E.SW).astype(np.float32)
POUR = E.box(860, -40, 1200, 520, 60)
POUR_T = E.along((1120, 0), (930, 470))


def shot1(f, size):
    """Anticipation. The canonical wrapper comes up out of espresso darkness; a glint crosses the foil peaks."""
    room = E.lerp(0.40, 1.0, E.ease(E.span(f, 4, 72)))
    body = E.lerp(0.72, 1.0, E.ease(E.span(f, 0, 58)))
    lock = E.lerp(0.88, 1.0, E.ease(E.span(f, 0, 30)))
    c = E.lerp(-0.25, 1.25, E.ease(E.span(f, 28, 88)))
    behind = np.clip((c - PEAK_U) / 0.18, 0, 1)
    glint = E.band(PEAK_U, c, 0.045)
    peaks = np.maximum(np.minimum(0.52 + 0.36 * behind, 1.0), glint)
    peaks = np.maximum(peaks, E.ease(E.span(f, 86, 100)))
    wrap = body * np.maximum(LOCKUP * lock + (1 - LOCKUP) * 1.0, 0) * (PEAKS * peaks + (1 - PEAKS))
    exposure = WRAP * np.minimum(wrap, 1.0) + (1 - WRAP) * room
    img = E.lit('wrapper', np.minimum(exposure, 1.0))
    z = 1.0 + 0.045 * E.ease(E.span(f, 0, 104))
    return E.camera(img, size, z, 850, 300, dx=-10 * E.ease(E.span(f, 0, 104)))


def shot2(f, size, defocus_out=True):
    """Sculpture. A raking light walks down the bar one row at a time; then the camera leans into the emboss."""
    if f <= S2 + 14:
        c = E.lerp(-0.2, 0.125, E.ease(E.span(f, S2, S2 + 14)))
    else:
        c = 0.125 + 0.75 * E.span(f, S2 + 14, S2 + 62) + 0.35 * E.ease(E.span(f, S2 + 62, S2 + 74))
    base = E.lerp(0.20, 1.0, E.ease(E.span(f, S2 + 56, S2 + 84)))
    beam = E.band(BAR_T, c, 0.095)
    exposure = np.minimum(base + (1 - base) * beam, 1.0)
    level = 3.0 * E.ease(E.span(f, S3 - 11, S3 - 1)) if defocus_out else 0.0
    img = E.lit('bar', exposure, level)
    k = E.ease(E.span(f, S2 + 70, S3 - 1))
    z = 1.04 + 0.02 * k
    roll = 0.8 * (1 - E.ease(E.span(f, S2, S3 - 30)))
    return E.camera(img, size, z, E.lerp(850, 1000, k), E.lerp(450, 390, k), roll=roll)


def shot3(f, size):
    """Precision. Out of focus on the cut, focus finds the engraved lines, then racks to the KAI emboss."""
    emb = E.blob(1130, 530, 210)
    lines = E.blob(420, 380, 330)
    t_in = E.ease(E.span(f, S3, S3 + 12))
    t_rack = E.ease(E.span(f, S3 + 25, S3 + 65))
    # level map: lines sharp and emboss soft after the pull-in, the reverse after the rack
    after_in = 1.6 * emb + 0.2
    after_rack = 1.3 * lines * (1 - emb)
    target = after_in * (1 - t_rack) + after_rack * t_rack
    level = 3.0 * (1 - t_in) + target * t_in
    c = E.lerp(-0.2, 1.2, E.ease(E.span(f, S3 + 10, S3 + 70)))
    sweep = E.band(WAVE_X, c, 0.12)
    base = E.lerp(0.80, 1.0, E.ease(E.span(f, S3 + 60, S4A - 5)))
    exposure = np.minimum(base + (1 - base) * sweep, 1.0)
    img = E.lit('IMG-07', exposure, level)
    t = E.ease(E.span(f, S3, S4A - 1))
    return E.camera(img, size, 1.06, dx=E.lerp(-40, 40, t))


def shot4a(f, size):
    """The perfect break, wide: the snap is the cut; the camera eases back from the caramel."""
    car = E.blob(880, 450, 160)
    exposure = 1 - 0.14 * car * (1 - E.ease(E.span(f, S4A + 6, S4B - 5)))
    z = 1.0 + 0.05 * (1 - E.ease_out(E.span(f, S4A, S4B + 4)))
    return E.camera(E.lit('IMG-06', exposure), size, z, 880, 450)


def shot4b(f, size):
    """Inside: KAI-IMG-08's caramel and halved almonds; slow push towards the caramel."""
    level = 1.1 * (1 - E.blob(820, 520, 360))
    exposure = 1 - 0.12 * (1 - E.ease(E.span(f, S4B, S4B + 30)))
    z = 1.0 + 0.05 * E.ease(E.span(f, S4B, S4C))
    return E.camera(E.lit('IMG-08', exposure, level), size, z, 830, 560)


def shot4c(f, size):
    """Three elements: a sheen travels down the caramel pour; the camera tilts down to the pool."""
    c = E.lerp(-0.25, 1.15, E.span(f, S4C, S5 + 2))
    sheen = E.band(POUR_T, c, 0.10)
    exposure = 1 - POUR * 0.20 * (1 - sheen)
    t = E.ease(E.span(f, S4C, S5 + 2))
    return E.camera(E.lit('IMG-10', exposure), size, 1.06, dy=E.lerp(-22, 22, t))


def shot5(f, size):
    """Indulgence: two sheens run along the wave as the camera travels with it."""
    c1 = E.lerp(-0.3, 1.3, E.ease(E.span(f, S5 - 8, S6 - 6)))
    c2 = c1 - 0.45
    sheen = np.maximum(E.band(WAVE_X, c1, 0.08), E.band(WAVE_X, c2, 0.06))
    exposure = 0.80 + 0.20 * sheen
    t = E.ease_out(E.span(f, S5 - 8, S6 + 4))
    return E.camera(E.lit('IMG-05', exposure), size, 1.06, dx=E.lerp(-42, 42, t))


def shot6(f, size, from_dark=True):
    """The moment: the room's light comes up left to right; the camera settles on the master composition."""
    c = E.lerp(-0.3, 1.3, E.ease(E.span(f, S6, S6 + 50)))
    rise = np.clip((c - WAVE_X) / 0.35, 0, 1)
    floor = 0.30 if from_dark else 0.70
    exposure = floor + (1 - floor) * rise
    z = 1.0 + 0.05 * (1 - E.ease_out(E.span(f, S6 - 10, S6 + 60)))
    return E.camera(E.lit('IMG-01', np.minimum(exposure, 1.0)), size, z, 520, 160)


def frame_at(f, size, concept):
    if f < S2:
        if concept in ('C', 'F') and f >= S2 - 9:  # copper hairline crosses at the engraving angle
            return E.copper_line_wipe(size, shot1(f, size), shot2(f, size), E.span(f, S2 - 9, S2 + 3))
        if concept == 'A':  # cut on the light: the wrapper's light falls away
            return shot1(f, size) * (1 - 0.93 * E.ease(E.span(f, S2 - 8, S2 - 1)))
        return shot1(f, size)
    if f < S3:
        if concept in ('C', 'F') and f <= S2 + 3:
            return E.copper_line_wipe(size, shot1(f, size), shot2(f, size), E.span(f, S2 - 9, S2 + 3))
        return shot2(f, size)
    if f < S4A:
        return shot3(f, size)
    if f < S4B:
        return shot4a(f, size)
    if f < S4C:
        return shot4b(f, size)
    if f < S5:
        if f >= S5 - 8:  # the chocolate wave arrives from frame left
            return E.crest_wipe(size, shot4c(f, size), shot5(f, size), E.span(f, S5 - 8, S5 + 2))
        return shot4c(f, size)
    if f < S6:
        if f <= S5 + 2:
            return E.crest_wipe(size, shot4c(f, size), shot5(f, size), E.span(f, S5 - 8, S5 + 2))
        if concept == 'C' and f >= S6 - 10:
            return E.engrave_wipe(size, shot5(f, size), shot6(f, size, from_dark=False), E.span(f, S6 - 10, S6 + 6))
        if concept in ('A', 'F') and f >= S6 - 8:  # the wave falls into darkness
            return shot5(f, size) * (1 - 0.9 * E.ease(E.span(f, S6 - 8, S6 - 1)))
        return shot5(f, size)
    if concept == 'C':
        if f <= S6 + 6:
            return E.engrave_wipe(size, shot5(f, size), shot6(f, size, from_dark=False), E.span(f, S6 - 10, S6 + 6))
        return shot6(f, size, from_dark=False)
    return shot6(f, size)


SAVE_EVERY = 10
KEY_FRAMES = {0, 104, 105, 219, 220, 309, 310, 354, 355, 394, 395, 439, 440, 509, 510, 569, 597, 599}


def render(args):
    f, size, concept, out = args
    lin = frame_at(f, size, concept) * E.vignette(size)
    img = E.linear_to_srgb8(lin)
    if f % SAVE_EVERY == 0 or f in KEY_FRAMES:
        cv2.imwrite(os.path.join(out, 'frames', f'f{f:03d}.jpg'), img, [cv2.IMWRITE_JPEG_QUALITY, 92])
    return img.tobytes()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--concept', choices=['A', 'C', 'F'], required=True)
    ap.add_argument('--out', required=True)
    ap.add_argument('--size', default='1920x1080')
    ap.add_argument('--frames', default=f'0-{N - 1}')
    ap.add_argument('--workers', type=int, default=12)
    ap.add_argument('--ffmpeg', default=os.path.join(E.ROOT, 'artifacts', 'phase2-tools',
                                                     'ffmpeg-9.0.2-essentials_build', 'bin', 'ffmpeg.exe'))
    a = ap.parse_args()
    w, h = map(int, a.size.split('x'))
    lo, hi = map(int, a.frames.split('-'))
    os.makedirs(os.path.join(a.out, 'frames'), exist_ok=True)
    name = os.path.join(a.out, f'kai-commercial-v222-{a.concept}-{w}x{h}.mp4')
    enc = subprocess.Popen([
        a.ffmpeg, '-hide_banner', '-loglevel', 'error', '-y',
        '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{w}x{h}', '-r', str(FPS), '-i', '-',
        '-c:v', 'libx264', '-preset', 'slow', '-crf', '14', '-profile:v', 'high', '-pix_fmt', 'yuv420p',
        '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-color_range', 'tv',
        '-movflags', '+faststart', name,
    ], stdin=subprocess.PIPE)
    jobs = [(f, (w, h), a.concept, a.out) for f in range(lo, hi + 1)]
    with Pool(a.workers) as pool:
        for i, data in enumerate(pool.imap(render, jobs, chunksize=6)):
            enc.stdin.write(data)
            if i % 100 == 0:
                print('frame', lo + i, flush=True)
    enc.stdin.close()
    assert enc.wait() == 0
    print(name)


if __name__ == '__main__':
    main()
