"""Draw the app icons (camera on an orange tile). Run once; outputs sit next to this file."""
from pathlib import Path

from PIL import Image, ImageDraw

HERE = Path(__file__).resolve().parent
ORANGE, WHITE = (194, 65, 12), (255, 255, 255)


def icon(size):
    s = size / 512  # design on a 512 grid; content kept inside the maskable safe zone (center 80%)
    im = Image.new("RGB", (size, size), ORANGE)
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([136 * s, 186 * s, 376 * s, 350 * s], radius=26 * s, fill=WHITE)  # body
    d.rounded_rectangle([206 * s, 160 * s, 306 * s, 200 * s], radius=12 * s, fill=WHITE)  # top bump
    d.ellipse([200 * s, 210 * s, 312 * s, 322 * s], fill=ORANGE)                         # lens ring
    d.ellipse([224 * s, 234 * s, 288 * s, 298 * s], fill=WHITE)                          # lens
    return im


for name, size in [("icon-192.png", 192), ("icon-512.png", 512), ("apple-touch-icon.png", 180)]:
    icon(size).save(HERE / name)
    print("wrote", name)
