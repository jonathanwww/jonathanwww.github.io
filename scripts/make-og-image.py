#!/usr/bin/env python3
"""Generate the 1200x630 OG image and JW monogram favicons for Jonathan Wenshøj.

Pillow-only, byte-reproducible. Matches the site's dark palette:
#0e1116 background, #161b24 surface, #232a36 border, #e6eaf2 text,
#94a3b8 muted text, #60a5fa accent.

Usage:
    uv run --with pillow python3 scripts/make-og-image.py
"""
import os
from PIL import Image, ImageDraw, ImageFont

REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMAGES_DIR = os.path.join(REPO_ROOT, "images")

W, H = 1200, 630
BG = (14, 17, 22)          # #0e1116
SURFACE = (22, 27, 36)     # #161b24
BORDER = (35, 42, 54)      # #232a36
TEXT = (230, 234, 242)     # #e6eaf2
MUTED = (148, 163, 184)    # #94a3b8
ACCENT = (96, 165, 250)    # #60a5fa

FONT_DIRS = [
    os.environ.get("FONT_DIR", ""),
    "/Library/Fonts",
    "/usr/share/fonts/truetype/dejavu",
]


def font(size, bold=False):
    candidates = (
        ["DejaVuSans-Bold.ttf", "LiberationSans-Bold.ttf"]
        if bold
        else ["DejaVuSans.ttf", "LiberationSans-Regular.ttf"]
    )
    for d in FONT_DIRS:
        if not d:
            continue
        for name in candidates:
            p = os.path.join(d, name)
            if os.path.exists(p):
                return ImageFont.truetype(p, size)
    raise FileNotFoundError("Could not find DejaVuSans or LiberationSans font.")


def make_jw_icon(size, rounded=True):
    """Render a crisp JW monogram icon matching images/favicon.svg at `size` px."""
    scale = 4
    s = size * scale
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0) if rounded else BG + (255,))
    d = ImageDraw.Draw(img)

    if rounded:
        pad = round(2 * s / 64)
        radius = round(14 * s / 64)
        stroke = max(1, round(3 * s / 64))
        d.rounded_rectangle(
            [pad, pad, s - pad - 1, s - pad - 1],
            radius=radius,
            fill=BG + (255,),
            outline=BORDER + (255,),
            width=stroke,
        )
    else:
        d.rectangle([0, 0, s, s], fill=BG + (255,))

    f = font(round(28 * s / 64), bold=True)
    d.text((s / 2, s / 2), "JW", font=f, fill=TEXT + (255,), anchor="mm")
    return img.resize((size, size), Image.Resampling.LANCZOS)


def make_og_image():
    """Render the 1200x630 Open Graph social preview card."""
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)

    # Subtle outer frame accent line
    d.rounded_rectangle([24, 24, W - 25, H - 25], radius=16, outline=BORDER, width=2)

    f_title = font(64, bold=True)
    f_sub = font(30)
    f_pill = font(22, bold=True)
    f_domain = font(24, bold=True)

    # Top-right JW monogram badge matching favicon.svg
    badge = make_jw_icon(128, rounded=True)
    img.paste(badge, (W - 76 - 128, 72), badge)

    # Title + subtitle (left)
    d.text((76, 78), "Jonathan Wenshøj", font=f_title, fill=TEXT)
    d.text((76, 178), "Machine Learning Researcher", font=f_sub, fill=MUTED)
    d.text((76, 224), "SAINTS Lab · DIKU, University of Copenhagen", font=f_sub, fill=MUTED)

    # Separator
    d.line([76, 312, W - 76, 312], fill=BORDER, width=2)

    # Research interest pills
    pills = [
        "Model Compression",
        "Algorithmic Complexity",
        "RSI",
        "Open-Ended RL",
    ]
    x = 76
    y = 362
    for label in pills:
        bbox = d.textbbox((0, 0), label, font=f_pill)
        tw = bbox[2] - bbox[0]
        pw = tw + 44
        ph = 50
        if x + pw > W - 76:
            x = 76
            y += 66
        d.rounded_rectangle(
            [x, y, x + pw, y + ph],
            radius=25,
            fill=SURFACE,
            outline=BORDER,
            width=2,
        )
        d.text((x + pw / 2, y + ph / 2), label, font=f_pill, fill=ACCENT, anchor="mm")
        x += pw + 14

    # Footer domain chip
    domain = "jonathanwww.github.io"
    dbbox = d.textbbox((0, 0), domain, font=f_domain)
    dw = dbbox[2] - dbbox[0]
    chip_w = dw + 48
    chip_h = 48
    chip_y = H - 72 - chip_h
    d.rounded_rectangle(
        [76, chip_y, 76 + chip_w, chip_y + chip_h],
        radius=24,
        fill=SURFACE,
        outline=BORDER,
        width=2,
    )
    d.text(
        (76 + chip_w / 2, chip_y + chip_h / 2),
        domain,
        font=f_domain,
        fill=TEXT,
        anchor="mm",
    )

    out = os.path.join(IMAGES_DIR, "og-image.png")
    img.save(out, "PNG")
    print("wrote", os.path.normpath(out), img.size)


def main():
    os.makedirs(IMAGES_DIR, exist_ok=True)
    make_og_image()

    for size, name, rounded in [
        (32, "favicon-32x32.png", True),
        (192, "favicon-192x192.png", True),
        (512, "favicon-512x512.png", True),
        (180, "apple-touch-icon-180x180.png", False),
    ]:
        icon = make_jw_icon(size, rounded=rounded)
        out = os.path.join(IMAGES_DIR, name)
        icon.save(out, "PNG")
        print("wrote", os.path.normpath(out), icon.size)

    ico_out = os.path.join(IMAGES_DIR, "favicon.ico")
    base_ico = make_jw_icon(48, rounded=True)
    base_ico.save(ico_out, format="ICO", sizes=[(16, 16), (32, 32), (48, 48)])
    print("wrote", os.path.normpath(ico_out))


if __name__ == "__main__":
    main()
