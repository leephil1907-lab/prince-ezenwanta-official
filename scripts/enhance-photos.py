#!/usr/bin/env python3
"""
Restore + grade the artist's own event photography for the hero carousel.

Pipeline per image (OpenCV, no external services):
  1. Non-local-means denoise        -> kills phone-sensor grain before it gets sharpened
  2. Detail-aware Lanczos upscale   -> 1.6-2.2x to a workable long edge
  3. Mild gray-world white balance  -> removes the green/sodium casts of outdoor halls
  4. CLAHE on the L channel         -> local contrast in shadowed faces
  5. Shadow lift + highlight roll   -> opens the darks without blowing white agbada
  6. Vibrance (skin-protected)      -> colour life without orange faces
  7. Unsharp mask                   -> crispness after upscaling
  8. Cinematic split-tone grade     -> cool shadows + warm gold highlights, brand matched
  9. Subtle vignette                -> focus the eye on the subject

Then face-aware crops:
  wide  1920x1080 (desktop hero)
  tall  1080x1350 (mobile hero, 4:5)

Written to public/images/carousel/ as WebP + a focal-point manifest.
"""

import gc
import glob
import json
import os
import sys

import cv2
import numpy as np

SRC = "/home/user/uploads"
OUT = "/home/user/repo/public/images/carousel"
MANIFEST = os.path.join(OUT, "manifest.json")

# Slide order, the caption each carries, and hand-set framing.
# Automatic face detection is used as a fallback, but these are group shots
# where the detector happily locks onto a background dancer, so the focal
# points below are set deliberately.
SLIDES = [
    {
        "file": "1796830884499.jpg",
        "title": "Live at a Delta State ceremony",
        "caption": "The band on the sand — talking drums, horns and a song the whole field knows.",
        "face": (0.390, 0.352), "head_at": 0.40, "zoom": 1.0,
    },
    {
        "file": "1796830875277.jpg",
        "title": "The founder steps in",
        "caption": "Prince Udorji Achuka down in the dance, leading the ensemble from inside the rhythm.",
        "face": (0.575, 0.440), "head_at": 0.40, "zoom": 1.0,
    },
    {
        "file": "1796830811471.jpg",
        "title": "Twenty-two years of the same voice",
        "caption": "Photographed in 2013 — the frontman who has carried this band the whole way.",
        "face": (0.755, 0.125), "head_at": 0.20, "zoom": 1.0,
    },
    {
        "file": "1796830837617.jpg",
        "title": "Praise in motion",
        "caption": "Ukwuani highlife at full pace, with the dance line on the ground around him.",
        "face": (0.190, 0.185), "head_at": 0.22, "zoom": 1.0,
    },
    {
        "file": "1796830671111.jpg",
        "title": "The bandleader",
        "caption": "Founder, bandleader and voice of De Eze Ewenwata Dance Band of Africa.",
        "face": (0.545, 0.105), "head_at": 0.22, "zoom": 1.0,
    },
    {
        "file": "1796830595062.jpg",
        "title": "A family inheritance",
        "caption": "From the family archive — where the singing began, long before the studio.",
        "face": (0.500, 0.280), "head_at": 0.36, "zoom": 1.0,
        "archival": True,
    },
]

GRADE_EDGE = 1500        # grade at this size, then upscale the crop only
MAX_EDGE = 2400
WIDE = (1920, 1080)
WIDE_SM = (960, 540)
TALL = (1080, 1350)


def load_gray_np(img):
    return cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)


def denoise(img):
    h = img.shape[0]
    if h >= 1200:
        strength = 5
    elif h >= 900:
        strength = 6
    else:
        strength = 8   # smaller sources are grainier once upscaled
    return cv2.fastNlMeansDenoisingColored(img, None, strength, strength + 2, 7, 21)


def upscale(img, target_edge=GRADE_EDGE):
    """Resample to the grading size. Detail is restored later, per crop, at
    final resolution — that keeps peak memory low."""
    h, w = img.shape[:2]
    long_edge = max(h, w)
    scale = target_edge / long_edge
    if abs(scale - 1.0) < 0.02:
        return img, 1.0
    interp = cv2.INTER_AREA if scale < 1.0 else cv2.INTER_LANCZOS4
    out = cv2.resize(img, (int(w * scale), int(h * scale)), interpolation=interp)
    if scale > 1.0:
        blur = cv2.GaussianBlur(out, (0, 0), 1.0)
        out = cv2.addWeighted(out, 1.4, blur, -0.4, 0)
    return out, scale


