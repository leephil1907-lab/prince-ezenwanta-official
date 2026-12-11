#!/usr/bin/env python3
"""
Restore and grade the artist's archive photography, then emit the two sets the
site needs:

  public/images/carousel/   hero slides (3 renditions each)
  public/images/gallery/    archive grid (2 renditions each)

Shared pipeline per image:
  1. non-local-means denoise        — kills phone grain before sharpening
  2. resample to a grading size     — keeps peak memory sane
  3. mild gray-world white balance  — removes green / sodium casts
  4. CLAHE on L                     — local contrast in shadowed faces
  5. shadow lift + highlight roll   — opens darks, holds white agbada
  6. skin-protected vibrance        — colour back without orange faces
  7. gold/teal split tone           — matches the brand palette
  8. crop with a hand-set focal point, then upscale + unsharp the crop
  9. vignette                       — focus

Run: python3 scripts/process-photos.py
"""

import base64
import gc
import json
import os
import sys

import cv2
import numpy as np

SRC = "/home/user/uploads"
CAROUSEL = "/home/user/repo/public/images/carousel"
GALLERY = "/home/user/repo/public/images/gallery"

GRADE_EDGE = 1500
WIDE, WIDE_SM, TALL = (1920, 1080), (960, 540), (1080, 1350)
# Gallery renditions are driven by the LONG EDGE and keep the photograph's own
# aspect ratio. Forcing a square threw away a third of every portrait; a fixed
# aspect box in CSS would crop again. Emitting the true aspect lets the grid
# letterbox nothing and the lightbox show the frame as photographed.
GAL_FULL, GAL_MID, GAL_THUMB = 1600, 1000, 640

# ---------------------------------------------------------------------------
# Hero slides. `face` is the subject's face as a fraction of the source; the
# crop places it horizontally centred and `head_at` down the frame.
# ---------------------------------------------------------------------------
CAROUSEL_SLIDES = [
    {
        "file": "1796830837617.jpg",
        "title": "The voice, mid-song",
        "caption": "A hand raised over the microphone, no spotlight required.",
    },
    {
        "file": "1796830875277.jpg",
        "title": "The dancers hold the circle",
        "caption": "Ukwuani highlife danced on open ground.",
    },
    {
        "file": "1796830882354.jpg",
        "title": "The spray of blessing",
        "caption": "Money thrown in celebration while the band plays on.",
    },
    {
        # The older man here is the artist's biological father, Chief Achuka Isaiah.
        "file": "1796830824443.jpg",
        "title": "Father and son connection",
        "caption": "With his father, Chief Achuka Isaiah.",
    },
    {
        "file": "IMG-20261209-WA0018.jpg",
        "title": "With family, in colour",
        "caption": "Red and gold \u2014 the celebration side of the band.",
    },
    {
        "file": "IMG-20261209-WA0010.jpg",
        "title": "A full gathering",
        "caption": "The band with family and friends beneath the canopy.",
    },
    {
        "file": "IMG-20261209-WA0011.jpg",
        "title": "Prince Udorji Achuka, Chuks Igba and Isioma Ossai",
        "caption": "Together at the celebration.",
    },
]

# ---------------------------------------------------------------------------
# Everything else goes to the archive gallery. Square crops suit a grid.
# ---------------------------------------------------------------------------
GALLERY_IMAGES = [
    ("IMG-20261209-WA0011.jpg", "Prince Udorji Achuka, Chuks Igba and Isioma Ossai", "Together at the celebration", (0.520, 0.230)),
    ("1796830884499.jpg", "Live on the field", "Ukwuani highlife at full pace", (0.390, 0.352)),
    ("IMG-20261209-WA0017.jpg", "Prince Udorji Achuka and Veteran Nolly Wood Actor", "Outside the family compound", (0.560, 0.240)),
    ("1796830811471.jpg", "Prince Udorji Achuka and Veteran Nolly Wood Actor", "Photographed in 2013", (0.775, 0.290)),
    ("1796830671111.jpg", "The bandleader", "Founder of the band", (0.545, 0.105)),
    ("1796830595062.jpg", "A family inheritance", "From the family archive", (0.500, 0.280)),
    ("IMG-20261209-WA0013.jpg", "Evening celebration", "At an indoor reception", (0.520, 0.420)),
    ("IMG-20261209-WA0016.jpg", "Udorji Achuka and The Ejime's", "Red caps and ivory beads", (0.500, 0.190)),
    ("IMG-20261209-WA0014.jpg", "Between performances", "Greetings before the drums start", (0.200, 0.330)),
    ("IMG-20261209-WA0019.jpg", "The bandleader, off stage", "Before a set", (0.555, 0.285)),
]


