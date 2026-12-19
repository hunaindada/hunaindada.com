#!/usr/bin/env python3
"""Regenerate favicon.svg, favicon.ico, apple-touch-icon.png and og-image.png.

Usage:
  python3 scripts/generate-assets.py                 # uses the default mark
  python3 scripts/generate-assets.py --mark span     # bays | span | dock

Needs Playwright with Chromium (it rasterizes the SVG mark and renders the OG
card from HTML) and Pillow (to pack the .ico). No other dependencies.
"""

from __future__ import annotations

import argparse
import base64
import struct
from io import BytesIO
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
import os
CHROME = os.getenv("CHROME", "/usr/bin/google-chrome")
DEFAULT_MARK = "bays"

INK = "#16140F"
PAPER = "#F3F0E8"
ACCENT = "#EB4A09"
DOOR = "#FF6A2B"  # brighter orange so the open door reads at 16px

# Copy shown on the share image. Keep in sync with index.html.
OG_NAME = "Hunain Dada"
OG_STATEMENT = "Industrial Real Estate Investor"
OG_ROLE = "Houston, TX"


def _tile(body: str, radius: float, label: str) -> str:
    rx = f' rx="{radius}"' if radius else ""
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" role="img" '
        f'aria-label="{label}">\n'
        f'  <rect width="32" height="32"{rx} fill="{INK}"/>\n{body}</svg>\n'
    )


def mark_bays(radius: float = 7) -> str:
    """Three wide dock bays in a light wall. The middle door is open, in orange."""
    body = (
        f'  <rect x="3" y="6" width="26" height="20" fill="{PAPER}"/>\n'
        f'  <rect x="5.2" y="12.2" width="6.6" height="13.8" fill="{INK}"/>\n'
        f'  <rect x="12.7" y="12.2" width="6.6" height="13.8" fill="{DOOR}"/>\n'
        f'  <rect x="20.2" y="12.2" width="6.6" height="13.8" fill="{INK}"/>\n'
    )
    return _tile(body, radius, "Hunain Dada")


def mark_span(radius: float = 7) -> str:
    """An H drawn as two walls and a dimension line between them."""
    body = (
        f'  <rect x="5" y="7" width="3.6" height="18" fill="{PAPER}"/>\n'
        f'  <rect x="23.4" y="7" width="3.6" height="18" fill="{PAPER}"/>\n'
        f'  <rect x="10.4" y="15.2" width="11.2" height="1.6" fill="{ACCENT}"/>\n'
        f'  <path d="M9.6 16 L13 13.4 V18.6 Z M22.4 16 L19 13.4 V18.6 Z" fill="{ACCENT}"/>\n'
    )
    return _tile(body, radius, "Hunain Dada")


def mark_dock(radius: float = 7) -> str:
    """A dock wall in elevation: four doors with slats, one of them open."""
    parts = [f'  <rect x="4" y="7.5" width="24" height="17" fill="{PAPER}"/>\n']
    x = 6.0
    for i in range(4):
        if i == 2:
            parts.append(f'  <rect x="{x:.2f}" y="12" width="4" height="12.5" fill="{ACCENT}"/>\n')
        else:
            parts.append(f'  <rect x="{x:.2f}" y="12" width="4" height="12.5" fill="{INK}"/>\n')
            parts.append(f'  <rect x="{x:.2f}" y="14.6" width="4" height="0.9" fill="{PAPER}"/>\n')
            parts.append(f'  <rect x="{x:.2f}" y="17.4" width="4" height="0.9" fill="{PAPER}"/>\n')
        x += 5.67
    return _tile("".join(parts), radius, "Hunain Dada")


MARKS = {"bays": mark_bays, "span": mark_span, "dock": mark_dock}


def render_svg(page, svg: str, size: int, transparent: bool = True) -> bytes:
    page.set_viewport_size({"width": size, "height": size})
    page.set_content(
        f'<html><body style="margin:0;background:transparent">'
        f'<div style="width:{size}px;height:{size}px">{svg.replace("<svg ", f"<svg width=\"{size}\" height=\"{size}\" ", 1)}</div>'
        f"</body></html>"
    )
    return page.screenshot(omit_background=transparent, clip={"x": 0, "y": 0, "width": size, "height": size})


def save_ico(path: Path, images: dict[int, bytes]) -> None:
    sizes = sorted(images)
    entries, payloads = [], []
    offset = 6 + 16 * len(sizes)
    for s in sizes:
        payload = images[s]
        entries.append(struct.pack("<BBBBHHII", s, s, 0, 0, 1, 32, len(payload), offset))
        payloads.append(payload)
        offset += len(payload)
    path.write_bytes(struct.pack("<HHH", 0, 1, len(sizes)) + b"".join(entries) + b"".join(payloads))