def white_balance(img, strength=0.45):
    """Mild gray-world: pulls out the green/sodium cast without neutering warmth."""
    result = img.astype(np.float32)
    b, g, r = result[:, :, 0], result[:, :, 1], result[:, :, 2]
    mean = (b.mean(), g.mean(), r.mean())
    avg = sum(mean) / 3.0
    gain = [1.0 + (avg / max(m, 1.0) - 1.0) * strength for m in mean]
    gain = [min(max(x, 0.82), 1.22) for x in gain]
    for i, gn in enumerate(gain):
        result[:, :, i] *= gn
    return np.clip(result, 0, 255).astype(np.uint8)


def local_contrast(img, clip=1.8):
    lab = cv2.cvtColor(img, cv2.COLOR_BGR2LAB)
    l, a, b = cv2.split(lab)
    l = cv2.createCLAHE(clipLimit=clip, tileGridSize=(8, 8)).apply(l)
    return cv2.cvtColor(cv2.merge([l, a, b]), cv2.COLOR_LAB2BGR)


def tone_curve(img, shadows=0.16, highlights=0.10):
    """Lift the darks, hold the highlights back. Applied in float LDR space."""
    x = np.arange(256, dtype=np.float32) / 255.0
    # filmic-ish toe + shoulder
    y = np.power(x, 1.0 - shadows)                      # lift shadows
    y = y - highlights * np.power(np.clip((y - 0.72) / 0.28, 0, 1), 2.0)  # roll highlights
    lut = np.clip(y * 255.0, 0, 255).astype(np.uint8)
    return cv2.LUT(img, lut)


def vibrance(img, amount=0.30):
    """Boost muted colours more than saturated ones; hold skin tones steady."""
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV).astype(np.float32)
    h, s, v = hsv[:, :, 0], hsv[:, :, 1], hsv[:, :, 2]
    s_norm = s / 255.0
    boost = (1.0 - s_norm) * amount          # less saturated -> more boost
    # skin hue band (roughly 5-25 in OpenCV H) gets 45% of the boost
    skin = (((h >= 4) & (h <= 26)) & (s_norm > 0.18)).astype(np.float32)
    boost = boost * (1.0 - 0.55 * skin)
    s = np.clip(s * (1.0 + boost), 0, 255)
    hsv[:, :, 1] = s
    return cv2.cvtColor(np.clip(hsv, 0, 255).astype(np.uint8), cv2.COLOR_HSV2BGR)


def split_tone(img):
    """Cool the shadows a touch, warm the highlights toward the site's gold."""
    f = img.astype(np.float32) / 255.0
    lum = (0.299 * f[:, :, 2] + 0.587 * f[:, :, 1] + 0.114 * f[:, :, 0])
    lum3 = np.dstack([lum] * 3)

    shadow_mask = np.clip(1.0 - lum3 * 1.7, 0, 1) ** 1.5      # deep darks
    high_mask = np.clip((lum3 - 0.55) / 0.45, 0, 1) ** 1.4    # near-whites

    # shadows -> slightly blue/teal; highlights -> gold (BGR order)
    shadow_tint = np.array([0.055, 0.030, -0.012], dtype=np.float32)
    high_tint = np.array([-0.030, 0.014, 0.070], dtype=np.float32)

    f = f + shadow_mask * shadow_tint + high_mask * high_tint * 0.55
    return np.clip(f * 255.0, 0, 255).astype(np.uint8)


