"""Build the reviewed Cloudflare Pages zip without publishing it."""
import json
import sys
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = (
    "index.html", "404.html", "styles.css", "_headers", "robots.txt",
    "sitemap.xml", "apple-touch-icon.png", "favicon.ico", "favicon.svg",
    "og-image.png", "fonts/inter-tight-latin.woff2",
)


def source(name):
    path = ROOT / name
    if path.resolve() != path or not path.is_file():
        raise ValueError(f"Expected a regular file at {name}")
    return path.read_bytes()


def build():
    payload = {name: source(name) for name in PUBLIC}
    # Direct Upload does not build functions/. Inline our single local module.
    handler = source("functions/api/e.js").decode()
    entry = source("scripts/worker-entry.mjs").decode()
    line = 'import { onRequestPost, onRequest } from "../functions/api/e.js";'
    if entry.count(line) != 1 or "import " in handler:
        raise ValueError("Worker module layout has changed. Review the bundle.")
    embedded = handler.replace("export async function ", "async function ").replace("export const ", "const ")
    payload["_worker.js"] = entry.replace(line, embedded).encode()
    payload["_routes.json"] = json.dumps(
        {"version": 1, "include": ["/api/*"], "exclude": []}
    ).encode()
    return payload


if __name__ == "__main__":
    if len(sys.argv) != 2 or not sys.argv[1].endswith(".zip"):
        sys.exit("Usage: python3 scripts/release.py /path/to/new-release.zip")
    files = build()
    with ZipFile(sys.argv[1], "x", ZIP_DEFLATED) as archive:
        for name, data in files.items():
            archive.writestr(name, data)
            print(name)
