#!/usr/bin/env python3
"""Generate public/og-image.png — the 1200x630 card shown when the site is
shared on WhatsApp, Facebook, LinkedIn or Twitter.

Run with `npm run og` after changing the headline, the brand colours or the
background photo. Needs Pillow and network access the first time, to fetch the
brand fonts from Google Fonts (they are cached in scripts/.fonts/).

    python3 -m pip install pillow && npm run og
"""

from pathlib import Path
from urllib.request import urlopen, Request

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "og-image.png"
BACKDROP = ROOT / "public" / "uploads" / "timur-shakerzianov-wzIjLL4KB-4-unsplash.webp"
FONT_DIR = Path(__file__).resolve().parent / ".fonts"

W, H = 1200, 630
INK = (20, 23, 28)
ACCENT = (3, 131, 244)
WHITE = (255, 255, 255)

# Pinned Google Fonts files so the card renders in the site's own typefaces
# (Anton for the headline, Archivo for everything else) rather than a fallback.
FONTS = {
    "anton.ttf": "https://fonts.gstatic.com/s/anton/v27/1Ptgg87LROyAm0K0.ttf",
    "archivo-800.ttf": "https://fonts.gstatic.com/s/archivo/v25/k3k6o8UDI-1M0wlSV9XAw6lQkqWY8Q82sJaRE-NWIDdgffTTnTRp8A.ttf",
    "archivo-600.ttf": "https://fonts.gstatic.com/s/archivo/v25/k3k6o8UDI-1M0wlSV9XAw6lQkqWY8Q82sJaRE-NWIDdgffTT6jRp8A.ttf",
}


def font(name, size):
    FONT_DIR.mkdir(exist_ok=True)
    path = FONT_DIR / name
    if not path.exists():
        req = Request(FONTS[name], headers={"User-Agent": "Mozilla/5.0"})
        path.write_bytes(urlopen(req, timeout=30).read())
    return ImageFont.truetype(str(path), size)


def cover(img, w, h):
    """Scale and centre-crop, the way CSS object-fit: cover would."""
    scale = max(w / img.width, h / img.height)
    img = img.resize((round(img.width * scale), round(img.height * scale)), Image.LANCZOS)
    left, top = (img.width - w) // 2, (img.height - h) // 2
    return img.crop((left, top, left + w, top + h))


def main():
    card = Image.new("RGB", (W, H), INK)

    # Blurred photo behind everything, under a scrim that is near-solid on the
    # left where the type sits and lifts towards the right, so the photo still
    # reads as a photo without ever competing with the words.
    if BACKDROP.exists():
        photo = cover(Image.open(BACKDROP).convert("RGB"), W, H)
        photo = photo.filter(ImageFilter.GaussianBlur(6))
        card.paste(photo, (0, 0))

        scrim = Image.new("RGB", (W, H), INK)
        ramp = Image.new("L", (W, 1))
        for px in range(W):
            t = px / (W - 1)
            ramp.putpixel((px, 0), int(255 * (0.92 - 0.34 * t ** 1.6)))
        card = Image.composite(scrim, card, ramp.resize((W, H)))

    d = ImageDraw.Draw(card)

    # Accent rule down the left edge, echoing the site's .eyebrow marker.
    d.rectangle([0, 0, 12, H], fill=ACCENT)

    x = 74
    d.text((x, 92), "24/7 EMERGENCY PLUMBERS", font=font("archivo-800.ttf", 30),
           fill=ACCENT)

    headline = font("anton.ttf", 96)
    d.text((x, 150), "WESSELS", font=headline, fill=WHITE)
    d.text((x, 254), "PLUMBING", font=headline, fill=WHITE)

    d.text((x, 388), "Cape Town  ·  East London  ·  Eastern Cape",
           font=font("archivo-600.ttf", 33), fill=(215, 222, 232))

    # Phone number in a solid accent pill — the one thing worth reading at
    # thumbnail size in a WhatsApp preview.
    label = "074 839 3105"
    pill_font = font("archivo-800.ttf", 40)
    tw = d.textlength(label, font=pill_font)
    pad_x, pill_h, pill_y = 34, 78, 470
    d.rounded_rectangle([x, pill_y, x + tw + pad_x * 2, pill_y + pill_h],
                        radius=10, fill=ACCENT)
    d.text((x + pad_x, pill_y + 17), label, font=pill_font, fill=WHITE)

    d.text((x + tw + pad_x * 2 + 30, pill_y + 25), "Price agreed upfront",
           font=font("archivo-600.ttf", 29), fill=(180, 190, 204))

    card.save(OUT, "PNG", optimize=True)
    print(f"wrote {OUT.relative_to(ROOT)}  ({OUT.stat().st_size // 1024} KB, {W}x{H})")


if __name__ == "__main__":
    main()