# ------------------------------------------------------------------ pipeline

def denoise(img):
    h = img.shape[0]
    strength = 5 if h >= 1200 else (6 if h >= 900 else 8)
    return cv2.fastNlMeansDenoisingColored(img, None, strength, strength + 2, 7, 21)


def resample(img, target_edge=GRADE_EDGE):
    h, w = img.shape[:2]
    scale = target_edge / max(h, w)
    if abs(scale - 1.0) < 0.02:
        return img
    interp = cv2.INTER_AREA if scale < 1.0 else cv2.INTER_LANCZOS4
    return cv2.resize(img, (int(w * scale), int(h * scale)), interpolation=interp)


def white_balance(img, strength=0.45):
    f = img.astype(np.float32)
    mean = [f[:, :, i].mean() for i in range(3)]
    avg = sum(mean) / 3.0
    for i, m in enumerate(mean):
        gain = min(max(1.0 + (avg / max(m, 1.0) - 1.0) * strength, 0.82), 1.22)
        f[:, :, i] *= gain
    return np.clip(f, 0, 255).astype(np.uint8)


def local_contrast(img, clip=1.8):
    lab = cv2.cvtColor(img, cv2.COLOR_BGR2LAB)
    l, a, b = cv2.split(lab)
    l = cv2.createCLAHE(clipLimit=clip, tileGridSize=(8, 8)).apply(l)
    return cv2.cvtColor(cv2.merge([l, a, b]), cv2.COLOR_LAB2BGR)


def tone_curve(img, shadows=0.16, highlights=0.10):
    x = np.arange(256, dtype=np.float32) / 255.0
    y = np.power(x, 1.0 - shadows)
    y = y - highlights * np.power(np.clip((y - 0.72) / 0.28, 0, 1), 2.0)
    lut = np.clip(y * 255.0, 0, 255).astype(np.uint8)
    return cv2.LUT(img, lut)


def vibrance(img, amount=0.30):
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV).astype(np.float32)
    h, s = hsv[:, :, 0], hsv[:, :, 1]
    sn = s / 255.0
    boost = (1.0 - sn) * amount
    skin = (((h >= 4) & (h <= 26)) & (sn > 0.18)).astype(np.float32)
    boost *= (1.0 - 0.55 * skin)
    hsv[:, :, 1] = np.clip(s * (1.0 + boost), 0, 255)
    return cv2.cvtColor(np.clip(hsv, 0, 255).astype(np.uint8), cv2.COLOR_HSV2BGR)


def split_tone(img):
    f = img.astype(np.float32) / 255.0
    lum = (0.299 * f[:, :, 2] + 0.587 * f[:, :, 1] + 0.114 * f[:, :, 0])
    l3 = np.dstack([lum] * 3)
    shadow = np.clip(1.0 - l3 * 1.7, 0, 1) ** 1.5
    high = np.clip((l3 - 0.55) / 0.45, 0, 1) ** 1.4
    f = f + shadow * np.array([0.055, 0.030, -0.012], np.float32) \
          + high * np.array([-0.030, 0.014, 0.070], np.float32) * 0.55
    return np.clip(f * 255.0, 0, 255).astype(np.uint8)


def unsharp(img, amount=0.55, radius=1.6):
    blur = cv2.GaussianBlur(img, (0, 0), radius)
    return cv2.addWeighted(img, 1.0 + amount, blur, -amount, 0)


