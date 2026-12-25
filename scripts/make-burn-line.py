"""Draws the charred, smoldering edge of the logo intro's burn-away (src/components/Intro.astro).

Two tiles that repeat sideways, 1200x220 CSS px at 1.5x:
  public/brand/burn-line.webp      crust, embers, glow and the shadow it throws on the page
  public/brand/burn-line-hot.webp  a second set of embers, faded in and out on top so the line smolders
The sheet's straight cut sits CUT px from the top, always hidden behind the crust.
Run: python3 scripts/make-burn-line.py   (needs numpy and pillow)
"""
import numpy as np
from PIL import Image

W, H, CUT, S = 1200, 220, 90, 1.5
rng = np.random.default_rng(7)
x = np.arange(int(W * S)) / S
y = (np.arange(int(H * S)) + .5) / S
X, Y = np.meshgrid(x, y)
smooth = lambda t: t * t * (3 - 2 * t)
step = lambda a, b, v: smooth(np.clip((v - a) / (b - a), 0, 1))


def noise(px, py, cell_x, cell_y):
    """Value noise that wraps every W px sideways."""
    nx, ny = round(W / cell_x), int(np.max(py) / cell_y) + 3
    g = rng.random((ny, nx))
    u, v = px / W * nx, py / cell_y
    i, j = np.floor(u).astype(int), np.floor(v).astype(int)
    fu, fv = smooth(u - i), smooth(v - j)
    a = g[j, i % nx] * (1 - fu) + g[j, (i + 1) % nx] * fu
    b = g[j + 1, i % nx] * (1 - fu) + g[j + 1, (i + 1) % nx] * fu
    return a * (1 - fv) + b * fv


def fbm(px, py, cell_x, cell_y, octaves=4):
    return sum(noise(px, py, cell_x / 2 ** o, cell_y / 2 ** o) * .5 ** (o + 1) for o in range(octaves)) / (1 - .5 ** octaves)


zero = np.zeros_like(x)
line = lambda cell, o=4: fbm(x, zero, cell, 1, o)
wander = (line(120, 3) - .5) * 14                       # the edge drifts up and down
up = CUT + wander - (6 + 34 * np.clip(line(24, 5) - .42, 0, 1) * 2 + 7 * line(6, 2))    # jagged bites into the sheet
down = CUT + wander + 5 + 28 * np.clip(line(20, 5) - .45, 0, 1) * 1.8 + 6 * line(6, 2)     # charred bits hanging below
up, down = np.minimum(up, CUT - 4), np.maximum(down, CUT + 4)
body = step(-.6, .6, Y - up) * step(-.6, .6, down - Y)

ash = fbm(X, Y, 9, 9)
char = np.array([13, 9, 8]) + step(.52, .8, ash)[..., None] * np.array([34, 22, 18])


def embers():
    cracks = step(.42, .72, fbm(X, Y, 26, 7))
    hot = .35 + .65 * step(.3, .62, line(90, 3))
    low = np.exp(-np.clip(down - Y, 0, None) / 5.5)     # hottest along the underside
    heat = np.clip(low * (.5 + .9 * cracks) * hot * 1.25, 0, 1) * body
    ramp = [(0, (90, 8, 0)), (.3, (190, 32, 2)), (.55, (255, 92, 14)), (.8, (255, 178, 64)), (1, (255, 240, 190))]
    at = [r[0] for r in ramp]
    return heat, hot, np.stack([np.interp(heat, at, [r[1][c] for r in ramp]) for c in range(3)], -1)


def glow(hot):
    d = np.where(Y > down, (Y - down) / 20, np.where(Y < up, (up - Y) / 8, 0))
    g = np.exp(-d) * hot * np.where(Y < up, .22, .5)
    n = g.shape[1]                                      # blurred sideways, or every notch throws its own streak
    f = np.fft.rfftfreq(n)
    g = np.fft.irfft(np.fft.rfft(g, axis=1) * np.exp(-2 * (np.pi * f * 11 * S) ** 2), n, axis=1)
    return g * (1 - body)


def over(top_rgb, top_a, rgb, a):
    out = top_a + a * (1 - top_a)
    mix = (top_rgb * top_a[..., None] + rgb * (a * (1 - top_a))[..., None]) / np.maximum(out, 1e-6)[..., None]
    return mix, out


def save(name, rgb, a):
    fade = step(0, 14, Y) * step(0, 24, H - Y)          # nothing is cut off at the tile's top and bottom
    img = np.dstack([rgb, a * fade * 255]).clip(0, 255).round().astype(np.uint8)
    Image.fromarray(img, 'RGBA').save(f'public/brand/{name}.webp', quality=62, alpha_quality=100, method=6)


orange = np.array([255, 84, 16.])
heat, hot, ember = embers()
shadow = np.where(Y > CUT, .8 * np.exp(-np.clip(Y - CUT - wander - 14, 0, None) / 34), 0)
rgb, a = np.zeros((*X.shape, 3)), shadow
rgb, a = over(orange, glow(hot), rgb, a)
rgb, a = over(char * (1 - step(.08, .4, heat))[..., None] + ember * step(.08, .4, heat)[..., None], body, rgb, a)
save('burn-line', rgb, a)

heat, hot, ember = embers()
rgb, a = over(ember, step(.12, .5, heat), np.broadcast_to(orange, (*X.shape, 3)), glow(hot) * .7)
save('burn-line-hot', rgb, a)
