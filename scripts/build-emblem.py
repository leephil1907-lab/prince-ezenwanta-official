#!/usr/bin/env python3
"""
Rebuild the brand emblem from the official logo master.

The master (uploads/1796834289345.jpg) is a 1024x1024 lockup: the circular
portrait mark on a navy field, with the artist's name, "OFFICIAL WEBSITE" and
the tagline underneath. The website needs the mark on its own, at several
sizes, on surfaces that are not navy — so this script:

  1. locates the gold ring geometrically rather than by eye,
  2. cuts a circular badge inside it and drops the navy square to alpha,
  3. supersamples, then sharpens after resizing (the portrait is the part that
     has to stay crisp; resampling is what blurs it),
  4. emits the icon set the app and the browser tabs consume.

Nothing is re-drawn: the ring, the triangle harness and the portrait are the
artist's own artwork. Only the framing and the alpha change.

Run: python3 scripts/build-emblem.py
"""

import os

import cv2
import numpy as np

SRC = "/home/user/uploads/1796834289345.jpg"
OUT = "/home/user/repo/public/images/brand"


def locate_ring(img):
    """Return (cx, cy, outer_radius) of the gold harness ring."""
    a = img.astype(np.int16)
    b, g, r = a[:, :, 0], a[:, :, 1], a[:, :, 2]
    h = img.shape[0]

    gold = (r > 120) & (g > 85) & (b < 120) & (r > b + 45) & (g > b + 25)
    # Ignore the lettering under the mark.
    gold[int(h * 0.68):, :] = False

    ys, xs = np.nonzero(gold)
    x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
    cx, cy = (x0 + x1) / 2.0, (y0 + y1) / 2.0
    return cx, cy, max(x1 - x0, y1 - y0) / 2.0


def sharpen_after_resize(img, out_edge, amount=0.55):
    h, w = img.shape[:2]
    scale = out_edge / max(h, w)
    interp = cv2.INTER_AREA if scale < 1.0 else cv2.INTER_LANCZOS4
    out = cv2.resize(img, (max(1, round(w * scale)), max(1, round(h * scale))),
                     interpolation=interp)
    if amount > 0:
        blur = cv2.GaussianBlur(out, (0, 0), 1.0)
        out = cv2.addWeighted(out, 1.0 + amount, blur, -amount, 0)
        blur2 = cv2.GaussianBlur(out, (0, 0), 2.2)
        out = cv2.addWeighted(out, 1.0 + amount * 0.4, blur2, -amount * 0.4, 0)
    return out


def circular_badge(img, cx, cy, radius, edge, inset=0.0):
    """Square-crop around the mark and mask everything outside the circle."""
    r = radius * (1.0 - inset)
    x0, y0 = int(round(cx - r)), int(round(cy - r))
    size = int(round(r * 2))
    x0 = max(0, x0)
    y0 = max(0, y0)
    crop = img[y0:y0 + size, x0:x0 + size]
    crop = sharpen_after_resize(crop, edge)

    h, w = crop.shape[:2]
    # 4x supersampled mask, then downsampled: this is what gives a clean
    # anti-aliased edge instead of a stair-stepped one.
    mask = np.zeros((h * 4, w * 4), np.uint8)
    cv2.circle(mask, (w * 2, h * 2), int(w * 2) - 4, 255, -1)
    mask = cv2.resize(mask, (w, h), interpolation=cv2.INTER_AREA)
    alpha = (mask.astype(np.float32) / 255.0)[:, :, None]

    out = np.dstack([crop.astype(np.float32), np.full((h, w), 255.0, np.float32)])
    out[:, :, 3] = alpha[:, :, 0] * 255.0
    return out.clip(0, 255).astype(np.uint8)


def main():
    os.makedirs(OUT, exist_ok=True)
    img = cv2.imread(SRC, cv2.IMREAD_COLOR)
    if img is None:
        raise SystemExit(f"cannot read {SRC}")

    cx, cy, radius = locate_ring(img)
    print(f"ring: centre ({cx:.1f}, {cy:.1f})  radius {radius:.1f}")

    # The harness ring is the outer boundary; the badge is cut a hair inside it
    # so no navy corner survives the mask.
    targets = [
        ("emblem.png", 1024, 0.02),
        ("emblem-512.png", 512, 0.02),
        ("emblem-192.png", 192, 0.02),
        ("icon-512.png", 512, 0.05),          # PWA / manifest
        ("apple-touch-icon.png", 180, 0.05),  # iOS squares the corners itself
    ]

    for name, edge, inset in targets:
        badge = circular_badge(img, cx, cy, radius, edge, inset=inset)
        path = os.path.join(OUT, name)
        cv2.imwrite(path, badge)
        print(f"  {name:22s} {badge.shape[1]}x{badge.shape[0]}  {os.path.getsize(path)//1024}KB")

    # A light WebP for the header, where 1x pixels are all that is needed.
    badge = circular_badge(img, cx, cy, radius, 320, inset=0.02)
    webp = os.path.join(OUT, "emblem-mark.webp")
    cv2.imwrite(webp, badge, [cv2.IMWRITE_WEBP_QUALITY, 88])
    print(f"  {'emblem-mark.webp':22s} {badge.shape[1]}x{badge.shape[0]}  {os.path.getsize(webp)//1024}KB")


if __name__ == "__main__":
    main()