def resize_sharp(img, target_edge):
    """Resize so the long edge is `target_edge`, preserving aspect ratio, then
    restore the micro-contrast that resampling removes.

    Downscaling is what makes phone photographs look soft at full screen, so the
    sharpening has to happen *after* the resize. Two passes with different radii:
    a tight one for edge definition, a wider one for local structure. The amount
    scales back on small renditions, where grain would otherwise be amplified.
    """
    h, w = img.shape[:2]
    scale = target_edge / max(h, w)
    if abs(scale - 1.0) < 0.01:
        out = img
    else:
        interp = cv2.INTER_AREA if scale < 1.0 else cv2.INTER_LANCZOS4
        out = cv2.resize(img, (max(1, round(w * scale)), max(1, round(h * scale))),
                         interpolation=interp)

    amount = 0.62 if target_edge >= 1000 else 0.45
    out = unsharp(out, amount=amount, radius=1.1)
    out = unsharp(out, amount=amount * 0.5, radius=2.4)
    return out


def archival_grade(img):
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV).astype(np.float32)
    hsv[:, :, 1] *= 0.72
    img = cv2.cvtColor(np.clip(hsv, 0, 255).astype(np.uint8), cv2.COLOR_HSV2BGR)
    lab = cv2.cvtColor(img, cv2.COLOR_BGR2LAB)
    l, a, b = cv2.split(lab)
    l = cv2.createCLAHE(clipLimit=3.2, tileGridSize=(6, 6)).apply(l)
    img = cv2.cvtColor(cv2.merge([l, a, b]), cv2.COLOR_LAB2BGR)
    f = img.astype(np.float32) / 255.0
    f[:, :, 0] *= 0.90
    f[:, :, 2] *= 1.06
    return np.clip(f * 255.0, 0, 255).astype(np.uint8)


def vignette(img, strength=0.30):
    h, w = img.shape[:2]
    kx, ky = np.meshgrid(np.linspace(-1, 1, w, np.float32), np.linspace(-1, 1, h, np.float32))
    d = np.sqrt(kx ** 2 + ky ** 2) / np.sqrt(2)
    mask = np.clip(1.0 - strength * np.power(d, 2.3), 0, 1)[:, :, None]
    return np.clip(img.astype(np.float32) * mask, 0, 255).astype(np.uint8)


def smart_crop(img, tw, th, fx, fy, head_at=0.30, anchor_x=0.5):
    """Crop `img` to tw:th, placing (fx, fy) at `anchor_x` across and
    `head_at` down the frame, then resample to the target."""
    h, w = img.shape[:2]
    ratio = tw / th
    if w / h > ratio:
        ch, cw = h, int(round(h * ratio))
    else:
        cw, ch = w, int(round(w / ratio))
    cw, ch = min(cw, w), min(ch, h)

    x0 = int(round(fx * w - anchor_x * cw))
    y0 = int(round(fy * h - head_at * ch))
    x0 = int(np.clip(x0, 0, w - cw))
    y0 = int(np.clip(y0, 0, h - ch))
    crop = img[y0:y0 + ch, x0:x0 + cw]

    if crop.shape[1] > tw:
        out = cv2.resize(crop, (tw, th), interpolation=cv2.INTER_AREA)
    else:
        out = cv2.resize(crop, (tw, th), interpolation=cv2.INTER_LANCZOS4)
        blur = cv2.GaussianBlur(out, (0, 0), 1.2)
        out = cv2.addWeighted(out, 1.5, blur, -0.5, 0)
    return out



def trim_letterbox(img, tol=26):
    """Strip baked-in black bars from a phone video still.

    Several of the source frames were screenshotted from a video, so they carry
    50-90px of pure black above and below the photograph. Left in place those
    bars survive the crop, compress as legitimate content and end up as dead
    bands at the top and bottom of the hero. Trim them before grading so the
    crop, the face anchor and the vignette all act on the photograph only.
    """
    h, w = img.shape[:2]
    top, bottom = 0, h
    limit_v = int(h * 0.18)
    while top < limit_v and float(img[top].mean()) < tol:
        top += 1
    while bottom > h - limit_v and float(img[bottom - 1].mean()) < tol:
        bottom -= 1
    left, right = 0, w
    limit_h = int(w * 0.12)
    while left < limit_h and float(img[:, left].mean()) < tol:
        left += 1
    while right > w - limit_h and float(img[:, right - 1].mean()) < tol:
        right -= 1
    if (top or left) and bottom - top > h * 0.55 and right - left > w * 0.55:
        return img[top:bottom, left:right]
    return img