def archival_grade(img):
    """For low-resolution family-archive scans: lean into the grain instead of
    fighting it, and push the frame toward warm gold so it reads as a heritage
    print rather than a dull modern photo."""
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV).astype(np.float32)
    hsv[:, :, 1] *= 0.72                      # pull the colour back
    img = cv2.cvtColor(np.clip(hsv, 0, 255).astype(np.uint8), cv2.COLOR_HSV2BGR)
    lab = cv2.cvtColor(img, cv2.COLOR_BGR2LAB)
    l, a, b = cv2.split(lab)
    l = cv2.createCLAHE(clipLimit=3.2, tileGridSize=(6, 6)).apply(l)
    img = cv2.cvtColor(cv2.merge([l, a, b]), cv2.COLOR_LAB2BGR)
    f = img.astype(np.float32) / 255.0
    f[:, :, 0] *= 0.90                        # less blue
    f[:, :, 2] *= 1.06                        # more red -> sepia warmth
    return np.clip(f * 255.0, 0, 255).astype(np.uint8)


def unsharp(img, amount=0.55, radius=1.6):
    blur = cv2.GaussianBlur(img, (0, 0), radius)
    return cv2.addWeighted(img, 1.0 + amount, blur, -amount, 0)


def vignette(img, strength=0.26):
    h, w = img.shape[:2]
    kx = np.linspace(-1, 1, w, dtype=np.float32)
    ky = np.linspace(-1, 1, h, dtype=np.float32)
    kx, ky = np.meshgrid(kx, ky)
    d = np.sqrt(kx ** 2 + ky ** 2) / np.sqrt(2)
    mask = np.clip(1.0 - strength * np.power(d, 2.3), 0, 1)[:, :, None]
    return np.clip(img.astype(np.float32) * mask, 0, 255).astype(np.uint8)


# ---------------------------------------------------------------- face crops

def face_boxes(img):
    cascade_path = cv2.data.haarcascades + "haarcascade_frontalface_default.xml"
    cascade = cv2.CascadeClassifier(cascade_path)
    gray = cv2.equalizeHist(load_gray_np(img))
    faces = cascade.detectMultiScale(gray, scaleFactor=1.08, minNeighbors=6, minSize=(36, 36))
    if len(faces) == 0:
        # relax once — these are low-res, off-angle event shots
        faces = cascade.detectMultiScale(gray, scaleFactor=1.06, minNeighbors=3, minSize=(26, 26))
    return [tuple(int(v) for v in f) for f in faces]


def focal_point(img, boxes):
    """Return (fx, fy) in 0..1 for the crop anchor — the prince is usually the
    largest, most central face; fall back to centre-top."""
    h, w = img.shape[:2]
    if not boxes:
        return 0.5, 0.42
    cx_img, cy_img = w / 2.0, h / 2.0
    best, best_score = None, -1e9
    for (x, y, fw, fh) in boxes:
        fx, fy = x + fw / 2.0, y + fh / 2.0
        area = fw * fh
        dist = np.hypot((fx - cx_img) / w, (fy - cy_img) / h)
        score = area / (w * h) * 3.0 - dist * 0.9
        if score > best_score:
            best_score, best = score, (fx, fy, fh)
    fx, fy, fh = best
    # Return the face centre un-biased; smart_crop decides where it lands.
    return float(np.clip(fx / w, 0.06, 0.94)), float(np.clip(fy / h, 0.04, 0.96))


def smart_crop(img, target_w, target_h, fx, fy, head_at=0.36, zoom=1.0):
    """Crop with the subject placed — not centred.

    `fx, fy` is the subject's face. Horizontally the crop is biased so the face
    lands right of centre, clear of the hero copy column on the left.
    `zoom` > 1 tightens the frame around the subject.
    """
    h, w = img.shape[:2]
    target_ratio = target_w / target_h
    src_ratio = w / h
    if src_ratio > target_ratio:
        ch = h
        cw = int(round(h * target_ratio))
    else:
        cw = w
        ch = int(round(w / target_ratio))
    cw, ch = min(int(cw / zoom), w), min(int(ch / zoom), h)

    face_x = fx * w
    face_y = fy * h
    # Subject on the right of the frame: the hero copy occupies the left half.
    x0 = int(round(face_x - 0.62 * cw))
    y0 = int(round(face_y - head_at * ch))
    x0 = int(np.clip(x0, 0, w - cw))
    y0 = int(np.clip(y0, 0, h - ch))
    crop = img[y0:y0 + ch, x0:x0 + cw]

    if crop.shape[1] > target_w:
        out = cv2.resize(crop, (target_w, target_h), interpolation=cv2.INTER_AREA)
    else:
        out = cv2.resize(crop, (target_w, target_h), interpolation=cv2.INTER_LANCZOS4)
        blur = cv2.GaussianBlur(out, (0, 0), 1.2)
        out = cv2.addWeighted(out, 1.5, blur, -0.5, 0)
    return out


