#!/usr/bin/env python3
"""Render a side-by-side comparison of the logo options.

  python3 scripts/logo-options.py [output.png]

Defaults to /workspace/hunaindada-shots/logo-options.png.
"""

from __future__ import annotations

import importlib.util
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("gen", ROOT / "scripts" / "generate-assets.py")
gen = importlib.util.module_from_spec(spec)
spec.loader.exec_module(gen)

OUT = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("/workspace/hunaindada-shots/logo-options.png")

OPTIONS = [
    ("A", "bays", "Bays", "Three wide dock bays in a wall. The middle door is open, in bright orange. Reworked so the open door reads at 16px."),
    ("B", "span", "Span", "An H built as two walls and a dimension line between them. The most drawn-by-hand of the three."),
    ("C", "dock", "Dock", "A dock wall in elevation, four doors, one open. The most literal, and the most recognizable to the trade."),
]


def sized(svg: str, px: int) -> str:
    return svg.replace("<svg ", f'<svg width="{px}" height="{px}" ', 1)


def card(letter: str, key: str, name: str, why: str) -> str:
    svg = gen.MARKS[key]()
    chips = "".join(
        f'<div class="chip">{sized(svg, s)}<small>{s}px</small></div>' for s in (64, 32, 16)
    )
    return f"""
<section class="card">
  <div class="tag mono">Option {letter}</div>
  <div class="big">{sized(svg, 200)}</div>
  <h2>{name}{' <em>on the preview</em>' if key == gen.DEFAULT_MARK else ''}</h2>
  <p>{why}</p>
  <div class="chips light">{chips}</div>
  <div class="chips dark">{chips}</div>
  <div class="tab"><span>{sized(svg, 16)}</span>Hunain Dada</div>
  <div class="lockup">{sized(svg, 40)}<b>Hunain Dada<i>.</i></b></div>
</section>"""


def main() -> None:
    font = (ROOT / "fonts" / "inter-tight-latin.woff2").as_uri()
    html = f"""<!doctype html><html><head><meta charset="utf-8"><style>
@font-face {{ font-family: "Inter Tight"; src: url("{font}") format("woff2"); font-weight: 400 700; }}
* {{ box-sizing: border-box; }}
body {{ margin: 0; padding: 56px 56px 48px; width: 1600px; background: {gen.PAPER}; color: {gen.INK}; font-family: "Inter Tight", sans-serif; }}
.mono {{ font: 500 14px ui-monospace, Menlo, Consolas, monospace; letter-spacing: .08em; text-transform: uppercase; color: #5C564C; }}
header {{ display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 36px; }}
h1 {{ margin: 0; font-size: 44px; font-weight: 650; letter-spacing: -0.04em; }}
.grid {{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }}
.card {{ border: 1px solid rgba(22,20,15,.16); border-radius: 14px; padding: 28px; background: #FBF9F4; }}
.card h2 {{ margin: 22px 0 6px; font-size: 30px; font-weight: 650; letter-spacing: -0.03em; }}
.card h2 em {{ font: 600 12px ui-monospace, Menlo, monospace; font-style: normal; letter-spacing: .08em; text-transform: uppercase; color: #fff; background: {gen.ACCENT}; padding: 4px 8px; border-radius: 99px; margin-left: 8px; vertical-align: middle; }}
.card p {{ margin: 0 0 22px; color: #5C564C; font-size: 17px; line-height: 1.45; min-height: 74px; }}
.big {{ display: grid; place-items: center; height: 260px; background: rgba(22,20,15,.04); border-radius: 10px; }}
.chips {{ display: flex; align-items: flex-end; gap: 22px; padding: 16px 18px; border-radius: 10px; margin-top: 10px; }}
.chips.light {{ background: {gen.PAPER}; border: 1px solid rgba(22,20,15,.12); }}
.chips.dark {{ background: #12100D; }}
.chip {{ display: grid; justify-items: center; gap: 6px; }}
.chip small {{ font: 500 11px ui-monospace, monospace; color: #8a8478; }}
.tab {{ display: flex; align-items: center; gap: 8px; margin-top: 12px; padding: 9px 14px; width: 230px; background: #E4E0D6; border-radius: 9px 9px 0 0; font-size: 13px; color: #3a362f; }}
.tab span {{ display: grid; }}
.lockup {{ display: flex; align-items: center; gap: 12px; margin-top: 18px; padding-top: 18px; border-top: 1px solid rgba(22,20,15,.12); }}
.lockup b {{ font-size: 30px; font-weight: 650; letter-spacing: -0.045em; }}
.lockup i {{ font-style: normal; color: {gen.ACCENT}; }}
</style></head><body>
<header><h1>Logo options</h1><span class="mono">hunaindada.com &middot; swap with generate-assets.py --mark bays|span|dock</span></header>
<div class="grid">{''.join(card(*o) for o in OPTIONS)}</div>
</body></html>"""
    OUT.parent.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=gen.CHROME, args=["--no-sandbox"])
        pg = b.new_page(viewport={"width": 1600, "height": 900}, device_scale_factor=1)
        pg.set_content(html)
        pg.wait_for_timeout(500)
        pg.screenshot(path=str(OUT), full_page=True)
        b.close()
    print("wrote", OUT)


if __name__ == "__main__":
    main()
