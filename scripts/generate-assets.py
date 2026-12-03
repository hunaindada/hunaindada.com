#!/usr/bin/env python3
"""Regenerate favicon.svg, favicon.ico, apple-touch-icon.png, and og-image.png."""

from __future__ import annotations

from io import BytesIO
from pathlib import Path
import struct

from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parents[1]
INTER_SRC = Path(
    "/usr/share/fonts/truetype/sand-box/google/Inter/Inter-VariableFont_opsz,wght.ttf"
)
TMP = Path("/tmp/hunaindada-assets")
TMP.mkdir(parents=True, exist_ok=True)

BG = (244, 241, 235)  # #F4F1EB
FG = (27, 25, 22)  # #1B1916
MUTED = (79, 75, 69)  # #4F4B45

OG_NAME = "Hunain Dada"
OG_TITLE = "Runs industrial at Urban Genesis"
OG_ROLE = "Senior Managing Director"

# Monogram geometry on a 32-unit grid.
H_STEM_W = 2.75
H_LEFT = 5.15
H_RIGHT = 12.25
H_TOP = 7.6
H_H = 16.8
H_BAR_Y = 14.25
D_STEM_X = 17.55
D_OUTER = (18.4, 7.6, 8.55, 16.8)
D_OUTER_RX = 5.4
D_INNER = (20.2, 10.25, 4.0, 11.5)
D_INNER_RX = 3.1


def instantiate(weight: float, opsz: float, name: str) -> Path:
    out = TMP / name
    font = TTFont(INTER_SRC)
    inst = instantiateVariableFont(font, {"wght": weight, "opsz": opsz}, inplace=False)
    inst.save(out)
    return out


def _draw_vector_monogram(draw: ImageDraw.ImageDraw, size: int, letter, field) -> None:
    s = size / 32.0

    def rect(x, y, w, h, fill):
        draw.rectangle((x * s, y * s, (x + w) * s, (y + h) * s), fill=fill)

    rect(H_LEFT, H_TOP, H_STEM_W, H_H, letter)
    rect(H_RIGHT, H_TOP, H_STEM_W, H_H, letter)
    rect(H_LEFT, H_BAR_Y, (H_RIGHT + H_STEM_W) - H_LEFT, H_STEM_W, letter)
    rect(D_STEM_X, H_TOP, H_STEM_W, H_H, letter)
    x, y, w, h = D_OUTER
    draw.rounded_rectangle((x * s, y * s, (x + w) * s, (y + h) * s), radius=max(s * D_OUTER_RX, 1), fill=letter)
    x, y, w, h = D_INNER
    draw.rounded_rectangle((x * s, y * s, (x + w) * s, (y + h) * s), radius=max(s * D_INNER_RX, 1), fill=field)
    rect(D_STEM_X, H_TOP, H_STEM_W, H_H, letter)


def draw_icon(size: int) -> Image.Image:
    """RGB monogram on the dark field, supersampled for small sizes."""
    if size <= 64:
        scale = 16
        master = size * scale
        img = Image.new("RGB", (master, master), FG)
        draw = ImageDraw.Draw(img)
        _draw_vector_monogram(draw, master, BG, FG)
        return img.resize((size, size), Image.Resampling.LANCZOS)
    img = Image.new("RGB", (size, size), FG)
    _draw_vector_monogram(ImageDraw.Draw(img), size, BG, FG)
    return img


def write_svg(path: Path) -> None:
    path.write_text(
        """\
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" role="img" aria-label="HD">
  <rect width="32" height="32" rx="6" fill="#1B1916"/>
  <rect x="5.15" y="7.6" width="2.75" height="16.8" fill="#F4F1EB"/>
  <rect x="12.25" y="7.6" width="2.75" height="16.8" fill="#F4F1EB"/>
  <rect x="5.15" y="14.25" width="9.85" height="2.75" fill="#F4F1EB"/>
  <rect x="17.55" y="7.6" width="2.75" height="16.8" fill="#F4F1EB"/>
  <rect x="18.4" y="7.6" width="8.55" height="16.8" rx="5.4" fill="#F4F1EB"/>
  <rect x="20.2" y="10.25" width="4" height="11.5" rx="3.1" fill="#1B1916"/>
</svg>
"""
    )