def main():
    os.makedirs(OUT, exist_ok=True)
    manifest = []

    for i, slide in enumerate(SLIDES, start=1):
        fname = slide["file"]
        title, caption = slide["title"], slide["caption"]
        path = os.path.join(SRC, fname)
        if not os.path.exists(path):
            print(f"  !! missing {fname}", file=sys.stderr)
            continue

        img = cv2.imread(path, cv2.IMREAD_COLOR)
        src_h, src_w = img.shape[:2]
        print(f"[{i}] {fname} {src_w}x{src_h}")

        if slide.get("face"):
            fx, fy = slide["face"]
            print(f"    focal=({fx:.2f},{fy:.2f}) (set)")
        else:
            boxes = face_boxes(img)
            fx, fy = focal_point(img, boxes)
            print(f"    focal=({fx:.2f},{fy:.2f}) (detected from {len(boxes)} faces)")

        work = denoise(img)
        work, scale = upscale(work)
        print(f"    graded at {work.shape[1]}x{work.shape[0]}")

        for fn in (white_balance, local_contrast, tone_curve, vibrance, split_tone, unsharp):
            work = fn(work)
            gc.collect()
        if slide.get("archival"):
            work = archival_grade(work)

        head_at = slide.get("head_at", 0.30)
        zoom = slide.get("zoom", 1.0)
        wide = vignette(smart_crop(work, *WIDE, fx, fy, head_at=head_at, zoom=zoom), 0.34)
        tall = vignette(smart_crop(work, *TALL, fx, fy, head_at=head_at - 0.04, zoom=zoom), 0.28)
        wide_sm = cv2.resize(wide, WIDE_SM, interpolation=cv2.INTER_AREA)

        slug = f"hero-{i:02d}"
        wide_path = os.path.join(OUT, f"{slug}-wide.webp")
        sm_path = os.path.join(OUT, f"{slug}-wide-sm.webp")
        tall_path = os.path.join(OUT, f"{slug}-tall.webp")
        cv2.imwrite(wide_path, wide, [cv2.IMWRITE_WEBP_QUALITY, 80])
        cv2.imwrite(sm_path, wide_sm, [cv2.IMWRITE_WEBP_QUALITY, 78])
        cv2.imwrite(tall_path, tall, [cv2.IMWRITE_WEBP_QUALITY, 78])

        lq = cv2.resize(wide, (24, 14), interpolation=cv2.INTER_AREA)
        ok, buf = cv2.imencode(".jpg", lq, [cv2.IMWRITE_JPEG_QUALITY, 42])
        import base64
        lqip = "data:image/jpeg;base64," + base64.b64encode(buf).decode()

        # Vertical placement for CSS object-position when a tall frame is shown
        # in a wide hero box: keeps the face in the upper third, above the copy.
        tall_face_y = min(max(head_at - 0.04, 0.0), 1.0)
        obj_y = min(max(tall_face_y - 0.10, 0.0), 1.0)

        manifest.append({
            "slug": slug,
            "objectPosition": f"50% {round(obj_y * 100)}%",
            "title": title,
            "caption": caption,
            "wide": f"/images/carousel/{slug}-wide.webp",
            "wideSm": f"/images/carousel/{slug}-wide-sm.webp",
            "tall": f"/images/carousel/{slug}-tall.webp",
            "width": WIDE[0],
            "height": WIDE[1],
            "focalX": round(fx, 3),
            "focalY": round(fy, 3),
            "lqip": lqip,
            "kb": round(os.path.getsize(wide_path) / 1024),
        })
        print(f"    -> wide {os.path.getsize(wide_path)//1024}KB  tall {os.path.getsize(tall_path)//1024}KB")

    with open(MANIFEST, "w") as f:
        json.dump(manifest, f, indent=2)
    total = sum(m["kb"] for m in manifest)
    print(f"\n{len(manifest)} slides, {total}KB of wide WebP -> {MANIFEST}")


if __name__ == "__main__":
    main()
