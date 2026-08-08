#!/usr/bin/env python3
"""
Crop reviewer profile pictures from the Google reviews screenshots.

Uses OpenCV Hough Circle Transform to detect circular avatars in the
leftmost strip of each screenshot. For r0.png, the 3rd reviewer's avatar
is at a different x-coordinate than the first two, so we use the
VLM-verified circle list directly.

Final verified circle coordinates (cx, cy, r):
  r0.png — Sirinut: (44, 114, 32)
  r0.png — Joy Tan: (44, 508, 32)
  r0.png — Ryan Lam: (42, 1028, 32)
  r2.png — Sam L: (46, 78, 32)
"""

from PIL import Image
from pathlib import Path

OUT_DIR = Path("/home/z/my-project/public/store/reviewers")
OUT_DIR.mkdir(parents=True, exist_ok=True)

# (source_path, reviewer_name, cx, cy, r)
JOBS = [
    ("/tmp/r0.png", "Sirinut May Thanatrakolsri", 44, 114, 32),
    ("/tmp/r0.png", "Joy Tan", 44, 508, 32),
    ("/tmp/r0.png", "Ryan Lam", 42, 1028, 32),
    ("/tmp/r2.png", "Sam L", 46, 78, 32),
]

PAD = 3  # px padding around the circle


def slugify(name: str) -> str:
    return (
        name.lower()
        .replace(" ", "-")
        .replace(".", "")
        .replace(",", "")
        .replace("'", "")
    )


for src_path, name, cx, cy, r in JOBS:
    img = Image.open(src_path).convert("RGB")
    side = 2 * (r + PAD)
    left = max(0, cx - side // 2)
    top = max(0, cy - side // 2)
    right = min(img.width, cx + side // 2)
    bottom = min(img.height, cy + side // 2)
    crop = img.crop((left, top, right, bottom))
    slug = slugify(name)
    out_path = OUT_DIR / f"{slug}.png"
    crop.save(out_path, "PNG")
    print(f"  -> {out_path}  ({crop.size[0]}x{crop.size[1]})")

print("\nDone.")