def _png_bytes(img: Image.Image) -> bytes:
    buf = BytesIO()
    img.save(buf, format="PNG")
    return buf.getvalue()


def save_ico(path: Path, images: dict[int, Image.Image]) -> None:
    """Write a multi-size ICO from pre-rendered RGB/RGBA images."""
    sizes = sorted(images)
    entries = []
    payloads = []
    offset = 6 + 16 * len(sizes)
    for s in sizes:
        payload = _png_bytes(images[s].convert("RGBA"))
        # width/height are stored as a byte; 256 is written as 0, but we only use <= 48
        w = s if s < 256 else 0
        entries.append(
            struct.pack("<BBBBHHII", w, w, 0, 0, 1, 32, len(payload), offset)
        )
        payloads.append(payload)
        offset += len(payload)
    data = struct.pack("<HHH", 0, 1, len(sizes)) + b"".join(entries) + b"".join(payloads)
    path.write_bytes(data)


def make_og_image(path: Path, inter_semibold: Path, inter_regular: Path) -> None:
    w, h = 1200, 630
    img = Image.new("RGB", (w, h), BG)
    draw = ImageDraw.Draw(img)
    name_font = ImageFont.truetype(str(inter_semibold), 88)
    title_font = ImageFont.truetype(str(inter_regular), 34)
    mark = draw_icon(56)

    name, title = OG_NAME, OG_TITLE
    max_text = w - 240
    title_w = title_font.getlength(title)
    if title_w > max_text:
        for size in range(34, 26, -1):
            title_font = ImageFont.truetype(str(inter_regular), size)
            if title_font.getlength(title) <= max_text:
                break

    name_bbox = name_font.getbbox(name)
    title_bbox = title_font.getbbox(title)
    name_h = name_bbox[3] - name_bbox[1]
    title_h = title_bbox[3] - title_bbox[1]
    gap_mark_to_name = 36
    gap_name_to_title = 22
    gap_title_to_role = 14
    role = OG_ROLE
    role_bbox = title_font.getbbox(role) if role else (0, 0, 0, 0)
    role_h = (role_bbox[3] - role_bbox[1]) if role else 0
    block_h = 56 + gap_mark_to_name + name_h + gap_name_to_title + title_h
    if role:
        block_h += gap_title_to_role + role_h
    left = 120
    top = int((h - block_h) / 2) - 6

    img.paste(mark, (left, top))
    name_y = top + 56 + gap_mark_to_name - name_bbox[1]
    draw.text((left, name_y), name, font=name_font, fill=FG)
    title_y = name_y + name_bbox[3] + gap_name_to_title - title_bbox[1]
    draw.text((left, title_y), title, font=title_font, fill=MUTED)
    if role:
        role_y = title_y + title_bbox[3] + gap_title_to_role - role_bbox[1]
        draw.text((left, role_y), role, font=title_font, fill=MUTED)
    img.save(path, format="PNG", optimize=True)


def main() -> None:
    write_svg(ROOT / "favicon.svg")
    icons = {s: draw_icon(s) for s in (16, 32, 48)}
    save_ico(ROOT / "favicon.ico", icons)
    draw_icon(180).save(ROOT / "apple-touch-icon.png", format="PNG", optimize=True)
    semi = instantiate(600, 48, "Inter-600-opsz48.ttf")
    reg = instantiate(450, 32, "Inter-450-opsz32.ttf")
    make_og_image(ROOT / "og-image.png", semi, reg)
    for label in ("favicon.svg", "favicon.ico", "apple-touch-icon.png", "og-image.png"):
        print("wrote", ROOT / label)


if __name__ == "__main__":
    main()
