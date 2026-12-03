"""KAI V2.22 commercial engine: photographic cinematography from the approved stills.

Every frame is an approved photograph seen through a camera (scale, slide, a little roll) and a light
(an exposure map that only ever takes light away), with optical focus simulated by blending the
photograph with blurred copies of itself. No pixel of the product is warped, invented or regenerated.
Graphic transitions (concept C) are drawn copper lines and the site's own 113 degree engraving mask.

Sources are read-only: the root KAI-IMG originals and the two canonical masters.
"""
from __future__ import annotations

import glob
import math
import os
from functools import lru_cache

import cv2
import numpy as np

SW, SH = 1672, 941  # every approved photograph is 1672 x 941
COPPER = np.array([0x48, 0x7C, 0xC6], np.float32) / 255.0  # #c67c48 as BGR
MAX_ZOOM = 1.06  # on top of the base fit: 1.148 x 1.06 = 1.217x source at 1920 x 1080

ROOT = os.environ.get('KAI_ROOT', os.getcwd())
MASTERS = os.environ.get(
    'KAI_MASTERS',
    os.path.join(os.path.expanduser('~'), '.codex', 'visualizations', '2026', '11', '12',
                 '01a1cff7-a880-7d30-8ff1-7ce69b63cca3', 'kai-phase-39a'),
)
SOURCES = {
    'wrapper': ('masters', 'kai-candidate-01-canonical-wrapper.png'),
    'bar': ('masters', 'kai-candidate-02-canonical-bar.png'),
    'IMG-01': ('root', 'KAI-IMG-01*.png'),
    'IMG-05': ('root', 'KAI-IMG-05*.png'),
    'IMG-06': ('root', 'KAI-IMG-06*.png'),
    'IMG-07': ('root', 'KAI-IMG-07*.png'),
    'IMG-08': ('root', 'KAI-IMG-08*.png'),
    'IMG-09': ('root', 'KAI-IMG-09*.png'),
    'IMG-10': ('root', 'KAI-IMG-10*.png'),
}
BLUR_SIGMAS = (0.0, 2.0, 4.0, 8.0)  # focus levels 0..3, in source pixels


def source_path(key: str) -> str:
    where, pattern = SOURCES[key]
    base = MASTERS if where == 'masters' else ROOT
    hits = glob.glob(os.path.join(base, pattern))
    assert len(hits) == 1, (key, hits)
    return hits[0]


def srgb_to_linear(x):
    return np.where(x <= 0.04045, x / 12.92, ((x + 0.055) / 1.055) ** 2.4).astype(np.float32)


def linear_to_srgb8(lin):
    lin = np.clip(lin, 0.0, 1.0)
    s = np.where(lin <= 0.0031308, lin * 12.92, 1.055 * np.power(lin, 1 / 2.4) - 0.055)
    return np.clip(np.round(s * 255.0), 0, 255).astype(np.uint8)


@lru_cache(maxsize=3)
def photo(key: str):
    """Linear-light photograph and its focus levels (read-only; unicode-safe path)."""
    raw = cv2.imdecode(np.fromfile(source_path(key), dtype=np.uint8), cv2.IMREAD_COLOR)
    assert raw is not None and raw.shape[:2] == (SH, SW), key
    lin = srgb_to_linear(raw.astype(np.float32) / 255.0)
    return [lin] + [cv2.GaussianBlur(lin, (0, 0), s) for s in BLUR_SIGMAS[1:]]


YS, XS = np.mgrid[0:SH, 0:SW].astype(np.float32)


# ---------- small helpers ----------
def clamp01(v):
    return max(0.0, min(1.0, float(v)))


def span(f, a, b):
    return clamp01((f - a) / (b - a))


def ease(v):
    v = clamp01(v)
    return 0.5 - 0.5 * math.cos(math.pi * v)


def ease_out(v):
    v = clamp01(v)
    return 1 - (1 - v) ** 3


def lerp(a, b, t):
    return a + (b - a) * t


def blob(cx, cy, r):
    return np.exp(-(((XS - cx) ** 2 + (YS - cy) ** 2) / (2 * r * r))).astype(np.float32)


def box(x0, y0, x1, y1, soft):
    m = (np.clip((XS - x0) / soft, 0, 1) * np.clip((x1 - XS) / soft, 0, 1)
         * np.clip((YS - y0) / soft, 0, 1) * np.clip((y1 - YS) / soft, 0, 1))
    return m.astype(np.float32)


def along(p0, p1):
    """Normalised position of every source pixel along the segment p0 -> p1."""
    d = np.float32(p1) - np.float32(p0)
    return (((XS - p0[0]) * d[0] + (YS - p0[1]) * d[1]) / float(d @ d)).astype(np.float32)


def band(u, centre, width):
    return np.exp(-((u - centre) ** 2) / (2 * width * width)).astype(np.float32)


# ---------- the camera ----------
def focus(key, level):
    """Blend focus levels; level is a scalar or a per-pixel map in 0..3."""
    levels = photo(key)
    if np.isscalar(level):
        lo = int(min(2, math.floor(level)))
        t = float(level) - lo
        return levels[lo] if t == 0 else levels[lo] * (1 - t) + levels[lo + 1] * t
    lv = np.clip(level, 0, 3).astype(np.float32)
    out = np.zeros_like(levels[0])
    for i in range(4):
        w = np.clip(1 - np.abs(lv - i), 0, 1)[..., None]
        if w.max() > 0:
            out += levels[i] * w
    return out