def grade(path, archival=False):
    img = cv2.imread(path, cv2.IMREAD_COLOR)
    if img is None:
        raise SystemExit(f"cannot read {path}")
    img = trim_letterbox(img)
    work = resample(denoise(img))
    for fn in (white_balance, local_contrast, tone_curve, vibrance, split_tone, unsharp):
        work = fn(work)
        gc.collect()
    if archival:
        work = archival_grade(work)
    return work



def fit_whole(img, w, h, feather=56):
    """Fit the whole photograph inside w x h, never cropping it.

    The gap left over is filled with a heavily blurred, darkened copy of the
    same frame rather than a flat colour, so the composition reads as a single
    image and the original is shown entire from edge to edge.
    """
    scale = min(w / img.shape[1], h / img.shape[0])
    nw, nh = max(1, round(img.shape[1] * scale)), max(1, round(img.shape[0] * scale))
    fg = cv2.resize(img, (nw, nh), interpolation=cv2.INTER_AREA if scale < 1 else cv2.INTER_CUBIC)

    # Background: cover the canvas, blurred hard and sunk in brightness.
    bscale = max(w / img.shape[1], h / img.shape[0])
    bw, bh = max(w, round(img.shape[1] * bscale)), max(h, round(img.shape[0] * bscale))
    bg = cv2.resize(img, (bw, bh), interpolation=cv2.INTER_AREA if bscale < 1 else cv2.INTER_CUBIC)
    x0, y0 = (bw - w) // 2, (bh - h) // 2
    bg = bg[y0:y0 + h, x0:x0 + w]
    # Blur hard enough that the bed reads as colour and light rather than a
    # second, ghostly copy of the subject. Desaturate and sink it well below the
    # photograph so the eye only ever registers one image.
    k = max(9, (w // 14) | 1)
    bg = cv2.GaussianBlur(bg, (k, k), 0)
    bg = cv2.GaussianBlur(bg, (k, k), 0)
    bg = cv2.cvtColor(bg, cv2.COLOR_BGR2HSV)
    bg[:, :, 1] = (bg[:, :, 1].astype("float32") * 0.42).astype("uint8")
    bg = cv2.cvtColor(bg, cv2.COLOR_HSV2BGR)
    bg = (bg.astype("float32") * 0.30).clip(0, 255).astype("uint8")

    canvas = bg.copy()
    x = (w - nw) // 2
    y = (h - nh) // 2
    canvas[y:y + nh, x:x + nw] = fg

    # Feather the seam so the photograph does not sit on a hard rectangle.
    if feather and (nw < w or nh < h):
        f = min(feather, nw // 8, nh // 8)
        if f > 2:
            ramp = np.linspace(0, 1, f)[None, :, None]
            for arr, sl in (
                (ramp, (slice(y, y + nh), slice(x, x + f))),
                (ramp[:, ::-1], (slice(y, y + nh), slice(x + nw - f, x + nw))),
            ):
                reg = canvas[sl].astype("float32")
                canvas[sl] = (reg * arr).astype("uint8")
            ramp_v = np.linspace(0, 1, f)[:, None, None]
            for arr, sl in (
                (ramp_v, (slice(y, y + f), slice(x, x + nw))),
                (ramp_v[::-1], (slice(y + nh - f, y + nh), slice(x, x + nw))),
            ):
                reg = canvas[sl].astype("float32")
                canvas[sl] = (reg * arr).astype("uint8")
    return canvas

def lqip(img, w=24, h=14):
    ok, buf = cv2.imencode(".jpg", cv2.resize(img, (w, h), interpolation=cv2.INTER_AREA),
                           [cv2.IMWRITE_JPEG_QUALITY, 42])
    return "data:image/jpeg;base64," + base64.b64encode(buf).decode()


# ---------------------------------------------------------------------- main

def main():
    os.makedirs(CAROUSEL, exist_ok=True)
    os.makedirs(GALLERY, exist_ok=True)

    # Only clear what this script owns. The announcement cards (hero-album-*,
    # hero-audiomack-*) are drawn separately and are not photographs, so
    # wiping the whole folder on every run deleted them.
    for f in os.listdir(CAROUSEL):
        if f.startswith(("hero-album-", "hero-audiomack-")):
            continue
        os.remove(os.path.join(CAROUSEL, f))
    for f in os.listdir(GALLERY):
        os.remove(os.path.join(GALLERY, f))

    carousel = []
    for i, s in enumerate(CAROUSEL_SLIDES, start=1):
        path = os.path.join(SRC, s["file"])
        print(f"[hero {i}] {s['file']}")

        # Full bleed: the photograph must fill the slide, edge to edge. Cropping
        # to the slide's own aspect ratio is what fills it. Letterboxing it onto
        # a blurred bed left the image sitting in a box inside the slide, which
        # is not what the slide is for.
        img = cv2.imread(path, cv2.IMREAD_COLOR)
        if img is None:
            raise SystemExit(f"cannot read {path}")
        img = trim_letterbox(img)

        wide = smart_crop(img, *WIDE, 0.5, 0.42, head_at=0.30, anchor_x=0.5)
        wide_sm = cv2.resize(wide, WIDE_SM, interpolation=cv2.INTER_AREA)
        tall = smart_crop(img, *TALL, 0.5, 0.42, head_at=0.26)

        slug = f"hero-{i:02d}"
        cv2.imwrite(f"{CAROUSEL}/{slug}-wide.webp", wide, [cv2.IMWRITE_WEBP_QUALITY, 88])
        cv2.imwrite(f"{CAROUSEL}/{slug}-wide-sm.webp", wide_sm, [cv2.IMWRITE_WEBP_QUALITY, 86])
        cv2.imwrite(f"{CAROUSEL}/{slug}-tall.webp", tall, [cv2.IMWRITE_WEBP_QUALITY, 86])

        carousel.append({
            "slug": slug,
            "title": s["title"],
            "caption": s["caption"],
            "wide": f"/images/carousel/{slug}-wide.webp",
            "wideSm": f"/images/carousel/{slug}-wide-sm.webp",
            "tall": f"/images/carousel/{slug}-tall.webp",
            "objectPosition": "50% 50%",
            "width": WIDE[0],
            "height": WIDE[1],
            "lqip": lqip(wide),
        })
        print(f"    ok  wide {os.path.getsize(f'{CAROUSEL}/{slug}-wide.webp')//1024}KB")

    gallery = []
    for i, (fname, title, caption, _face) in enumerate(GALLERY_IMAGES, start=1):
        path = os.path.join(SRC, fname)
        if not os.path.exists(path):
            print(f"[gal {i}] MISSING {fname}", file=sys.stderr)
            continue
        print(f"[gal {i}] {fname}")
        work = grade(path, archival=("1796830595062" in fname))

        # Three renditions of the same frame, each keeping the photograph as
        # shot: 1600px for the lightbox, 1000px for a wide card, 640px for the
        # grid. The grid picks between mid and thumb with srcset.
        full = vignette(resize_sharp(work, GAL_FULL), 0.24)
        mid = resize_sharp(work, GAL_MID)
        thumb = resize_sharp(work, GAL_THUMB)

        slug = f"archive-{i:02d}"
        cv2.imwrite(f"{GALLERY}/{slug}.webp", full, [cv2.IMWRITE_WEBP_QUALITY, 84])
        cv2.imwrite(f"{GALLERY}/{slug}-mid.webp", mid, [cv2.IMWRITE_WEBP_QUALITY, 82])
        cv2.imwrite(f"{GALLERY}/{slug}-thumb.webp", thumb, [cv2.IMWRITE_WEBP_QUALITY, 80])

        fh, fw = full.shape[:2]
        gallery.append({
            "slug": slug,
            "src": f"/images/gallery/{slug}.webp",
            "mid": f"/images/gallery/{slug}-mid.webp",
            "thumb": f"/images/gallery/{slug}-thumb.webp",
            "title": title,
            "caption": caption,
            "width": int(fw),
            "height": int(fh),
            "lqip": lqip(full),
        })
        print(f"    ok  {fw}x{fh}  full {os.path.getsize(f'{GALLERY}/{slug}.webp')//1024}KB")

    with open(os.path.join(CAROUSEL, "manifest.json"), "w") as f:
        json.dump(carousel, f, indent=2)
    with open(os.path.join(GALLERY, "manifest.json"), "w") as f:
        json.dump(gallery, f, indent=2)

    print(f"\ncarousel: {len(carousel)} slides")
    print(f"gallery:  {len(gallery)} images")


if __name__ == "__main__":
    main()