def og_html(svg: str) -> str:
    font = "data:font/woff2;base64," + base64.b64encode((ROOT / "fonts" / "inter-tight-latin.woff2").read_bytes()).decode("ascii")
    mark = svg.replace("<svg ", '<svg width="84" height="84" ', 1)
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>
@font-face {{ font-family: "Inter Tight"; src: url("{font}") format("woff2"); font-weight: 400 700; }}
* {{ box-sizing: border-box; }}
body {{ margin: 0; width: 1200px; height: 630px; position: relative; overflow: hidden;
  background: {PAPER}; color: {INK}; font-family: "Inter Tight", sans-serif; }}
.grid {{ position: absolute; inset: 0 0 auto 0; height: 430px;
  background-image: linear-gradient(rgba(22,20,15,.065) 1px, transparent 1px), linear-gradient(90deg, rgba(22,20,15,.065) 1px, transparent 1px);
  background-size: 48px 48px; background-position: 24px 0;
  -webkit-mask-image: linear-gradient(to bottom, #000 30%, transparent); }}
.mark {{ position: absolute; left: 72px; top: 64px; }}
.name {{ position: absolute; left: 66px; top: 196px; margin: 0; font-size: 186px; word-spacing: .04em; font-weight: 650; letter-spacing: -0.052em; line-height: .9; white-space: nowrap; }}
.name i {{ font-style: normal; color: {ACCENT}; }}
.state {{ position: absolute; left: 72px; top: 410px; margin: 0; font-size: 46px; font-weight: 500; letter-spacing: -0.025em; }}
.role {{ position: absolute; left: 790px; top: 428px; margin: 0; padding-left: 26px; border-left: 1px solid rgba(22,20,15,.34); font: 500 20px ui-monospace, Menlo, Consolas, monospace; letter-spacing: .08em; text-transform: uppercase; color: #4A453D; }}
.ruler {{ position: absolute; left: 72px; right: 72px; bottom: 72px; height: 34px; border-bottom: 1px solid rgba(22,20,15,.34);
  background:
    repeating-linear-gradient(90deg, rgba(22,20,15,.34) 0 1px, transparent 1px 96px) 0 100% / 100% 22px no-repeat,
    repeating-linear-gradient(90deg, rgba(22,20,15,.16) 0 1px, transparent 1px 24px) 0 100% / 100% 10px no-repeat; }}
.ruler b {{ position: absolute; left: 288px; bottom: 0; width: 3px; height: 34px; background: {ACCENT}; }}
</style></head><body>
<div class="grid"></div>
<div class="mark">{mark}</div>
<h1 class="name">{OG_NAME.replace(' ', '&nbsp;')}<i>.</i></h1>
<p class="state">{OG_STATEMENT}</p>
<p class="role">{OG_ROLE}</p>
<div class="ruler"><b></b></div>
</body></html>"""


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--mark", choices=sorted(MARKS), default=DEFAULT_MARK)
    args = ap.parse_args()
    make = MARKS[args.mark]

    (ROOT / "favicon.svg").write_text(make())

    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=CHROME, args=["--no-sandbox"])
        page = browser.new_page(device_scale_factor=1)
        ico = {s: render_svg(page, make(radius=6 if s <= 32 else 7), s) for s in (16, 32, 48)}
        save_ico(ROOT / "favicon.ico", ico)
        # iOS rounds the corners itself, so the touch icon is a full-bleed square.
        touch = render_svg(page, make(radius=0), 180, transparent=False)
        Image.open(BytesIO(touch)).convert("RGB").save(ROOT / "apple-touch-icon.png", optimize=True)
        og = browser.new_page(viewport={"width": 1200, "height": 630}, device_scale_factor=1)
        og.set_content(og_html(make()))
        og.wait_for_timeout(400)
        og.evaluate("document.fonts.ready")
        raw = og.screenshot(clip={"x": 0, "y": 0, "width": 1200, "height": 630})
        Image.open(BytesIO(raw)).convert("RGB").save(ROOT / "og-image.png", optimize=True)
        browser.close()
    for label in ("favicon.svg", "favicon.ico", "apple-touch-icon.png", "og-image.png"):
        print("wrote", ROOT / label, f"(mark: {args.mark})" if label == "favicon.svg" else "")


if __name__ == "__main__":
    main()