def camera(img, size, zoom=1.0, px=SW / 2, py=SH / 2, dx=0.0, dy=0.0, roll=0.0):
    """Look at a source-space image. zoom about (px, py), shift (dx, dy) source px, roll in degrees.
    zoom 1, no shift, no roll = the whole photograph, cover-fitted to the frame."""
    ow, oh = size
    assert 1.0 <= zoom <= MAX_ZOOM + 1e-9, zoom
    base = max(ow / SW, oh / SH)
    a = base * zoom
    r = math.radians(roll)
    c, s = math.cos(r) * a, math.sin(r) * a
    # source point q maps to: R*a*(q - P) + base*(P - C + d) + O
    ox = base * (px - SW / 2 + dx) + ow / 2
    oy = base * (py - SH / 2 + dy) + oh / 2
    m = np.float32([[c, -s, ox - c * px + s * py], [s, c, oy - s * px - c * py]])
    inv = cv2.invertAffineTransform(m)
    for cx_, cy_ in ((0, 0), (ow, 0), (0, oh), (ow, oh)):  # never sample outside the photograph
        sx = inv[0, 0] * cx_ + inv[0, 1] * cy_ + inv[0, 2]
        sy = inv[1, 0] * cx_ + inv[1, 1] * cy_ + inv[1, 2]
        assert -1.5 <= sx <= SW + 1.5 and -1.5 <= sy <= SH + 1.5, ('camera leaves the photograph', zoom, roll, dx, dy, sx, sy)
    return cv2.warpAffine(img, m, (ow, oh), flags=cv2.INTER_LANCZOS4, borderMode=cv2.BORDER_REFLECT)


def lit(key, exposure, level=0.0):
    """The photograph in focus `level`, with light taken away by `exposure` (never added)."""
    if np.isscalar(exposure):
        assert exposure <= 1.0 + 1e-6
        return focus(key, level) * np.float32(exposure)
    assert float(exposure.max()) <= 1.0 + 1e-5, float(exposure.max())
    return focus(key, level) * exposure[..., None]


# ---------- output-space graphics and transitions ----------
@lru_cache(maxsize=4)
def grid(size):
    ow, oh = size
    yy, xx = np.mgrid[0:oh, 0:ow].astype(np.float32)
    return xx, yy


@lru_cache(maxsize=4)
def vignette(size):
    ow, oh = size
    xx, yy = grid(size)
    r2 = ((xx - ow / 2) / (ow / 2)) ** 2 + ((yy - oh / 2) / (oh / 2)) ** 2
    return (1 - 0.06 * np.clip(r2, 0, 2))[..., None].astype(np.float32)


def line_mask(size, angle_deg, offset, softness):
    """Signed coverage across a straight edge at angle_deg (degrees from the x axis).
    offset is the edge position in output px measured along the edge's normal from the frame centre."""
    ow, oh = size
    xx, yy = grid(size)
    a = math.radians(angle_deg)
    nx, ny = -math.sin(a), math.cos(a)
    d = (xx - ow / 2) * nx + (yy - oh / 2) * ny - offset
    return d, np.clip(0.5 + d / softness, 0, 1)[..., None]  # 1 ahead of the edge (old shot), 0 behind


def copper_line_wipe(size, old, new, t, angle=113.0):
    """New shot revealed behind a single copper hairline crossing the frame at the engraving angle."""
    ow, oh = size
    a = math.radians(angle)
    reach = abs(ow / 2 * -math.sin(a)) + abs(oh / 2 * math.cos(a)) + 40
    offset = lerp(-reach, reach, ease(t))
    d, cover = line_mask(size, angle, offset, 2.0 * oh / 1080)
    out = old * cover + new * (1 - cover)
    px = oh / 1080
    core = np.exp(-(d ** 2) / (2 * (0.9 * px) ** 2))
    halo = 0.12 * np.exp(-(d ** 2) / (2 * (5.0 * px) ** 2))
    strength = (core + halo)[..., None] * math.sin(math.pi * clamp01(t)) ** 0.35
    return out * (1 - strength * 0.85) + srgb_to_linear(COPPER) * strength * 0.85


def engrave_wipe(size, old, new, t, angle=113.0, period=16.0):
    """The site's foil engraving: new shot appears through 113 degree parallel lines that thicken to solid."""
    ow, oh = size
    xx, yy = grid(size)
    a = math.radians(angle)
    nx, ny = -math.sin(a), math.cos(a)
    p = period * oh / 1080
    phase = ((xx * nx + yy * ny) / p) % 1.0
    # lines open from the frame's left to its right, each thickening from a hairline to solid
    sweep = np.clip((ease(t) * 1.6 - xx / ow * 0.6), 0, 1)
    width = sweep
    cover = np.clip((width - np.abs(phase - 0.5) * 2) * p / 1.5 + 0.5, 0, 1)
    cover = np.where(width >= 0.999, 1.0, cover)[..., None].astype(np.float32)
    return old * (1 - cover) + new * cover


def crest_wipe(size, old, new, t, amplitude=0.06, softness=0.09):
    ow, oh = size
    xx, yy = grid(size)
    edge = -0.15 * ow + 1.3 * ow * ease(t) + amplitude * ow * np.sin(yy / oh * math.pi * 1.6 + 0.6)
    m = np.clip((edge - xx) / (softness * ow) + 0.5, 0, 1)[..., None]
    return old * (1 - m) + new * m
