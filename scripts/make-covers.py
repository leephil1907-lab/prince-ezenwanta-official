"""
Generate the official "Official Song Cover Series" artwork for every track.

The design is the band's own: the founder's portrait, a dark cinematic fade at
the bottom, the crest, a hairline with an amber dot, "PRINCE UDORJI ACHUKA /
OFFICIAL SONG COVER SERIES" and the song title in condensed caps — matching the
series already published on the streaming platforms.

Run:  python3 scripts/make-covers.py
Output: public/images/tracks/<slug>-cover.jpg (900×900, ~60 KB each)
"""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import cairosvg, io, json, subprocess, sys

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "images" / "tracks"
PORTRAIT = ROOT / "public" / "images" / "prince-udorji-achuka.webp"
CREST = ROOT / "public" / "crest.svg"
SIZE = 900

GOLD = (217, 176, 97)
GOLD_BRIGHT = (246, 220, 149)
IVORY = (245, 239, 228)


def find_font(names, weight_hint=None):
    """Pick an installed font that suits a condensed heavy display face."""
    candidates = []
    for name in names:
        out = subprocess.run(["fc-list", ":", "file", "family"], capture_output=True, text=True).stdout
        for line in out.splitlines():
            path, _, family = line.partition(": ")
            if name.lower() in family.lower() or name.lower() in path.lower():
                candidates.append(path.strip())
    return candidates[0] if candidates else None


def load(path, size):
    if path:
        try:
            return ImageFont.truetype(path, size)
        except Exception:
            pass
    return ImageFont.load_default()


def fit_title(draw, text, font_path, max_width, start=104):
    """Shrink until the title fits on one line like the official covers."""
    size = start
    while size > 40:
        font = load(font_path, size)
        w = draw.textlength(text, font=font)
        if w <= max_width:
            return font, size
        size -= 2
    return load(font_path, size), size


def build(slug, title):
    art = Image.open(PORTRAIT).convert("RGB")
    # Fill the square by scaling to height and centre-cropping the width.
    scale = SIZE / art.height
    art = art.resize((max(SIZE, int(art.width * scale)), SIZE), Image.LANCZOS)
    left = (art.width - SIZE) // 2
    art = art.crop((left, 0, left + SIZE, SIZE))

    # Gentle warm grade, then a soft vignette — keep the portrait readable.
    art = Image.blend(art, Image.new("RGB", (SIZE, SIZE), (28, 20, 16)), 0.12)

    vignette = Image.new("L", (SIZE, SIZE), 0)
    ImageDraw.Draw(vignette).ellipse(
        (-SIZE * 0.22, -SIZE * 0.22, SIZE * 1.22, SIZE * 1.22), fill=255
    )
    vignette = vignette.filter(ImageFilter.GaussianBlur(SIZE * 0.10))
    art = Image.composite(art, Image.new("RGB", (SIZE, SIZE), (22, 16, 13)), vignette)

    # Bottom scrim: one clean gradient, so type sits on darkness, not on his face.
    scrim = Image.new("L", (1, SIZE), 0)
    top = int(SIZE * 0.46)
    for y in range(top, SIZE):
        t = (y - top) / (SIZE - top)
        scrim.putpixel((0, y), int(248 * (t ** 1.5)))
    scrim = scrim.resize((SIZE, SIZE))
    art = Image.composite(Image.new("RGB", (SIZE, SIZE), (12, 9, 8)), art, scrim)

    d = ImageDraw.Draw(art)
    pad = int(SIZE * 0.075)
    d.rectangle([pad - 20, pad - 20, SIZE - pad + 20, SIZE - pad + 20],
                outline=(217, 176, 97), width=2)

    if CREST.exists():
        png = cairosvg.svg2png(url=str(CREST), output_width=110, output_height=110)
        crest = Image.open(io.BytesIO(png)).convert("RGBA").resize((110, 110), Image.LANCZOS)
        # The shipped crest carries a near-black plate; knock it out so only the
        # gold linework sits on the artwork.
        px = crest.load()
        for y in range(crest.height):
            for x in range(crest.width):
                r, g, b, a = px[x, y]
                if r < 60 and g < 55 and b < 50:
                    px[x, y] = (r, g, b, 0)
        art.paste(crest, (pad, pad), crest)

    sans_bold = "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"
    sans_med = "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"
    # DejaVu Sans Bold is the widest, heaviest face installed: it reads as a
    # condensed display title once tracked in slightly.
    display = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"

    # Measure the block from the bottom up so nothing can ever collide.
    name_font = load(sans_bold, 25)
    series_font = load(sans_med, 19)
    max_w = SIZE - pad * 2

    text = title.upper()
    title_font, _ = fit_title(d, text, display, max_w, start=100)
    words = text.split()
    lines = [text]
    if d.textlength(text, font=title_font) > max_w:
        mid = (len(words) + 1) // 2
        lines = [" ".join(words[:mid]), " ".join(words[mid:])]
        title_font, _ = fit_title(d, max(lines, key=len), display, max_w, start=112)

    line_h = int(title_font.size * 1.04)
    title_h = line_h * len(lines)
    baseline = SIZE - pad - title_h

    d.text((pad, baseline - 34), "OFFICIAL SONG COVER SERIES", font=series_font, fill=GOLD)
    d.text((pad, baseline - 66), "PRINCE UDORJI ACHUKA", font=name_font, fill=IVORY)

    hair_y = baseline - 84
    d.ellipse([pad - 1, hair_y - 8, pad + 9, hair_y + 2], fill=GOLD)
    d.line([pad + 20, hair_y - 3, pad + 152, hair_y - 3], fill=GOLD, width=2)

    y = baseline
    for line in lines:
        f, _ = fit_title(d, line, display, max_w, start=title_font.size)
        d.text((pad, y), line, font=f, fill=IVORY)
        y += line_h

    art.save(OUT / f"{slug}-cover.jpg", "JPEG", quality=86, optimize=True, progressive=True)
    return OUT / f"{slug}-cover.jpg"


if __name__ == "__main__":
    catalogue = json.loads((ROOT / "lib" / "catalogue.json").read_text())
    made = []
    for track in catalogue["tracks"]:
        p = build(track["slug"], track["title"])
        made.append(p.name)
    print(f"{len(made)} covers written to public/images/tracks/")
