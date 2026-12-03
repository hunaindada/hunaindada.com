#!/usr/bin/env python3
"""Regenerate the 'Latest from @StructuralVac' section in index.html from data/structuralvac-posts.json."""

from __future__ import annotations

import html
import json
import re
import sys
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parents[1]
JSON_PATH = ROOT / "data" / "structuralvac-posts.json"
HTML_PATH = ROOT / "index.html"
START = "<!-- POSTS:START -->"
END = "<!-- POSTS:END -->"
TZ = ZoneInfo("America/Chicago")
TCO_RE = re.compile(r"https?://t\.co/\S+", re.IGNORECASE)
URL_RE = re.compile(r"(https?://[^\s<]+)", re.IGNORECASE)


def strip_tco(text: str) -> str:
    cleaned = TCO_RE.sub("", text)
    return re.sub(r"[ \t]+\n", "\n", cleaned).strip()


def format_date(iso: str) -> tuple[str, str, str]:
    raw = iso.replace("Z", "+00:00")
    dt = datetime.fromisoformat(raw).astimezone(TZ)
    # %-d / %-I are GNU strftime extensions, available on this box.
    label = dt.strftime("%b %-d, %Y")
    time_label = dt.strftime("%-I:%M %p")
    return dt.isoformat(), label, time_label


def linkify(text: str) -> str:
    escaped = html.escape(text)
    parts = URL_RE.split(escaped)
    out = []
    for part in parts:
        if URL_RE.fullmatch(part):
            href = part.rstrip(").,;")
            trailing = part[len(href) :]
            out.append(f'<a href="{href}">{href}</a>{trailing}')
        else:
            out.append(part)
    return "".join(out)


def render_posts(posts: list[dict]) -> str:
    articles = []
    for post in posts:
        post_id = html.escape(str(post["id"]))
        url = html.escape(post.get("url") or f"https://x.com/StructuralVac/status/{post_id}", quote=True)
        text = strip_tco(post["text"])
        datetime_attr, label, time_label = format_date(post["created_at"])
        hidden = html.escape(f", {label}, {time_label}")
        articles.append(
            "      <article class=\"card post\">\n"
            f'        <time datetime="{html.escape(datetime_attr, quote=True)}">{html.escape(label)}</time>\n'
            f"        <p>{linkify(text)}</p>\n"
            f'        <a class="post-link" href="{url}">View on X <span class="card-arrow" aria-hidden="true"></span><span class="visually-hidden">{hidden}</span></a>\n'
            "      </article>"
        )
    return "\n".join(articles)


def main() -> int:
    if not JSON_PATH.is_file():
        print(f"Missing {JSON_PATH}", file=sys.stderr)
        return 1
    data = json.loads(JSON_PATH.read_text(encoding="utf-8"))
    posts = data.get("posts") or []
    if not posts:
        print("No posts in JSON", file=sys.stderr)
        return 1

    html_text = HTML_PATH.read_text(encoding="utf-8")
    start = html_text.find(START)
    end = html_text.find(END)
    if start == -1 or end == -1 or end < start:
        print(f"Could not find {START} / {END} in {HTML_PATH}", file=sys.stderr)
        return 1

    block = render_posts(posts)
    new_html = html_text[: start + len(START)] + "\n" + block + "\n      " + html_text[end:]
    HTML_PATH.write_text(new_html, encoding="utf-8")
    print(f"Updated {HTML_PATH.name} with {len(posts)} posts from {JSON_PATH.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
