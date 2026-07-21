#!/usr/bin/env python3
"""Generate the raster app icons from the same shape as public/favicon.svg.

SVG covers browsers, but Apple's touch icon and the PWA manifest both insist on
PNG, so they are rendered here rather than hand-drawn twice. Run `npm run icons`
after changing favicon.svg so the set stays consistent.
"""

import math
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"

INK = (20, 23, 28)
ACCENT = (3, 131, 244)

# apple-touch-icon is what iOS shows on the home screen; 192/512 are the sizes
# the manifest declares for Android installs and Chrome's install prompt.
SIZES = {
    "apple-touch-icon.png": 180,
    "icon-192.png": 192,
    "icon-512.png": 512,
}

SS = 4  # supersample factor — draw big, downscale, get clean edges for free


def droplet(d, cx, cy, r, fill):
    """A teardrop: circular bulb below, tangent lines meeting at a point above.

    Solving for the tangent gives the seam between the straight sides and the
    arc, so the two never show a corner where they meet.
    """
    tip = (cx, cy - r * 2.55)
    dist = cy - tip[1]
    seam = math.acos(r / dist)           # angle from centre to the tangent point

    # Angles are standard (counter-clockwise, y up) and flipped when plotted.
    # The tip sits at 90 degrees, so the tangent points are at 90 +/- seam, and
    # the arc runs between them the long way round, under the bulb.
    start = math.pi / 2 + seam
    sweep = 2 * math.pi - 2 * seam

    pts = [tip]
    steps = 96
    for i in range(steps + 1):
        ang = start + sweep * i / steps
        pts.append((cx + r * math.cos(ang), cy - r * math.sin(ang)))
    d.polygon(pts, fill=fill)


def render(size):
    s = size * SS
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    d.rounded_rectangle([0, 0, s - 1, s - 1], radius=int(s * 0.22), fill=INK)
    droplet(d, s * 0.5, s * 0.615, s * 0.205, ACCENT)

    # Highlight inside the bulb, matching favicon.svg. Kept to a short crescent
    # on the shaded side so it still reads as a drop at 32px rather than
    # turning into a second shape.
    box = [s * 0.375, s * 0.505, s * 0.585, s * 0.755]
    d.arc(box, start=108, end=178, fill=(255, 255, 255, 220), width=max(1, int(s * 0.034)))

    return img.resize((size, size), Image.LANCZOS)


def main():
    for name, size in SIZES.items():
        img = render(size)
        # Apple ignores transparency and composites on black; give it a solid
        # background so the rounded corners are the ones we drew.
        if name.startswith("apple"):
            bg = Image.new("RGB", (size, size), INK)
            bg.paste(img, (0, 0), img)
            img = bg
        img.save(PUBLIC / name, "PNG", optimize=True)
        print(f"wrote public/{name} ({size}x{size})")


if __name__ == "__main__":
    main()
